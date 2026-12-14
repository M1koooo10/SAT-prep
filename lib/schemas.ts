import { z } from "zod";
export const item = z
  .object({
    id: z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/),
    subject: z.enum(["Math", "Reading and Writing"]),
    domain: z.string().trim().min(2).max(120),
    skill: z.string().trim().min(2).max(120),
    difficulty: z.enum(["Easy", "Medium", "Hard"]),
    prompt: z.string().trim().min(8).max(5000),
    passage: z.string().max(12000).optional(),
    options: z.array(z.string().trim().min(1).max(1200)).length(4).optional(),
    answer: z.string().trim().min(1).max(1200),
    explanation: z.string().trim().min(20).max(5000),
    hint: z.string().min(5).max(1200),
    graph: z
      .object({
        xLabel: z.string().max(100),
        yLabel: z.string().max(100),
        points: z.array(z.tuple([z.number(), z.number()])).max(100),
      })
      .optional(),
    table: z
      .array(z.array(z.string().max(200)).min(1).max(12))
      .max(30)
      .optional(),
    source: z.string().trim().min(1).max(500),
    rights: z.string().trim().min(1).max(500),
  })
  .strict()
  .superRefine((q, c) => {
    const numeric =
      /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+)?$/.test(q.answer) &&
      Number(q.answer.split("/")[1] ?? 1) !== 0;
    if (
      q.options
        ? !q.options.includes(q.answer) || new Set(q.options).size !== 4
        : !numeric
    )
      c.addIssue({ code: "custom", message: "Invalid answer or choices" });
  });
export const examCommand = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("start"),
    kind: z.enum(["Both", "Math", "Reading and Writing"]),
    full: z.boolean(),
  }),
  z.object({
    action: z.literal("save"),
    id: z.uuid(),
    version: z.number().int().nonnegative(),
    cursor: z.number().int().nonnegative(),
    question: z.string().max(80),
    value: z.string().max(1200),
    flag: z.boolean(),
  }),
  z.object({
    action: z.literal("finish"),
    id: z.uuid(),
    version: z.number().int().nonnegative(),
  }),
]);
export const isAdmin = (metadata: Record<string, unknown>) =>
  metadata.role === "admin";
