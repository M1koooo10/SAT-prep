"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { initial, type Progress } from "../lib/engine";
const key = "sat-studio-guest-v1";
export function useProgress() {
  const [p, set] = useState(initial);
  const [ready, loaded] = useState(false);
  const [error, fail] = useState("");
  const ref = useRef(p);
  useEffect(() => {
    function read() {
      try {
        const raw = localStorage.getItem(key);
        const value = raw ? JSON.parse(raw) : initial;
        if (
          !Array.isArray(value.answers) ||
          !Array.isArray(value.results) ||
          !value.profile
        )
          throw Error();
        ref.current = { ...initial, ...value };
        set(ref.current);
      } catch {
        fail("Saved activity could not be read. Check your browser storage.");
      }
      loaded(true);
    }
    read();
    const sync = (e: StorageEvent) => {
      if (e.key === key) read();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const update = useCallback((f: (p: Progress) => Progress) => {
    const next = f(ref.current);
    ref.current = next;
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      fail(
        "Browser storage is unavailable. Keep this tab open to retain this session.",
      );
    }
  }, []);
  return { p, update, ready, error };
}
export type Store = ReturnType<typeof useProgress>;
