"use client";
import { useEffect, useState } from "react";
import {
  byId,
  subjects,
  fullAvailable,
  startExam,
  finishModule,
  record,
  remaining,
  groups,
  type Section,
  type Result,
} from "../lib/engine";
import { Choices, Prompt, MathText } from "./Practice";
import type { Store } from "./store";
export function Report({ result }: { result: Result }) {
  const r = result;
  return (
    <article className="panel">
      <small>
        {r.full ? "Full-length practice" : "Short adaptive checkpoint"} ·{" "}
        {new Date(r.at).toLocaleDateString()}
      </small>
      <h2>Practice results</h2>
      <p>
        Estimated practice scores. Short forms have limited predictive value.
      </p>
      <div className="stats">
        {Object.entries(r.scores).map(([s, n]) => (
          <div key={s}>
            <small>{s}</small>
            <strong>{n}</strong>
          </div>
        ))}
        {Object.keys(r.scores).length === 2 && (
          <div>
            <small>Total estimate</small>
            <strong>
              {Object.values(r.scores).reduce((a, b) => a + b, 0)}
            </strong>
          </div>
        )}
      </div>
      <p>
        {r.records.filter((a) => a.correct).length} correct ·{" "}
        {r.records.filter((a) => !a.correct).length} incorrect or omitted
      </p>
      {(["domain", "difficulty", "skill"] as const).map((k) => (
        <details key={k}>
          <summary>Accuracy by {k}</summary>
          {groups(r.records, k).map((g) => (
            <p key={g.name}>
              {g.name} · {g.accuracy}% ({g.count} questions)
            </p>
          ))}
        </details>
      ))}
      <p>Recommended review · {groups(r.records, "domain")[0]?.name}</p>
      <h3>Question review</h3>
      {r.records.map((a) => {
        const q = byId.get(a.id)!;
        return (
          <details key={q.id}>
            <summary>
              {a.correct ? "Correct" : "Review"} · {q.skill} · {a.seconds}s
            </summary>
            <Prompt q={q} />
            <p>
              Your answer: {a.value || "Omitted"} · Correct answer: {q.answer}
            </p>
            <p>{q.explanation}</p>
          </details>
        );
      })}
    </article>
  );
}
function Calculator() {
  const [a, A] = useState(""),
    [b, B] = useState(""),
    [op, O] = useState("+");
  const x = Number(a),
    y = Number(b);
  const n =
    op === "+" ? x + y : op === "−" ? x - y : op === "×" ? x * y : x / y;
  return (
    <details>
      <summary>Calculator and math reference</summary>
      <div className="filters">
        <label>
          First number
          <input type="number" value={a} onChange={(e) => A(e.target.value)} />
        </label>
        <label>
          Operation
          <select value={op} onChange={(e) => O(e.target.value)}>
            {["+", "−", "×", "÷"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Second number
          <input type="number" value={b} onChange={(e) => B(e.target.value)} />
        </label>
      </div>
      <p>Result: {a && b ? (Number.isFinite(n) ? n : "Undefined") : "—"}</p>
      <MathText formula={"A=\\pi r^2,\\quad c^2=a^2+b^2,\\quad V=\\pi r^2h"} />
    </details>
  );
}
export function ExamRoom({ s, mock = false }: { s: Store; mock?: boolean }) {
  const [kind, K] = useState<Section>("Both"),
    [review, R] = useState(false),
    [elim, E] = useState<Record<string, string[]>>({}),
    [highlight, H] = useState<Record<string, string>>({}),
    [clock, T] = useState(Date.now),
    [showResult, G] = useState(false);
  const e = s.p.exam;
  const update = s.update;
  const moduleIndex = e?.module;
  useEffect(() => {
    if (moduleIndex === undefined) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      T(now);
      const seconds = Math.floor((now - last) / 1000);
      if (!seconds) return;
      last += seconds * 1000;
      update((p) => {
        const x = p.exam;
        if (!x || x.module !== moduleIndex) return p;
        if (x.pausedUntil > now) return p;
        const id = x.ids[x.cursor];
        const timed = {
          ...x,
          times: {
            ...x.times,
            [id]:
              (x.times[id] || 0) +
              Math.min(
                seconds,
                Math.max(
                  0,
                  Math.ceil((x.deadline - (now - seconds * 1000)) / 1000),
                ),
              ),
          },
        };
        if (now < x.deadline) return { ...p, exam: timed };
        const next = finishModule(timed, x.deadline);
        return "scores" in next
          ? {
              ...record(p, next.records),
              exam: null,
              results: [...p.results, next],
            }
          : { ...p, exam: next };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [moduleIndex, update]);
  if (!e) {
    const result = s.p.results.at(-1);
    return (
      <>
        {result && (
          <>
            <button onClick={() => G(!showResult)}>
              {showResult ? "Hide" : "View"} latest results
            </button>
            {showResult && <Report result={result} />}
          </>
        )}
        <div className="panel">
          <small>Guest simulator</small>
          <h2>{mock ? "Mock exam library" : "Adaptive checkpoint"}</h2>
          <label>
            Sections
            <select value={kind} onChange={(v) => K(v.target.value as Section)}>
              <option value="Both">Reading and Writing + Math</option>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <p>
            {kind === "Both"
              ? "16 questions · 4 modules"
              : "8 questions · 2 modules"}{" "}
            · 6 minutes per module. Your first module determines the difficulty
            of the next.
          </p>
          <button
            className="primary"
            onClick={() => {
              R(false);
              G(true);
              s.update((p) => ({
                ...p,
                exam: startExam(kind, false, Date.now()),
              }));
            }}
          >
            Start checkpoint
          </button>
          {mock &&
            (fullAvailable(kind) ? (
              <div>
                <h3>Full-length practice</h3>
                <p>
                  {kind === "Both"
                    ? "98 questions · 134 testing minutes and a 10-minute break"
                    : kind === "Math"
                      ? "44 questions · 70 minutes"
                      : "54 questions · 64 minutes"}
                  . Each section has two adaptive modules.
                </p>
                <button
                  onClick={() => {
                    R(false);
                    G(true);
                    s.update((p) => ({
                      ...p,
                      exam: startExam(kind, true, Date.now()),
                    }));
                  }}
                >
                  Start full-length form
                </button>
              </div>
            ) : (
              <p>
                A full-length adaptive form needs three distinct module pools
                per section. This library currently offers short checkpoints.
              </p>
            ))}
        </div>
      </>
    );
  }
  const q = byId.get(e.ids[e.cursor])!;
  function modify(f: (x: NonNullable<typeof e>) => NonNullable<typeof e>) {
    update((p) =>
      p.exam && Date.now() < p.exam.deadline ? { ...p, exam: f(p.exam) } : p,
    );
  }
  function submit() {
    if (!e) return;
    update((p) => {
      if (!p.exam || p.exam.module !== e.module) return p;
      const next = finishModule(p.exam, Math.min(Date.now(), p.exam.deadline));
      return "scores" in next
        ? {
            ...record(p, next.records),
            exam: null,
            results: [...p.results, next],
          }
        : { ...p, exam: next };
    });
    R(false);
    G(true);
  }
  if (e.pausedUntil > clock)
    return (
      <div className="panel">
        <h2>Section break</h2>
        <p>{remaining(e.pausedUntil, clock)} seconds remaining.</p>
      </div>
    );
  const t = remaining(e.deadline, clock);
  const struck = elim[q.id] || [];
  return (
    <article className="panel">
      <div className="row">
        <small>
          {e.modules[e.module]} · Module {(e.module % 2) + 1} · {e.route}
        </small>
        <strong role="timer">
          {Math.floor(t / 60)}:{String(t % 60).padStart(2, "0")}
        </strong>
      </div>
      {review ? (
        <>
          <h2>Review this module</h2>
          <p>
            {e.ids.filter((id) => e.values[id]).length} of {e.ids.length}{" "}
            answered. Submitting locks this module.
          </p>
        </>
      ) : (
        <>
          <p>
            Question {e.cursor + 1} of {e.ids.length}
          </p>
          <div className="examSplit">
            <div
              className="passage"
              onMouseUp={() => {
                const text = window.getSelection()?.toString();
                if (text) H({ ...highlight, [q.id]: text });
              }}
            >
              <Prompt q={q} />
              {highlight[q.id] && (
                <p>
                  <mark>{highlight[q.id]}</mark>{" "}
                  <button onClick={() => H({ ...highlight, [q.id]: "" })}>
                    Clear highlight
                  </button>
                </p>
              )}
            </div>
            <Choices
              q={q}
              value={e.values[q.id] || ""}
              change={(v) =>
                modify((x) => ({ ...x, values: { ...x.values, [q.id]: v } }))
              }
              eliminated={struck}
            />
          </div>
          {q.options && (
            <details>
              <summary>Eliminate choices</summary>
              {q.options.map((o, i) => (
                <button
                  key={o}
                  aria-pressed={struck.includes(o)}
                  onClick={() =>
                    E({
                      ...elim,
                      [q.id]: struck.includes(o)
                        ? struck.filter((v) => v !== o)
                        : [...struck, o],
                    })
                  }
                >
                  {String.fromCharCode(65 + i)}
                </button>
              ))}
            </details>
          )}
          <button
            aria-pressed={e.flags.includes(q.id)}
            onClick={() =>
              modify((x) => ({
                ...x,
                flags: x.flags.includes(q.id)
                  ? x.flags.filter((id) => id !== q.id)
                  : [...x.flags, q.id],
              }))
            }
          >
            {e.flags.includes(q.id) ? "Marked for review" : "Mark for review"}
          </button>
          {e.modules[e.module] === "Math" && <Calculator />}
        </>
      )}
      <div className="gridNav">
        {e.ids.map((id, i) => (
          <button
            key={id}
            aria-label={
              "Question " + (i + 1) + (e.flags.includes(id) ? ", flagged" : "")
            }
            aria-current={e.cursor === i}
            onClick={() => {
              modify((x) => ({ ...x, cursor: i }));
              R(false);
            }}
          >
            {i + 1}
            {e.flags.includes(id) ? " ⚑" : e.values[id] ? " ✓" : ""}
          </button>
        ))}
      </div>
      <div className="actions">
        {review ? (
          <button className="primary" onClick={submit}>
            Submit module
          </button>
        ) : (
          <>
            <button
              disabled={!e.cursor}
              onClick={() => modify((x) => ({ ...x, cursor: x.cursor - 1 }))}
            >
              Previous
            </button>
            <button
              className="primary"
              onClick={() =>
                e.cursor === e.ids.length - 1
                  ? R(true)
                  : modify((x) => ({ ...x, cursor: x.cursor + 1 }))
              }
            >
              {e.cursor === e.ids.length - 1 ? "Review module" : "Next"}
            </button>
          </>
        )}
        <button
          onClick={() => {
            if (document.fullscreenElement)
              void document.exitFullscreen().catch(() => {});
            else
              void document.documentElement
                .requestFullscreen?.()
                .catch(() => {});
          }}
        >
          Toggle full screen
        </button>
      </div>
    </article>
  );
}
