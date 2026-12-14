"use client";
import { useState, useEffect, useCallback } from "react";
import { Brand } from "../../components/Brand";
import { accountApi } from "../../lib/account-api";
import type { Question } from "../../lib/content";
type Dataset = {
  items: { id: string; published: boolean; content: Question }[];
  attempts: number;
};
export default function Admin() {
  const [data, D] = useState<Dataset | null>(null),
    [raw, S] = useState("[]"),
    [publish, P] = useState(false),
    [msg, M] = useState("");
  const refresh = useCallback(async () => {
    try {
      D(await accountApi<Dataset>("/api/admin"));
    } catch (e) {
      M(String(e));
    }
  }, []);
  useEffect(() => {
    const timer = setTimeout(refresh, 0);
    return () => clearTimeout(timer);
  }, [refresh]);
  async function mutate(body: unknown) {
    try {
      await accountApi("/api/admin", body);
      M("Library updated.");
      await refresh();
    } catch (e) {
      M(String(e));
    }
  }
  return (
    <main className="homeSection">
      <Brand />
      <h1>Content administration</h1>
      <p role="status">{msg}</p>
      {data && (
        <>
          <article className="panel">
            <p>
              {data.items.length} library items · {data.attempts} platform
              attempts
            </p>
            <label>
              Question dataset (JSON array)
              <textarea
                rows={12}
                value={raw}
                onChange={(e) => S(e.target.value)}
              />
            </label>
            <label>
              <span>
                <input
                  style={{ width: "auto" }}
                  type="checkbox"
                  checked={publish}
                  onChange={(e) => P(e.target.checked)}
                />{" "}
                I reviewed the content and rights. Publish these questions.
              </span>
            </label>
            <button
              className="primary"
              onClick={() => {
                try {
                  void mutate({
                    action: "save",
                    items: JSON.parse(raw),
                    publish,
                  });
                } catch {
                  M("Enter a valid JSON array.");
                }
              }}
            >
              Save questions
            </button>
          </article>
          {data.items.map((q) => (
            <article className="panel" key={q.id}>
              <small>{q.published ? "Published" : "Draft"}</small>
              <h3>{q.content.prompt}</h3>
              <button
                onClick={() => {
                  S(JSON.stringify([q.content], null, 2));
                  P(q.published);
                  window.scrollTo(0, 0);
                }}
              >
                Edit question
              </button>
              <button
                onClick={() => {
                  if (confirm("Delete this question from future exams?"))
                    void mutate({ action: "delete", id: q.id });
                }}
              >
                Delete
              </button>
            </article>
          ))}
        </>
      )}
    </main>
  );
}
