"use client";
import { useState } from "react";
import { publicClient } from "../lib/auth";
export default function AskTutor() {
  const [subject, S] = useState("Math"),
    [text, T] = useState(""),
    [response, R] = useState(""),
    [busy, B] = useState(false);
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        e.preventDefault();
        B(true);
        try {
          const session = (await publicClient()?.auth.getSession())?.data
            .session;
          if (!session) {
            R("Sign in from Account settings to ask a provider.");
            return;
          }
          const r = await fetch("/api/tutor", {
            method: "POST",
            headers: {
              Authorization: "Bearer " + session.access_token,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ question: text, subject }),
          });
          const j = await r.json();
          R(j.answer || j.error);
        } catch {
          R("Unable to contact the tutor.");
        } finally {
          B(false);
        }
      }}
    >
      <label>
        Subject
        <select value={subject} onChange={(e) => S(e.target.value)}>
          <option>Math</option>
          <option>Reading and Writing</option>
        </select>
      </label>
      <label>
        Ask Studio AI
        <textarea
          maxLength={1200}
          minLength={2}
          value={text}
          onChange={(e) => T(e.target.value)}
          required
        />
      </label>
      <button disabled={busy}>{busy ? "Thinking…" : "Ask tutor"}</button>
      <p aria-live="polite">{response}</p>
    </form>
  );
}
