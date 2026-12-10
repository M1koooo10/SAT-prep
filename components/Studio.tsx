"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  CalendarDays,
  Sigma,
  BookOpen,
  Library,
  Timer,
  ClipboardCheck,
  Sparkles,
  NotebookPen,
  Languages,
  SquareFunction,
  ChartNoAxesCombined,
  Award,
  Settings,
  Menu,
  SunMoon,
} from "lucide-react";
import { Brand } from "./Brand";
import { useProgress, type Store } from "./store";
import { Overview, Planner } from "./Overview";
import { Library as Lessons, Bank } from "./Practice";
import { Vocabulary, FormulaLab, Tutor } from "./Labs";
import { ExamRoom } from "./Exam";
import { pages } from "../lib/navigation";
import { questions } from "../lib/content";
import { summary, initial } from "../lib/engine";
const icons = [
  LayoutDashboard,
  CalendarDays,
  Sigma,
  BookOpen,
  Library,
  Timer,
  ClipboardCheck,
  Sparkles,
  NotebookPen,
  Languages,
  SquareFunction,
  ChartNoAxesCombined,
  Award,
  Settings,
];
function Preferences({ s }: { s: Store }) {
  const [p, P] = useState(s.p.profile),
    [msg, M] = useState("");
  return (
    <form
      className="panel settings"
      onSubmit={(e) => {
        e.preventDefault();
        s.update((x) => ({ ...x, profile: p }));
        M("Study preferences saved.");
      }}
    >
      <h2>Your study preferences</h2>
      <label>
        Name or nickname
        <input
          value={p.name}
          maxLength={60}
          onChange={(e) => P({ ...p, name: e.target.value })}
        />
      </label>
      {(["target", "current", "minutes"] as const).map((k) => (
        <label key={k}>
          {
            {
              target: "Target score",
              current: "Current score (optional)",
              minutes: "Daily study minutes",
            }[k]
          }
          <input
            type="number"
            min={k === "minutes" ? 5 : 400}
            max={k === "minutes" ? 240 : 1600}
            required={k !== "current"}
            value={p[k] || ""}
            onChange={(e) => P({ ...p, [k]: Number(e.target.value) })}
          />
        </label>
      ))}
      <label>
        Exam date
        <input
          type="date"
          value={p.date}
          onChange={(e) => P({ ...p, date: e.target.value })}
        />
      </label>
      {(["strong", "weak"] as const).map((k) => (
        <label key={k}>
          {k === "weak" ? "Focus domain" : "Strong domain"}
          <select
            value={p[k]}
            onChange={(e) => P({ ...p, [k]: e.target.value })}
          >
            <option value="">Choose a domain</option>
            {[...new Set(questions.map((q) => q.domain))].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      ))}
      <label>
        Navigation language
        <select
          value={p.language}
          onChange={(e) => P({ ...p, language: e.target.value })}
        >
          {["English", "Русский", "Қазақша"].map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      <button className="primary">Save preferences</button>
      <p role="status">{msg}</p>
      <Link href="/studio/tests">Take the diagnostic checkpoint</Link>
      <hr />
      <button
        type="button"
        onClick={() => {
          if (confirm("Delete all guest progress stored in this browser?")) {
            s.update(() => structuredClone(initial));
            P(initial.profile);
            M("Guest progress cleared.");
          }
        }}
      >
        Clear guest data
      </button>
    </form>
  );
}
export default function Studio({
  page,
  domain,
}: {
  page: string;
  domain: string;
}) {
  const s = useProgress(),
    [menu, M] = useState(false),
    [dark, D] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      D(localStorage.getItem("studio-theme") === "dark"),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const language = Math.max(
      0,
      ["English", "Русский", "Қазақша"].indexOf(s.p.profile.language),
    ),
    title = pages[page][language];
  const xp = summary(s.p.answers).xp + s.p.completed.length * 25;
  return (
    <div className={"studio " + (dark ? "dark" : "")}>
      <aside className={menu ? "opened" : ""}>
        <Brand />
        <nav>
          {Object.keys(pages).map((id, i) => {
            const I = icons[i];
            return (
              <Link
                aria-current={page === id ? "page" : undefined}
                key={id}
                href={"/studio/" + id}
                onClick={() => M(false)}
              >
                <I size={18} />
                {pages[id][language]}
              </Link>
            );
          })}
        </nav>
        <Link className="accountLink" href="/account">
          Account settings
        </Link>
      </aside>
      <main className="work">
        <div className="topbar">
          <button
            className="mobileMenu"
            aria-label="Toggle navigation"
            onClick={() => M(!menu)}
          >
            <Menu />
          </button>
          <span>Workspace / {title}</span>
          <div>
            <span className="tag">Guest workspace</span>
            <button
              aria-label="Toggle theme"
              onClick={() => {
                D(!dark);
                localStorage.setItem("studio-theme", dark ? "light" : "dark");
              }}
            >
              <SunMoon size={17} />
            </button>
          </div>
        </div>
        <motion.section
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.17 }}
          className="workBody"
        >
          <h1>{title}</h1>
          {s.error && <p role="alert">{s.error}</p>}
          {!s.ready ? (
            <div className="skeleton" aria-label="Loading saved activity" />
          ) : (
            <>
              {page === "dashboard" && <Overview s={s} />}{" "}
              {page === "analytics" && <Overview s={s} analytics />}
              {page === "plan" && (
                <>
                  <Planner p={s.p} />
                  <Link href="/studio/settings">
                    Adjust your study preferences
                  </Link>
                </>
              )}
              {(page === "math" || page === "reading") && (
                <Lessons
                  key={page}
                  s={s}
                  subject={page === "math" ? "Math" : "Reading and Writing"}
                />
              )}{" "}
              {page === "bank" && <Bank s={s} domain={domain} />}{" "}
              {page === "mistakes" && <Bank s={s} mistakes />}
              {(page === "tests" || page === "mock") && (
                <ExamRoom s={s} mock={page === "mock"} />
              )}{" "}
              {page === "vocabulary" && <Vocabulary s={s} />}{" "}
              {page === "formulas" && <FormulaLab />}{" "}
              {page === "tutor" && <Tutor s={s} />}{" "}
              {page === "settings" && <Preferences s={s} />}{" "}
              {page === "achievements" && (
                <article className="panel">
                  <Award />
                  <h2>Level {1 + Math.floor(xp / 100)}</h2>
                  <p>
                    {xp} XP earned · {100 - (xp % 100)} XP to the next level
                  </p>
                  <progress max="100" value={xp % 100} />
                  {[
                    [s.p.answers.length, 1, "First response"],
                    [s.p.answers.length, 25, "25 practice answers"],
                    [s.p.completed.length, 1, "First lesson"],
                    [s.p.results.length, 1, "First timed checkpoint"],
                  ].map(([v, n, name]) => (
                    <p key={name}>
                      {Number(v) >= Number(n) ? "✓ Earned" : "In progress"} ·{" "}
                      {name}
                    </p>
                  ))}
                </article>
              )}
            </>
          )}
        </motion.section>
      </main>
    </div>
  );
}
