import { expect, it } from "vitest";
import { questions, lessons } from "../lib/content";
import { grade, fullAvailable } from "../lib/engine";
it("validates every original question and its answer key", () => {
  const ids = new Set(),
    stems = new Set();
  for (const q of questions) {
    const stem = [q.passage, q.prompt, JSON.stringify(q.table)]
      .join(" ")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    expect(ids.has(q.id), q.id).toBe(false);
    expect(stems.has(stem), q.id).toBe(false);
    ids.add(q.id);
    stems.add(stem);
    expect(q.explanation.length, q.id).toBeGreaterThan(25);
    expect(q.hint.length, q.id).toBeGreaterThan(8);
    expect(q.source && q.rights, q.id).toBeTruthy();
    if (q.options) {
      expect(
        q.options.filter((o) => o === q.answer),
        q.id,
      ).toHaveLength(1);
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
    }
    expect(grade(q, q.answer), q.id).toBe(true);
  }
});
it("has disjoint full-length form pools and exercises at all three levels for every lesson", () => {
  expect(fullAvailable("Both")).toBe(true);
  for (const lesson of lessons)
    expect(
      new Set(
        questions
          .filter((q) => q.skill === lesson.title)
          .map((q) => q.difficulty),
      ).size,
      lesson.title,
    ).toBe(3);
});
it("covers all eight domains with lessons and three difficulties", () => {
  const domains = new Set(questions.map((q) => q.domain));
  expect(domains.size).toBe(8);
  for (const domain of domains) {
    expect(lessons.some((l) => l.domain === domain)).toBe(true);
    expect(
      new Set(
        questions.filter((q) => q.domain === domain).map((q) => q.difficulty),
      ).size,
    ).toBe(3);
  }
});
