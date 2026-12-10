"use client";
import { useState } from "react";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import katex from "katex";
import { Button } from "./ui/button";
import { Bookmark, CheckCircle2 } from "lucide-react";
import { questions, lessons, type Question } from "../lib/content";
import { grade, record, mistakeIds, groups } from "../lib/engine";
import type { Store } from "./store";
export function MathText({ formula }: { formula: string }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(formula, {
          throwOnError: false,
          trust: false,
        }),
      }}
    />
  );
}
export function Prompt({
  q,
}: {
  q: Pick<Question, "graph" | "passage" | "table" | "prompt">;
}) {
  return (
    <>
      {q.graph && (
        <figure aria-label={q.graph.yLabel + " versus " + q.graph.xLabel}>
          <ResponsiveContainer width="100%" height={210}>
            <ScatterChart>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name={q.graph.xLabel} />
              <YAxis type="number" dataKey="y" name={q.graph.yLabel} />
              <Scatter
                data={q.graph.points.map(([x, y]) => ({ x, y }))}
                fill="#6366f1"
              />
            </ScatterChart>
          </ResponsiveContainer>
          <figcaption>
            {q.graph.xLabel} · {q.graph.yLabel}
          </figcaption>
        </figure>
      )}
      {q.passage && <blockquote>{q.passage}</blockquote>}
      {q.table && (
        <table>
          <tbody>
            {q.table.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) =>
                  i === 0 ? <th key={j}>{v}</th> : <td key={j}>{v}</td>,
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h3>{q.prompt}</h3>
    </>
  );
}
export function Choices({
  q,
  value,
  change,
  locked = false,
  eliminated = [],
}: {
  q: Pick<Question, "id" | "options">;
  value: string;
  change: (s: string) => void;
  locked?: boolean;
  eliminated?: string[];
}) {
  return q.options ? (
    <fieldset className="choices" disabled={locked}>
      <legend className="sr-only">Answer choices</legend>
      {q.options.map((o, i) => (
        <label
          className={
            (value === o ? "chosen " : "") +
            (eliminated.includes(o) ? "eliminated" : "")
          }
          key={o}
        >
          <input
            type="radio"
            name={q.id}
            checked={value === o}
            onChange={() => change(o)}
          />
          <b>{String.fromCharCode(65 + i)}</b>
          {o}
        </label>
      ))}
    </fieldset>
  ) : (
    <label>
      Numerical response
      <input
        disabled={locked}
        value={value}
        onChange={(e) => change(e.target.value)}
        placeholder="Enter a number or fraction"
      />
    </label>
  );
}
function Exercise({
  q,
  s,
  next,
}: {
  q: Question;
  s: Store;
  next?: () => void;
}) {
  const [value, choose] = useState(""),
    [checked, check] = useState(false),
    [hint, show] = useState(false);
  const [since] = useState(Date.now);
  const bookmarked = s.p.bookmarks.includes(q.id);
  return (
    <article className="panel">
      <div className="row">
        <small>
          {q.domain} · {q.difficulty}
        </small>
        <button
          aria-label="Bookmark question"
          aria-pressed={bookmarked}
          onClick={() =>
            s.update((p) => ({
              ...p,
              bookmarks: bookmarked
                ? p.bookmarks.filter((x) => x !== q.id)
                : [...p.bookmarks, q.id],
            }))
          }
        >
          <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
        </button>
      </div>
      <Prompt q={q} />
      <Choices q={q} value={value} change={choose} locked={checked} />
      <div className="actions">
        {!checked && (
          <Button
            disabled={!value.trim()}
            onClick={() => {
              check(true);
              s.update((p) =>
                record(p, [
                  {
                    id: q.id,
                    value,
                    correct: grade(q, value),
                    at: Date.now(),
                    seconds: Math.round((Date.now() - since) / 1000),
                  },
                ]),
              );
            }}
          >
            Check answer
          </Button>
        )}
        <button onClick={() => show(!hint)}>
          {hint ? "Hide hint" : "Get a hint"}
        </button>
        {checked && next && <button onClick={next}>Next question</button>}
      </div>
      {hint && <p>{q.hint}</p>}
      {checked && (
        <div className="feedback" role="status">
          <strong>{grade(q, value) ? "Correct" : "Answer: " + q.answer}</strong>
          <p>{q.explanation}</p>
        </div>
      )}
    </article>
  );
}
export function Bank({
  s,
  mistakes = false,
  domain = "",
  bookmarks = false,
  topic = "",
}: {
  s: Store;
  mistakes?: boolean;
  domain?: string;
  bookmarks?: boolean;
  topic?: string;
}) {
  const [snapshot, Snap] = useState(s.p);
  const [sub, S] = useState(""),
    [dom, D] = useState(domain),
    [skill, K] = useState(topic),
    [diff, F] = useState(""),
    [status, T] = useState(bookmarks ? "Bookmarked" : ""),
    [index, I] = useState(0),
    [session, Q] = useState<string[] | null>(null);
  const [now] = useState(Date.now);
  const base = questions.filter(
    (q) =>
      (!mistakes || mistakeIds(s.p).includes(q.id)) &&
      (!sub || q.subject === sub) &&
      (!dom || q.domain === dom) &&
      (!skill || q.skill === skill) &&
      (!diff || q.difficulty === diff),
  );
  const pool = base.filter((q) => {
    const seen = snapshot.answers.filter((a) => a.id === q.id);
    return (
      !status ||
      (status === "Answered" && seen.length) ||
      (status === "Unanswered" && !seen.length) ||
      (status === "Incorrect" && seen.at(-1)?.correct === false) ||
      (status === "Bookmarked" && snapshot.bookmarks.includes(q.id)) ||
      (status === "Due for review" &&
        (snapshot.reviews[q.id] ?? Infinity) <= now)
    );
  });
  const list = session
    ? session.map((id) => questions.find((q) => q.id === id)!)
    : pool;
  const q = list[Math.min(index, list.length - 1)];
  function select(
    label: string,
    value: string,
    values: string[],
    fn: (v: string) => void,
  ) {
    return (
      <label>
        {label}
        <select
          aria-label={label}
          value={value}
          onChange={(e) => {
            Snap(s.p);
            fn(e.target.value);
            I(0);
          }}
        >
          <option value="">All</option>
          {[...new Set(values)].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <>
      {!session && (
        <div className="panel filters">
          {select(
            "Subject",
            sub,
            questions.map((q) => q.subject),
            (v) => {
              S(v);
              D("");
              K("");
            },
          )}
          {select(
            "Domain",
            dom,
            questions
              .filter((q) => !sub || q.subject === sub)
              .map((q) => q.domain),
            (v) => {
              D(v);
              K("");
            },
          )}
          {select(
            "Skill",
            skill,
            questions
              .filter(
                (q) =>
                  (!sub || q.subject === sub) && (!dom || q.domain === dom),
              )
              .map((q) => q.skill),
            K,
          )}
          {select("Difficulty", diff, ["Easy", "Medium", "Hard"], F)}
          {select(
            "Activity",
            status,
            [
              "Answered",
              "Unanswered",
              "Incorrect",
              "Bookmarked",
              "Due for review",
            ],
            T,
          )}
        </div>
      )}
      <div className="row">
        <p>{list.length} matching questions</p>
        {session ? (
          <button
            onClick={() => {
              Q(null);
              I(0);
            }}
          >
            End session
          </button>
        ) : (
          <button
            disabled={!list.length}
            onClick={() => {
              Q(list.map((q) => q.id));
              I(0);
            }}
          >
            Practice this set
          </button>
        )}
      </div>
      {q ? (
        <>
          <div className="row">
            <button disabled={index === 0} onClick={() => I(index - 1)}>
              Previous
            </button>
            <span>
              {Math.min(index + 1, list.length)} / {list.length}
            </span>
            <button
              disabled={index >= list.length - 1}
              onClick={() => I(index + 1)}
            >
              Next
            </button>
          </div>
          <Exercise
            key={q.id}
            q={q}
            s={s}
            next={index < list.length - 1 ? () => I(index + 1) : undefined}
          />
          {mistakes && (
            <p>
              {s.p.answers.filter((a) => a.id === q.id && !a.correct).length}{" "}
              missed attempts ·{" "}
              <button
                onClick={() =>
                  s.update((p) => ({ ...p, mastered: [...p.mastered, q.id] }))
                }
              >
                Mark mastered
              </button>
            </p>
          )}
        </>
      ) : (
        <div className="panel">
          {mistakes
            ? "Missed questions from practice and exams appear here."
            : "No questions match these filters."}
        </div>
      )}
    </>
  );
}
export function Library({
  s,
  subject,
}: {
  s: Store;
  subject: Question["subject"];
}) {
  const [active, set] = useState("");
  const list = lessons.filter((l) => l.subject === subject);
  const lesson = list.find((l) => l.title === active);
  if (lesson)
    return (
      <>
        <button onClick={() => set("")}>Back to lessons</button>
        <article className="panel">
          <small>{lesson.domain}</small>
          <h2>{lesson.title}</h2>
          <p>{lesson.theory}</p>
          {lesson.formula && <MathText formula={lesson.formula} />}
          <h3>Worked example</h3>
          <p>{lesson.example}</p>
          <button
            disabled={s.p.completed.includes(active)}
            onClick={() =>
              s.update((p) => ({ ...p, completed: [...p.completed, active] }))
            }
          >
            <CheckCircle2 size={16} />{" "}
            {s.p.completed.includes(active)
              ? "Completed"
              : "Mark lesson complete"}
          </button>
        </article>
        <Bank
          key={lesson.domain}
          s={s}
          domain={lesson.domain}
          topic={lesson.title}
        />
      </>
    );
  return (
    <div className="tiles">
      {list.map((l) => (
        <button className="tile" key={l.title} onClick={() => set(l.title)}>
          <small>{l.domain}</small>
          <h3>{l.title}</h3>
          <p>{l.theory}</p>
          <strong>
            {s.p.completed.includes(l.title)
              ? "Completed"
              : (groups(s.p.answers, "domain").find((x) => x.name === l.domain)
                  ?.accuracy ?? 0) + "% domain accuracy"}
          </strong>
        </button>
      ))}
    </div>
  );
}
