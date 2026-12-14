// Node 24 can read the typed catalog directly. Emit draft rows for manual review.
import { questions } from "../lib/content.ts";
const literal = (value) => "'" + value.replaceAll("'", "''") + "'";
const rows = questions
  .map(
    (q) =>
      "(" + literal(q.id) + "," + literal(JSON.stringify(q)) + "::jsonb,false)",
  )
  .join(",\n");
process.stdout.write(
  "insert into public.questions(id,content,published) values\n" +
    rows +
    "\non conflict(id) do nothing;\n",
);
