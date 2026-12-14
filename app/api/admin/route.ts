import { identify } from "../../../lib/server";
import { isAdmin, item } from "../../../lib/schemas";
import { z } from "zod";
async function admin(r: Request) {
  const x = await identify(r);
  return x && isAdmin(x.user.app_metadata) ? x : null;
}
export async function GET(r: Request) {
  const x = await admin(r);
  if (!x) return new Response(null, { status: 403 });
  const [items, activity] = await Promise.all([
    x.db.from("questions").select("id,published,content").order("id"),
    x.db.from("test_attempts").select("id", { head: true, count: "exact" }),
  ]);
  if (items.error || activity.error) return new Response(null, { status: 503 });
  return Response.json({ items: items.data, attempts: activity.count });
}
const mutation = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("save"),
    items: z.array(item).min(1).max(200),
    publish: z.boolean(),
  }),
  z.object({ action: z.literal("delete"), id: z.string().min(1).max(80) }),
]);
export async function POST(r: Request) {
  const x = await admin(r);
  if (!x) return new Response(null, { status: 403 });
  const text = await r.text();
  if (text.length > 1500000) return new Response(null, { status: 413 });
  let cmd;
  try {
    cmd = mutation.parse(JSON.parse(text));
  } catch {
    return Response.json(
      { error: "Invalid dataset. Check question fields and answer keys." },
      { status: 400 },
    );
  }
  const result =
    cmd.action === "delete"
      ? await x.db.from("questions").delete().eq("id", cmd.id)
      : await x.db
          .from("questions")
          .upsert(
            cmd.items.map((q) => ({
              id: q.id,
              content: q,
              published: cmd.publish,
              reviewed_by: cmd.publish ? x.user.id : null,
            })),
          );
  return Response.json(
    result.error ? { error: "Database write failed." } : { ok: true },
    { status: result.error ? 409 : 200 },
  );
}
