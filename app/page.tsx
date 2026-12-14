import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Clock3,
  ChartNoAxesCombined,
  Sparkles,
  NotebookPen,
} from "lucide-react";
import { Brand } from "../components/Brand";
import GraphPreview from "../components/GraphPreview";
export default function Home() {
  return (
    <main className="landing">
      <header>
        <Brand />
        <nav>
          <Link href="#practice">Practice</Link>
          <Link href="#features">Features</Link>
          <Link href="#faq">FAQ</Link>
        </nav>
        <div>
          <Link className="login" href="/account">
            Log in
          </Link>
          <Link className="btn primary" href="/studio/dashboard">
            Get started
          </Link>
        </div>
      </header>
      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow">
            <span className="dot" />
            Your Path to 1600.
          </p>
          <h1>
            Master the
            <br />
            <em>Digital SAT.</em>
          </h1>
          <p>
            Practice smarter, understand your mistakes, and build a personalized
            path toward your target SAT score.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/studio/dashboard">
              Start learning
            </Link>
            <Link className="btn" href="#practice">
              Explore practice
            </Link>
          </div>
          <small>No account needed for guest practice.</small>
        </div>
        <GraphPreview />
      </section>
      <section id="practice" className="homeSection">
        <p className="eyebrow">Practice library</p>
        <h2>Choose your starting point.</h2>
        <div className="tiles">
          {[
            [
              Calculator,
              "SAT Math",
              "Build fluency with equations, data and geometry.",
              "math",
            ],
            [
              BookOpen,
              "Reading & Writing",
              "Interpret passages, revise sentences and sharpen your reasoning.",
              "reading",
            ],
            [
              Clock3,
              "Timed practice",
              "Try two timed modules and review each answer.",
              "tests",
            ],
          ].map(([Icon, title, desc, path]) => {
            const I = Icon as typeof Calculator;
            return (
              <Link
                className="tile"
                key={String(path)}
                href={"/studio/" + path}
              >
                <I />
                <h3>{String(title)}</h3>
                <p>{String(desc)}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section id="features" className="homeSection">
        <h2>Learn from each attempt.</h2>
        <div className="tiles">
          {[
            [Sparkles, "Studio AI", "Try a guided hint", "tutor"],
            [
              ChartNoAxesCombined,
              "Progress analytics",
              "Explore your activity",
              "analytics",
            ],
            [
              NotebookPen,
              "Mistake notebook",
              "Revisit missed questions",
              "mistakes",
            ],
          ].map(([Icon, t, d, p]) => {
            const I = Icon as typeof Calculator;
            return (
              <Link key={String(t)} className="tile" href={"/studio/" + p}>
                <I />
                <h3>{String(t)}</h3>
                {String(d)}
              </Link>
            );
          })}
        </div>
      </section>
      <section id="faq" className="homeSection">
        <h2>Common questions</h2>
        {[
          [
            "Where is my guest progress saved?",
            "Your answers, bookmarks and active practice exam stay in this browser.",
          ],
          [
            "Are the scores official?",
            "SAT Studio estimates are for practice. Short checkpoints cover fewer questions and have much greater uncertainty.",
          ],
          [
            "Can I use the tutor during a test?",
            "Tutor assistance is paused while a timed session is active.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <footer>
        <Brand />
        <span>Independent Digital SAT preparation</span>
      </footer>
    </main>
  );
}
