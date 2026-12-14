"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Brand } from "../../components/Brand";
import { Prompt, Choices } from "../../components/Practice";
import { accountApi } from "../../lib/account-api";
import { remaining, type Section } from "../../lib/engine";
import type { ExamView, resultView } from "../../lib/exam-view";
type Data = { exam?: ExamView | null; result?: ReturnType<typeof resultView> };
export default function AccountExam() {
  const [data, D] = useState<Data>({}),
    [kind, K] = useState<Section>("Both"),
    [full, F] = useState(false),
    [busy, B] = useState(true),
    [msg, M] = useState(""),
    [review, R] = useState(false),
    [tick, T] = useState(Date.now),
    [draft, V] = useState("");
  const lock = useRef(false);
  const request = useCallback(async (body?: unknown) => {
    if (lock.current) return;
    lock.current = true;
    B(true);
    M("");
    try {
      const next = await accountApi<Data>("/api/exams", body);
      D(next);
      if (next.exam)
        V(next.exam.values[next.exam.questions[next.exam.cursor].id] || "");
      return next;
    } catch (e) {
      M(e instanceof Error ? e.message : "Unable to save.");
    } finally {
      lock.current = false;
      B(false);
    }
  }, []);
  useEffect(() => {
    const timer = setTimeout(request, 0);
    return () => clearTimeout(timer);
  }, [request]);
  const e = data.exam;
  useEffect(() => {
    if (!e) return;
    const id = setInterval(() => {
      const now = Date.now();
      T(now);
      if (now >= e.deadline) {
        void request();
        R(false);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [e, request]);
  const q = e?.questions[e.cursor];
  function save(value: string, cursor: number, flag: boolean) {
    if (!e || !q) return;
    return request({
      action: "save",
      id: e.id,
      version: e.version,
      question: q.id,
      value,
      cursor,
      flag,
    });
  }
  useEffect(() => {
    if (!e || !q || q.options || draft === e.values[q.id] || busy || msg)
      return;
    const timer = setTimeout(
      () =>
        void request({
          action: "save",
          id: e.id,
          version: e.version,
          question: q.id,
          value: draft,
          cursor: e.cursor,
          flag: e.flags.includes(q.id),
        }),
      600,
    );
    return () => clearTimeout(timer);
  }, [draft, e, q, busy, msg, request]);
  return (
    <main className="homeSection">
      <Brand />
      <p>
        <Link href="/account">Account settings</Link>
      </p>
      <h1>Scored exam workspace</h1>
      {msg && (
        <p role="alert">
          {msg} <button onClick={() => void request()}>Refresh attempt</button>
        </p>
      )}
      {!e && (
        <section className="panel">
          <h2>Start an exam</h2>
          <label>
            Sections
            <select value={kind} onChange={(v) => K(v.target.value as Section)}>
              <option value="Both">Both sections</option>
              <option>Math</option>
              <option>Reading and Writing</option>
            </select>
          </label>
          <label>
            Form
            <select
              value={full ? "full" : "short"}
              onChange={(v) => F(v.target.value === "full")}
            >
              <option value="short">Short checkpoint</option>
              <option value="full">Full-length form</option>
            </select>
          </label>
          <p>
            Only published, reviewed items are eligible. The server keeps time
            and grades each module.
          </p>
          <button
            disabled={busy || !!msg}
            onClick={() => void request({ action: "start", kind, full })}
            className="primary"
          >
            Start scored exam
          </button>
        </section>
      )}
      {e && q && (
        <article className="panel">
          <div className="row">
            <strong>
              {e.subject} · Module {(e.module % 2) + 1}
            </strong>
            <span role="timer">
              {Math.floor(remaining(e.deadline, tick) / 60)}:
              {String(remaining(e.deadline, tick) % 60).padStart(2, "0")}
            </span>
          </div>
          {e.pausedUntil > tick ? (
            <h2>Section break · {remaining(e.pausedUntil, tick)} seconds</h2>
          ) : review ? (
            <>
              <h2>Review module</h2>
              <p>
                {Object.values(e.values).filter(Boolean).length} of{" "}
                {e.questions.length} answered. {e.flags.length} marked for
                review.
              </p>
              <button onClick={() => R(false)}>Return to questions</button>
              <button
                className="primary"
                disabled={busy}
                onClick={async () => {
                  if (
                    await request({
                      action: "finish",
                      id: e.id,
                      version: e.version,
                    })
                  )
                    R(false);
                }}
              >
                Submit module
              </button>
            </>
          ) : (
            <>
              <p>
                Question {e.cursor + 1} of {e.questions.length}
              </p>
              <Prompt q={q} />
              <Choices
                q={q}
                value={draft}
                locked={busy}
                change={(v) => {
                  V(v);
                  if (q.options) void save(v, e.cursor, e.flags.includes(q.id));
                }}
              />
              <button
                disabled={busy}
                aria-pressed={e.flags.includes(q.id)}
                onClick={() =>
                  void save(draft, e.cursor, !e.flags.includes(q.id))
                }
              >
                Mark for review
              </button>
              <div className="gridNav">
                {e.questions.map((v, i) => (
                  <button
                    aria-current={i === e.cursor}
                    disabled={busy}
                    key={v.id}
                    onClick={() => void save(draft, i, e.flags.includes(q.id))}
                  >
                    {i + 1}
                    {e.flags.includes(v.id) ? " ⚑" : ""}
                  </button>
                ))}
              </div>
              <div className="actions">
                <button
                  disabled={busy || !e.cursor}
                  onClick={() =>
                    void save(draft, e.cursor - 1, e.flags.includes(q.id))
                  }
                >
                  Previous
                </button>
                {e.cursor + 1 < e.questions.length && (
                  <button
                    disabled={busy}
                    onClick={() =>
                      void save(draft, e.cursor + 1, e.flags.includes(q.id))
                    }
                  >
                    Next
                  </button>
                )}
                <button
                  disabled={busy}
                  onClick={async () => {
                    if (await save(draft, e.cursor, e.flags.includes(q.id)))
                      R(true);
                  }}
                >
                  Review module
                </button>
              </div>
            </>
          )}
        </article>
      )}
      {data.result && (
        <article className="panel">
          <h2>Estimated practice scores</h2>
          {Object.entries(data.result.scores).map(([s, n]) => (
            <p key={s}>
              {s} · {n}
            </p>
          ))}
          {data.result.review.map(({ response: a, question: q }) => (
            <details key={q.id}>
              <summary>
                {a.correct ? "Correct" : "Review"} · {q.skill} · {a.seconds}s
              </summary>
              <Prompt q={q} />
              <p>
                Your response: {a.value || "Omitted"}. Correct answer:{" "}
                {q.answer}.
              </p>
              <p>{q.explanation}</p>
            </details>
          ))}
        </article>
      )}
    </main>
  );
}
