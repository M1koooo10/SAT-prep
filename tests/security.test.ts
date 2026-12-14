import { describe, it, expect } from "vitest";
import { questions } from "../lib/content";
import { startExam } from "../lib/engine";
import { publicView } from "../lib/exam-view";
import { item, isAdmin, examCommand } from "../lib/schemas";
describe("scored exam boundary", () => {
  it("serializes only current prompts and choices", () => {
    const e = startExam("Math", false, 0);
    const view = publicView("test", 0, e, questions);
    expect(view.questions.map((q) => q.id)).toEqual(e.ids);
    for (const q of view.questions) {
      expect(q).not.toHaveProperty("answer");
      expect(q).not.toHaveProperty("hint");
      expect(q).not.toHaveProperty("explanation");
    }
    expect(view).not.toHaveProperty("catalog");
  });
  it("checks an explicit administrator role and complete item metadata", () => {
    expect(isAdmin({})).toBe(false);
    expect(isAdmin({ role: "admin" })).toBe(true);
    expect(item.safeParse({ ...questions[0], rights: "" }).success).toBe(false);
    expect(item.safeParse(questions[0]).success).toBe(true);
  });
  it("rejects invalid attempt actions", () => {
    expect(
      examCommand.safeParse({ action: "finish", id: "test", version: -1 })
        .success,
    ).toBe(false);
  });
});
