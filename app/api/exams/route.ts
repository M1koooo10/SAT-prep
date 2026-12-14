import { identify } from "../../../lib/server";
import { examCommand } from "../../../lib/schemas";
import { publicView, resultView } from "../../../lib/exam-view";
import {
  startExam,
  finishModule,
  type Exam,
  type Result,
} from "../../../lib/engine";
import type { Question } from "../../../lib/content";
type Row = {
  id: string;
  version: number;
  state: Exam | Result;
  catalog: Question[];
  finished: boolean;
  student_id: string;
  touched_at: string;
};
type Identity = NonNullable<Awaited<ReturnType<typeof identify>>>;
const error = (message: string, status: number) =>
  Response.json({ error: message }, { status });
async function persist(x: Identity, row: Row, state: Exam | Result) {
  const { data, error: err } = await x.db
    .from("test_attempts")
    .update({
      state,
      touched_at: new Date().toISOString(),
      version: row.version + 1,
      finished: "scores" in state,
    })
    .eq("id", row.id)
    .eq("student_id", x.user.id)
    .eq("version", row.version)
    .select("id")
    .maybeSingle();
  if (err) return error("Save failed.", 503);
  if (!data) return error("Attempt changed. Reload to resume.", 409);
  return display({ ...row, state, version: row.version + 1 });
}
function display(row: Row) {
  return Response.json(
    "scores" in row.state
      ? { result: resultView(row.state, row.catalog) }
      : { exam: publicView(row.id, row.version, row.state, row.catalog) },
  );
}
function timed(state: Exam, row: Row) {
  const id = state.ids[state.cursor];
  const from = Math.max(Date.parse(row.touched_at), state.pausedUntil);
  const seconds = Math.max(
    0,
    Math.floor((Math.min(Date.now(), state.deadline) - from) / 1000),
  );
  return {
    ...state,
    times: { ...state.times, [id]: (state.times[id] || 0) + seconds },
  };
}
function expire(row: Row) {
  let state = row.state;
  const now = Date.now();
  while (!("scores" in state) && state.deadline <= now)
    state = finishModule(
      state === row.state ? timed(state, row) : state,
      state.deadline,
      row.catalog,
    );
  return state;
}
export async function GET(r: Request) {
  const x = await identify(r);
  if (!x) return error("Sign in required.", 401);
  const { data, error: err } = await x.db
    .from("test_attempts")
    .select("*")
    .eq("student_id", x.user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (err) return error("Exam storage unavailable.", 503);
  if (!data) return Response.json({ exam: null });
  const row = data as Row;
  const state = expire(row);
  return state === row.state ? display(row) : persist(x, row, state);
}
export async function POST(r: Request) {
  const x = await identify(r);
  if (!x) return error("Sign in required.", 401);
  const text = await r.text();
  if (text.length > 8000) return error("Request too large.", 413);
  let cmd;
  try {
    cmd = examCommand.parse(JSON.parse(text));
  } catch {
    return error("Invalid exam command.", 400);
  }
  if (cmd.action === "start") {
    const { data, error: err } = await x.db
      .from("questions")
      .select("content")
      .eq("published", true)
      .limit(1000);
    if (err) return error("Exam library unavailable.", 503);
    const bank = (data || [])
      .map((r) => r.content as Question)
      .filter((q) => cmd.kind === "Both" || q.subject === cmd.kind);
    let state;
    try {
      state = startExam(cmd.kind, cmd.full, Date.now(), bank);
    } catch {
      return error(
        "This form needs more reviewed questions before it can begin.",
        422,
      );
    }
    const { data: row, error: failed } = await x.db
      .from("test_attempts")
      .insert({ student_id: x.user.id, catalog: bank, state })
      .select("id,version")
      .single();
    return failed
      ? error("Unable to start. Resume any active exam first.", 409)
      : Response.json({ exam: publicView(row.id, row.version, state, bank) });
  }
  const { data, error: err } = await x.db
    .from("test_attempts")
    .select("*")
    .eq("id", cmd.id)
    .eq("student_id", x.user.id)
    .maybeSingle();
  if (err || !data) return error("Attempt unavailable.", 404);
  const row = data as Row;
  const state = expire(row);
  if (state !== row.state) return persist(x, row, state);
  if ("scores" in state) return display(row);
  if (cmd.version !== row.version)
    return error("Attempt changed. Reload to resume.", 409);
  if (state.pausedUntil > Date.now())
    return error("Section break in progress.", 409);
  if (cmd.action === "finish")
    return persist(
      x,
      row,
      finishModule(timed(state, row), Date.now(), row.catalog),
    );
  if (
    cmd.cursor >= state.ids.length ||
    cmd.question !== state.ids[state.cursor]
  )
    return error("Invalid question.", 400);
  const q = row.catalog.find((q) => q.id === cmd.question)!;
  if (q.options && cmd.value && !q.options.includes(cmd.value))
    return error("Invalid choice.", 400);
  return persist(x, row, {
    ...timed(state, row),
    cursor: cmd.cursor,
    values: { ...state.values, [q.id]: cmd.value },
    flags: cmd.flag
      ? [...new Set([...state.flags, q.id])]
      : state.flags.filter((id) => id !== q.id),
  });
}
