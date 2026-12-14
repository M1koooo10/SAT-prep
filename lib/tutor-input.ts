import { z } from "zod";
export const tutorInput = z
  .object({
    question: z.string().trim().min(2).max(1200),
    subject: z.enum(["Math", "Reading and Writing"]),
  })
  .strict();
