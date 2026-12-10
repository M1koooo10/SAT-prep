import { questions, type Question } from "./content";
export type Subject = Question["subject"];
export type Answer = {
  id: string;
  value: string;
  correct: boolean;
  at: number;
  seconds: number;
};
export type Section = Subject | "Both";
export type Exam = {
  kind: Section;
  modules: Subject[];
  module: number;
  ids: string[];
  used: string[];
  values: Record<string, string>;
  flags: string[];
  times: Record<string, number>;
  cursor: number;
  deadline: number;
  records: Answer[];
  full: boolean;
  pausedUntil: number;
  route: "standard" | "foundation" | "advanced";
};
export type Result = {
  at: number;
  records: Answer[];
  scores: Partial<Record<Subject, number>>;
  full: boolean;
};
export type Profile = {
  name: string;
  target: number;
  current: number;
  minutes: number;
  date: string;
  weak: string;
  strong: string;
  language: string;
};
export type Progress = {
  profile: Profile;
  answers: Answer[];
  bookmarks: string[];
  completed: string[];
  mastered: string[];
  reviews: Record<string, number>;
  vocabDue: Record<string, number>;
  results: Result[];
  exam: Exam | null;
};
export const initial: Progress = {
  profile: {
    name: "",
    target: 1400,
    current: 0,
    minutes: 20,
    date: "",
    weak: "",
    strong: "",
    language: "English",
  },
  answers: [],
  bookmarks: [],
  completed: [],
  mastered: [],
  reviews: {},
  vocabDue: {},
  results: [],
  exam: null,
};
export const subjects: Subject[] = ["Reading and Writing", "Math"];
export const byId = new Map(questions.map((q) => [q.id, q]));
function numeric(s: string) {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(s)) return NaN;
  const [a, b = "1"] = s.split("/");
  return Number(a) / Number(b);
}
export function grade(q: Question, value: string) {
  const v = value.trim();
  return q.options
    ? v === q.answer
    : Number.isFinite(numeric(v)) &&
        Math.abs(numeric(v) - numeric(q.answer)) < 0.000001;
}
export function accuracy(a: Answer[]) {
  return a.length
    ? Math.round((100 * a.filter((x) => x.correct).length) / a.length)
    : 0;
}
export function summary(a: Answer[]) {
  return {
    count: a.length,
    accuracy: accuracy(a),
    minutes: Math.round(a.reduce((s, x) => s + x.seconds, 0) / 60),
    xp: a.reduce((s, x) => s + (x.correct ? 10 : 3), 0),
  };
}
export function groups(a: Answer[], key: "domain" | "skill" | "difficulty") {
  const g: Record<string, Answer[]> = {};
  for (const x of a) {
    const q = byId.get(x.id);
    if (q) (g[q[key]] ??= []).push(x);
  }
  return Object.entries(g)
    .map(([name, items]) => ({
      name,
      count: items.length,
      accuracy: accuracy(items),
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}
export function plan(p: Progress) {
  const weak =
    groups(p.answers, "domain")[0]?.name ||
    p.profile.weak ||
    questions[0].domain;
  const remaining = p.profile.date
    ? Math.max(
        1,
        Math.ceil((Date.parse(p.profile.date) - Date.now()) / 86400000),
      )
    : 60;
  const gap =
    p.profile.target -
    (p.results.at(-1)?.scores.Math &&
    p.results.at(-1)?.scores["Reading and Writing"]
      ? Object.values(p.results.at(-1)!.scores).reduce((a, b) => a + b, 0)
      : p.profile.current || p.profile.target);
  return {
    weak,
    minutes: p.profile.minutes,
    count: Math.max(2, Math.floor(p.profile.minutes / (gap > 200 ? 3 : 2))),
    review:
      remaining <= 14 ? "Review missed questions" : "Revisit a previous lesson",
    weekly:
      remaining <= 14
        ? "Complete a timed section"
        : "Take a diagnostic check-in",
  };
}
export function routeFor(a: Answer[]) {
  return accuracy(a) >= 65 ? "advanced" : "foundation";
}
const size = (s: Subject) => (s === "Math" ? 22 : 27);
export function fullAvailable(kind: Section, bank: Question[] = questions) {
  return subjects
    .filter((s) => kind === "Both" || s === kind)
    .every((s) =>
      (["Easy", "Medium", "Hard"] as const).every(
        (d) =>
          bank.filter((q) => q.subject === s && q.difficulty === d).length >=
          size(s),
      ),
    );
}
export function remaining(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
function moduleItems(
  subject: Subject,
  used: string[],
  route: Exam["route"],
  full: boolean,
  bank: Question[],
) {
  const level =
    route === "standard" ? "Medium" : route === "advanced" ? "Hard" : "Easy";
  const pool = bank.filter(
    (q) =>
      q.subject === subject &&
      !used.includes(q.id) &&
      (!full || q.difficulty === level),
  );
  const rank = { Easy: 1, Medium: 2, Hard: 3 };
  const randomized = pool
    .map((q) => ({ q, t: Math.random() }))
    .sort((a, b) => a.t - b.t);
  if (route !== "standard")
    randomized.sort(
      (a, b) =>
        (rank[a.q.difficulty] - rank[b.q.difficulty]) *
        (route === "advanced" ? -1 : 1),
    );
  return randomized.slice(0, full ? size(subject) : 4).map((x) => x.q.id);
}
function duration(s: Subject, full: boolean) {
  return (full ? (s === "Math" ? 35 : 32) : 6) * 60000;
}
export function startExam(
  kind: Section,
  full: boolean,
  now: number,
  bank: Question[] = questions,
): Exam {
  if (full && !fullAvailable(kind, bank))
    throw Error("Insufficient distinct items");
  const modules = subjects
    .filter((s) => kind === "Both" || s === kind)
    .flatMap((s) => [s, s]);
  if (
    !full &&
    modules.some((s) => bank.filter((q) => q.subject === s).length < 8)
  )
    throw Error("Insufficient distinct items");
  const ids = moduleItems(modules[0], [], "standard", full, bank);
  return {
    kind,
    modules,
    module: 0,
    ids,
    used: ids,
    values: {},
    flags: [],
    times: {},
    cursor: 0,
    deadline: now + duration(modules[0], full),
    records: [],
    full,
    pausedUntil: 0,
    route: "standard",
  };
}
export function finishModule(
  e: Exam,
  now: number,
  bank: Question[] = questions,
): Exam | Result {
  const catalog = new Map(bank.map((q) => [q.id, q]));
  const answers = e.ids.map((id) => ({
    id,
    value: e.values[id] || "",
    correct: grade(catalog.get(id)!, e.values[id] || ""),
    at: now,
    seconds: e.times[id] || 0,
  }));
  const records = [...e.records, ...answers];
  const index = e.module + 1;
  if (index === e.modules.length) {
    const scores: Result["scores"] = {};
    for (const s of new Set(e.modules))
      scores[s] = estimate(
        records.filter((a) => catalog.get(a.id)?.subject === s),
        catalog,
      );
    return { at: now, records, scores, full: e.full };
  }
  const subject = e.modules[index];
  const route = index % 2 ? routeFor(answers) : "standard";
  const ids = moduleItems(subject, e.used, route, e.full, bank);
  const pausedUntil = index === 2 && e.full ? now + 600000 : 0;
  return {
    ...e,
    module: index,
    ids,
    used: [...e.used, ...ids],
    cursor: 0,
    flags: [],
    route,
    records,
    pausedUntil,
    deadline: (pausedUntil || now) + duration(subject, e.full),
  };
}
export function estimate(a: Answer[], catalog = byId) {
  const weights = { Easy: 1, Medium: 1.25, Hard: 1.5 };
  const sum = a.reduce(
    (s, x) => s + (x.correct ? weights[catalog.get(x.id)!.difficulty] : 0),
    0,
  );
  const max = a.reduce((s, x) => s + weights[catalog.get(x.id)!.difficulty], 0);
  return 200 + 10 * Math.round(60 * (max ? sum / max : 0));
}
export function mistakeIds(p: Progress) {
  return [
    ...new Set(p.answers.filter((a) => !a.correct).map((a) => a.id)),
  ].filter((id) => !p.mastered.includes(id));
}
export function record(p: Progress, items: Answer[]): Progress {
  const wrong = new Set(items.filter((x) => !x.correct).map((x) => x.id));
  const reviews = { ...p.reviews };
  for (const a of items) {
    if (!a.correct) reviews[a.id] = a.at;
    else if (a.id in reviews) reviews[a.id] = a.at + 3 * 86400000;
  }
  return {
    ...p,
    answers: [...p.answers, ...items],
    reviews,
    mastered: p.mastered.filter((id) => !wrong.has(id)),
  };
}
