import { type Question } from "./content";
import { type Exam, type Result } from "./engine";
export type SafeQuestion = Omit<Question, "answer" | "hint" | "explanation">;
export type ExamView = {
  id: string;
  version: number;
  module: number;
  subject: string;
  questions: SafeQuestion[];
  values: Record<string, string>;
  flags: string[];
  cursor: number;
  deadline: number;
  pausedUntil: number;
};
export function publicView(
  id: string,
  version: number,
  e: Exam,
  bank: Question[],
): ExamView {
  return {
    id,
    version,
    module: e.module,
    subject: e.modules[e.module],
    questions: e.ids.map((id) => {
      const q = bank.find((q) => q.id === id)!;
      return {
        id: q.id,
        subject: q.subject,
        domain: q.domain,
        skill: q.skill,
        difficulty: q.difficulty,
        prompt: q.prompt,
        passage: q.passage,
        graph: q.graph,
        table: q.table,
        options: q.options,
      };
    }),
    values: Object.fromEntries(e.ids.map((id) => [id, e.values[id] || ""])),
    flags: e.flags,
    cursor: e.cursor,
    deadline: e.deadline,
    pausedUntil: e.pausedUntil,
  };
}
export function resultView(result: Result, bank: Question[]) {
  return {
    ...result,
    review: result.records.map((a) => ({
      response: a,
      question: bank.find((q) => q.id === a.id)!,
    })),
  };
}
