import { identify } from "../../../lib/server";
import { tutorInput } from "../../../lib/tutor-input";
export async function POST(req: Request) {
  const identity = await identify(req);
  if (!identity)
    return Response.json(
      { error: "Sign in to use a configured provider." },
      { status: 401 },
    );
  const active = await identity.db
    .from("test_attempts")
    .select("id")
    .eq("student_id", identity.user.id)
    .eq("finished", false)
    .limit(1);
  if (active.error || active.data?.length)
    return Response.json(
      {
        error:
          "Tutor unavailable while a scored exam is active or exam status cannot be verified.",
      },
      { status: 403 },
    );
  const raw = await req.text();
  if (raw.length > 8000) return new Response(null, { status: 413 });
  let input;
  try {
    input = tutorInput.safeParse(JSON.parse(raw));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!input.success) return new Response(null, { status: 400 });
  const open = process.env.OPENAI_API_KEY,
    gemini = process.env.GEMINI_API_KEY;
  if (!open && !gemini)
    return Response.json(
      { error: "Use the guided demo in this installation." },
      { status: 503 },
    );
  const { data, error } = await identity.db.rpc("consume_tutor_request", {
    student: identity.user.id,
  });
  if (error || data !== true)
    return Response.json(
      {
        error: error
          ? "Tutor metering unavailable."
          : "Hourly tutor limit reached.",
      },
      { status: error ? 503 : 429 },
    );
  const instruction =
    "You are a Digital SAT tutor for teens. Teach the concept in clear steps, beginning with a hint. Only respond to SAT preparation questions. Never request personal details.";
  try {
    const r = open
      ? await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + open,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-4o-mini",
            messages: [
              { role: "system", content: instruction },
              {
                role: "user",
                content:
                  input.data.subject + " question: " + input.data.question,
              },
            ],
            max_tokens: 550,
          }),
          signal: AbortSignal.timeout(25000),
        })
      : await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" +
            encodeURIComponent(process.env.GEMINI_MODEL || "gemini-2.5-flash") +
            ":generateContent",
          {
            method: "POST",
            headers: {
              "x-goog-api-key": gemini!,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: instruction }] },
              contents: [{ parts: [{ text: input.data.question }] }],
              generationConfig: { maxOutputTokens: 800 },
            }),
            signal: AbortSignal.timeout(25000),
          },
        );
    if (!r.ok) throw Error();
    const j = await r.json();
    const answer = open
      ? j.choices?.[0]?.message?.content
      : j.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || "")
          .join("");
    if (typeof answer !== "string" || !answer.trim()) throw Error();
    return Response.json({ answer });
  } catch {
    return Response.json(
      { error: "Tutor provider unavailable. Try the guided demo." },
      { status: 502 },
    );
  }
}
