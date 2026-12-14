import { it, expect } from "vitest";
import { questions } from "../lib/content";
import {
  initial,
  grade,
  estimate,
  routeFor,
  startExam,
  finishModule,
  remaining,
  summary,
  plan,
  record,
  mistakeIds,
  fullAvailable,
  type Answer,
  type Exam,
} from "../lib/engine";
import { bearer } from "../lib/auth";
import { tutorInput } from "../lib/tutor-input";
const a: Answer = {
  id: questions[0].id,
  correct: true,
  value: questions[0].answer,
  at: 1000,
  seconds: 60,
};
it("accepts equivalent numeric responses and rejects empty, mixed and infinite values", () => {
  const q = { ...questions[0], options: undefined, answer: "0.5" };
  for (const value of ["1/2", ".5", "0.500"])
    expect(grade(q, value)).toBe(true);
  for (const value of ["", "1/0", "0.5x"]) expect(grade(q, value)).toBe(false);
});
it("bounds score estimates and routes by completed performance", () => {
  expect(estimate([a])).toBe(800);
  expect(estimate([{ ...a, correct: false }])).toBe(200);
  expect(routeFor([a])).toBe("advanced");
  expect(routeFor([])).toBe("foundation");
});
it("uses an absolute deadline after a saved attempt is restored", () => {
  const e = startExam("Math", false, 100);
  e.values[e.ids[0]] = "4";
  const restored: Exam = JSON.parse(JSON.stringify(e));
  expect(restored.values).toEqual(e.values);
  expect(remaining(restored.deadline, 60100)).toBe(300);
  expect(remaining(restored.deadline, 999999)).toBe(0);
});
it.each(["Math", "Reading and Writing", "Both"] as const)(
  "completes %s forms with distinct items",
  (kind) => {
    for (const full of [false, true]) {
      if (full && !fullAvailable(kind)) continue;
      let e = startExam(kind, full, 0);
      const used = new Set<string>();
      for (let i = 0; i < e.modules.length; i++) {
        for (const id of e.ids) {
          expect(used.has(id)).toBe(false);
          used.add(id);
        }
        const next = finishModule(e, e.deadline);
        if ("scores" in next) {
          expect(next.records).toHaveLength(used.size);
          expect(Object.values(next.scores)).toEqual(
            kind === "Both" ? [200, 200] : [200],
          );
          if (kind === "Both" && full) expect(used.size).toBe(98);
        } else {
          if (i === 1 && kind === "Both" && full)
            expect(next.pausedUntil).toBe(e.deadline + 600000);
          e = next;
        }
      }
    }
  },
);
it("tracks missed questions even after mastery and exposes honest dashboard totals", () => {
  const wrong = { ...a, correct: false };
  const p = record({ ...initial, mastered: [a.id] }, [wrong, a]);
  expect(mistakeIds(p)).toEqual([a.id]);
  expect(summary(p.answers)).toEqual({
    count: 2,
    minutes: 2,
    accuracy: 50,
    xp: 13,
  });
  expect(p.reviews[a.id]).toBeGreaterThan(a.at);
});
it("plans from time and observed weakest domain", () => {
  const p = record(
    { ...initial, profile: { ...initial.profile, minutes: 30 } },
    [a],
  );
  expect(plan(p).minutes).toBe(30);
  expect(plan(p).weak).toBe(questions[0].domain);
  expect(plan(p).count).toBe(15);
});
it("requires a single bearer token and rejects malformed tutor requests", () => {
  expect(bearer(null)).toBe(null);
  expect(bearer("Bearer ")).toBe(null);
  expect(bearer("Bearer two words")).toBe(null);
  expect(bearer("Bearer abc")).toBe("abc");
  expect(tutorInput.safeParse({ question: "a", subject: "Math" }).success).toBe(
    false,
  );
  expect(
    tutorInput.safeParse({ question: "What is slope?", subject: "Math" })
      .success,
  ).toBe(true);
});
