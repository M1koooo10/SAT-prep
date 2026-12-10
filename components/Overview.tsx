"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Target,
  BookOpen,
  Flame,
  Clock3,
  ListChecks,
  ChartNoAxesCombined,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from "recharts";
import { groups, summary, plan, type Progress } from "../lib/engine";
import { Report } from "./Exam";
import type { Store } from "./store";
const day = (at: number) => new Date(at).toLocaleDateString("en-CA");
export function Planner({ p }: { p: Progress }) {
  const v = plan(p);
  return (
    <article className="panel">
      <small>Personalized study plan</small>
      <h2>Your next {v.minutes} minutes</h2>
      {[
        [
          "Learn",
          "Study " + v.weak,
          "/studio/" +
            (v.weak.includes("Algebra") ||
            v.weak.includes("Math") ||
            v.weak.includes("Geometry") ||
            v.weak.includes("Data Analysis")
              ? "math"
              : "reading"),
        ],
        [
          "Practice",
          "Answer " + v.count + " questions",
          "/studio/bank?domain=" + encodeURIComponent(v.weak),
        ],
        ["Review", v.review, "/studio/mistakes"],
        ["Weekly goal", v.weekly, "/studio/tests"],
      ].map(([t, n, u]) => (
        <Link href={u} key={t} className="task">
          <ListChecks size={19} />
          <div>
            <small>{t}</small>
            <strong>{n}</strong>
          </div>
        </Link>
      ))}
    </article>
  );
}
export function Overview({
  s,
  analytics = false,
}: {
  s: Store;
  analytics?: boolean;
}) {
  const [now] = useState(Date.now);
  const p = s.p,
    v = summary(p.answers),
    weak = groups(p.answers, "domain"),
    latest = p.results.at(-1);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return {
      name: d.toLocaleDateString("en", { weekday: "short" }),
      questions: p.answers.filter((a) => day(a.at) === day(+d)).length,
    };
  });
  const active = new Set(p.answers.map((a) => day(a.at)));
  let streak = 0;
  const d = new Date();
  if (!active.has(day(+d))) d.setDate(d.getDate() - 1);
  while (active.has(day(+d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return (
    <>
      {!analytics && (
        <div className="focus">
          <div>
            <p className="eyebrow">Daily focus</p>
            <h2>
              {p.exam
                ? "Your checkpoint is in progress"
                : p.answers.length
                  ? "Build on your last session"
                  : "Start with a practice checkpoint"}
            </h2>
            <p>
              {p.exam
                ? "Your saved answers are ready."
                : "Find the skills to work on next with an adaptive question set."}
            </p>
            <Link className="btn primary" href="/studio/tests">
              {p.exam ? "Resume checkpoint" : "Start checkpoint"}
            </Link>
          </div>
          <Target size={84} strokeWidth={1} />
        </div>
      )}
      <div className="stats">
        {[
          [BookOpen, "Questions", v.count],
          [ChartNoAxesCombined, "Accuracy", v.count ? v.accuracy + "%" : "—"],
          [Clock3, "Study time", v.minutes + " min"],
          [Flame, "Streak", streak + " days"],
        ].map(([Icon, l, n]) => {
          const I = Icon as typeof Target;
          return (
            <div key={String(l)}>
              <I size={18} />
              <small>{String(l)}</small>
              <strong>{String(n)}</strong>
            </div>
          );
        })}
      </div>
      <div className="columns">
        <article className="panel">
          <small>Last seven days</small>
          <h2>Weekly activity</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={days}>
              <CartesianGrid vertical={false} strokeDasharray="3 5" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} width={28} />
              <Tooltip />
              <Bar dataKey="questions" fill="#6366f1" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p>
            Daily study goal ·{" "}
            {Math.round(
              p.answers
                .filter((a) => day(a.at) === day(now))
                .reduce((n, a) => n + a.seconds, 0) / 60,
            )}{" "}
            / {p.profile.minutes} minutes
          </p>
        </article>
        <Planner p={p} />
      </div>
      <div className="columns">
        <article className="panel">
          <h2>Score history</h2>
          <p>
            Target {p.profile.target} ·{" "}
            {latest
              ? "Latest practice estimates"
              : "Take a checkpoint to see your first estimate."}
          </p>
          {latest && (
            <>
              <p>
                Math {latest.scores.Math ?? "—"} · Reading and Writing{" "}
                {latest.scores["Reading and Writing"] ?? "—"}
              </p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart
                  data={p.results.map((r, i) => ({ n: i + 1, ...r.scores }))}
                >
                  <XAxis dataKey="n" />
                  <YAxis domain={[200, 800]} />
                  <Tooltip />
                  <Line dataKey="Math" stroke="#6366f1" />
                  <Line dataKey="Reading and Writing" stroke="#10b981" />
                </LineChart>
              </ResponsiveContainer>
            </>
          )}
        </article>
        <article className="panel">
          <h2>Topic mastery</h2>
          {weak.length ? (
            weak.map((w) => (
              <p key={w.name}>
                {w.name} · {w.accuracy}%
                <progress value={w.accuracy} max="100" />
              </p>
            ))
          ) : (
            <p>Answer questions to see which topics need more practice.</p>
          )}
        </article>
      </div>
      {analytics && (
        <>
          <article className="panel">
            <h2>Skill profile</h2>
            {weak.length >= 3 ? (
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={weak}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="name" />
                  <Radar dataKey="accuracy" fill="#6366f1" fillOpacity={0.3} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p>Practice at least three domains to see a radar chart.</p>
            )}
            {groups(p.answers, "difficulty").map((x) => (
              <p key={x.name}>
                {x.name} · {x.accuracy}% across {x.count} responses
              </p>
            ))}
          </article>
          {p.results
            .slice()
            .reverse()
            .map((r) => (
              <Report key={r.at} result={r} />
            ))}
        </>
      )}
    </>
  );
}
