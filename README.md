# SAT Studio

**[Open SAT Studio](https://sat-prep-sandy.vercel.app)**

**Your Path to 1600.** SAT Studio is an independent Digital SAT preparation app. The guest workspace includes 173 original questions, 40 lessons, 24 formula entries, 16 vocabulary cards, timed adaptive exams and a mistake notebook. A new learner starts with an empty activity history.

## Run locally

Use Node.js 24 and npm. From the development branch, run:

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Choose **Start learning** for the guest dashboard, **Question Bank** for filtered practice, or **Mock Exams → Start full-length form** for a complete timed test. Guest mode requires no keys. Answers, preferences, active exams and progress persist in the current browser profile. Clear guest data from Settings.

## Learning and assessment

- All eight SAT domains have lessons with explanations, worked examples and practice at three editorial difficulty levels. Math formulas render with KaTeX. The question bank includes numerical responses, multiple choice, passages, tables and a scatterplot.
- Filter by subject, domain, skill, difficulty or prior activity. Bookmark a question or practice a filtered set. The mistake notebook records errors, repeated misses and review dates.
- A full test has two 27-question Reading and Writing modules at 32 minutes each and two 22-question Math modules at 35 minutes each, with a 10-minute break between sections. Either section can also be taken independently.
- A short diagnostic uses two four-question modules per selected section, each lasting six minutes. Full forms draw module one from the medium pool. At least 65% correct routes to a hard second module. Other attempts use the easy pool. Items are unique within an attempt. Short forms prioritize easier or harder unused items for the second module.
- The guest simulator includes answer autosave, flags, question navigation, review before submission, passage selection, elimination, full-screen mode and a basic calculator. Deadlines are absolute. Reopening the simulator reconciles expired modules.
- The planner uses practice results, time budget, target and exam date. Charts, XP, completion and streaks use recorded activity. Navigation labels are available in English, Russian and Kazakh. Questions are in English.

### Estimated scores

Correct answers contribute their item weight (easy 1, medium 1.25, hard 1.5). A section estimate is 200 plus ten times the rounded product of 60 and the fraction of available weighted points earned. An omission contributes zero. Both section estimates sum to a total on a combined form. Routing affects the difficulty mix. Estimates use an editorial model without psychometric calibration. Short forms have particularly high uncertainty. College Board has no affiliation with this project.

## Architecture

| Location | Responsibility |
| --- | --- |
| `app/` | Next.js App Router pages, public introduction, account and exam workspaces |
| `app/api/` | Authenticated account deletion, scored exams, tutor and content administration |
| `components/` | React learning tools, guest exam runner, dashboard, charts and UI primitives |
| `lib/content.ts` | Typed original question bank, lessons, vocabulary and formula catalog |
| `lib/engine.ts` | Grading, form selection, timing, estimates, study plans and analytics |
| `lib/exam-view.ts` | Allowlisted exam payloads and post-submission review |
| `supabase/migrations/` | PostgreSQL schema, privileges, RLS and atomic tutor request metering |
| `tests/` | Vitest content and engine checks, embedded PostgreSQL tests, Playwright flows |

The interface uses TypeScript, Tailwind CSS, a shadcn-style button, Motion, Lucide, Recharts and KaTeX. Zod validates imported items and API commands. Guest state stays local. The separate account exam workspace verifies Supabase access tokens, checks ownership, timestamps operations on the server and uses versioned updates to detect concurrent writes. Each attempt keeps a content snapshot so that editing a question preserves earlier grading. Production exam responses contain current question prompts and choices. Solutions become available after completion.

## Optional Supabase setup

1. Create a Supabase project. Run `001_accounts.sql` followed by `002_content.sql` from `supabase/migrations` in the SQL editor.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and the server-only `SUPABASE_SERVICE_ROLE_KEY`. Restart Next.js.
3. Enable the email provider, configure email verification and delivery, set the site URL, and allow the development or production `/account` redirect. To enable Google, configure the OAuth provider and set `NEXT_PUBLIC_GOOGLE_AUTH=true`.
4. Use **Log in** to register, verify an email, recover a password, sign in or delete an account. The account screen links to the server-scored exam workspace.
5. Assign trusted administrators the `role` value `admin` in Supabase **app metadata** using a privileged management environment. Students cannot grant this role through their profile. The admin screen can create, edit, delete, publish or unpublish questions and import validated JSON arrays.
6. The hosted catalog starts empty. To generate optional **draft** seed SQL, run `npm run --silent seed:sql` and execute its output in the SQL editor. Existing IDs are preserved. Review drafts before publishing. The seed reproduces public guest exercises. For confidential assessments, import independently authored items unavailable in the public guest library. Full forms need at least 27 items at each difficulty for Reading and Writing and 22 at each difficulty for Math.

Question imports use the fields in `lib/schemas.ts`. Each row requires an ID, subject, domain, skill, difficulty, prompt, answer, hint, explanation, source and rights. Four-option questions store the answer as the exact option text. Numerical questions omit options. Questions can also include a passage, table or coordinate data.

## Studio AI

The included guided tutor shows an authored hint, worked solution or lesson suggestion. For live responses, configure Supabase and either `OPENAI_API_KEY` or `GEMINI_API_KEY` on the server. Optional model overrides are `OPENAI_MODEL` and `GEMINI_MODEL`. OpenAI has priority when both keys are set. A signed-in learner can submit a question from the tutor. The API limits each account to 20 provider requests per hour and checks for active scored exams. AI responses never publish questions automatically.

## Verification and deployment

```sh
npm run lint
npm run typecheck
npm run validate
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production server on port 3107. With Edge installed, set `PLAYWRIGHT_CHANNEL=msedge` to use it. Database tests apply the migrations to embedded PostgreSQL with local test roles, exercise cross-student isolation and verify tutor quotas.

For Vercel, import the development branch, select the Next.js preset, use Node.js 24, and keep the project root as the build directory. The build command is `npm run build`. Guest mode works without environment variables. For account features, configure the variables above in the intended Vercel environment, apply the migrations, redeploy, and register the deployed account URL with Supabase.

## Content and release scope

The educational content and artwork were created for SAT Studio. Attribution and rights metadata accompany each question. No official exam items or proprietary reference assets are bundled. Dependencies retain their own licenses.

This release delivers the guest learning MVP and an optional account-backed exam service. Guest learning history and planner data do not yet synchronize between devices. Account exam results are separate from the guest dashboard. Russian and Kazakh coverage currently applies to navigation. Administrative lesson and vocabulary editing, CSV import, custom exam assembly, a normalized schema for all learning activities, and parity between the guest and account exam interfaces remain future work. The planner derives current recommendations on demand. Live OAuth, email delivery and AI provider responses require integration testing against configured services before a public release.
