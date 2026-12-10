"use client";
import AskTutor from "./AskTutor";
import { useState } from "react";
import { vocabulary, formulas, questions } from "../lib/content";
import { MathText } from "./Practice";
import type { Store } from "./store";
export function FormulaLab() {
  const [search, S] = useState("");
  const entries = formulas.filter((f) =>
    (f.title + " " + f.example).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <label>
        Search formulas
        <input
          type="search"
          value={search}
          onChange={(e) => S(e.target.value)}
        />
      </label>
      <div className="tiles">
        {entries.map((f) => (
          <article className="tile" key={f.title}>
            <h3>{f.title}</h3>
            <MathText formula={f.formula} />
            <p>{f.example}</p>
          </article>
        ))}
      </div>
      {!entries.length && <p>No matching formulas.</p>}
    </>
  );
}
export function Vocabulary({ s }: { s: Store }) {
  const [word, W] = useState(0),
    [open, O] = useState(false),
    [guess, G] = useState("");
  const [now] = useState(Date.now);
  const due = vocabulary.filter((v) => (s.p.vocabDue[v.word] || 0) <= now);
  const card = due[word % due.length];
  if (!card)
    return (
      <div className="panel">
        All cards reviewed. Your next cards will appear when due.
      </div>
    );
  const options = vocabulary
    .filter((_, i) => i < 3)
    .concat(card)
    .filter((v, i, a) => a.findIndex((x) => x.word === v.word) === i)
    .sort((a, b) => a.word.localeCompare(b.word));
  return (
    <article className="panel">
      <small>{due.length} cards due</small>
      <h2>{card.word}</h2>
      <p>{card.example}</p>
      <label>
        Choose the meaning
        <select value={guess} onChange={(e) => G(e.target.value)}>
          <option value="">Choose a definition</option>
          {options.map((x) => (
            <option key={x.word}>{x.definition}</option>
          ))}
        </select>
      </label>
      {guess && (
        <p>
          {guess === card.definition ? "Correct" : "Try another definition"}
        </p>
      )}
      <button onClick={() => O(!open)}>
        {open ? "Hide" : "Reveal"} definition
      </button>
      {open && <p>{card.definition}</p>}
      <div className="actions">
        {[1, 3].map((days) => (
          <button
            key={days}
            onClick={() => {
              s.update((p) => ({
                ...p,
                vocabDue: {
                  ...p.vocabDue,
                  [card.word]: Date.now() + days * 86400000,
                },
              }));
              W(0);
              O(false);
              G("");
            }}
          >
            Review in {days} {days === 1 ? "day" : "days"}
          </button>
        ))}
        <button
          onClick={() => {
            W(word + 1);
            O(false);
            G("");
          }}
        >
          Skip
        </button>
      </div>
    </article>
  );
}
export function Tutor({ s }: { s: Store }) {
  const [id, I] = useState(questions[0].id),
    [mode, M] = useState("Hint");
  const q = questions.find((q) => q.id === id)!;
  if (s.p.exam)
    return (
      <div className="panel">
        Studio AI is paused during your active practice exam.
      </div>
    );
  return (
    <div className="panel">
      <small>Studio AI · Guided demo</small>
      <h2>Work through a question</h2>
      <label>
        Practice question
        <select
          value={id}
          onChange={(e) => {
            I(e.target.value);
            M("Hint");
          }}
        >
          {questions.map((q) => (
            <option value={q.id} key={q.id}>
              {q.skill} · {q.prompt.slice(0, 70)}
            </option>
          ))}
        </select>
      </label>
      <p>{q.passage}</p>
      <h3>{q.prompt}</h3>
      <div className="actions">
        {["Hint", "Worked solution", "Next lesson"].map((x) => (
          <button aria-pressed={x === mode} key={x} onClick={() => M(x)}>
            {x}
          </button>
        ))}
      </div>
      <p className="feedback">
        {mode === "Hint"
          ? q.hint
          : mode === "Worked solution"
            ? q.explanation
            : "Review " + q.domain + " in the " + q.subject + " library."}
      </p>
      <AskTutor />
    </div>
  );
}
