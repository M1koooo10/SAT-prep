"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Brand } from "../../components/Brand";
import { publicClient } from "../../lib/auth";
import type { Session } from "@supabase/supabase-js";
export default function Account() {
  const router = useRouter();
  const [client] = useState(publicClient),
    [session, S] = useState<Session | null>(null),
    [mode, M] = useState("Log in"),
    [email, E] = useState(""),
    [password, P] = useState(""),
    [msg, Z] = useState(""),
    [busy, B] = useState(false);
  useEffect(() => {
    if (!client) return;
    const { data } = client.auth.onAuthStateChange((event, s) => {
      S(s);
      if (event === "PASSWORD_RECOVERY") M("Set new password");
    });
    return () => data.subscription.unsubscribe();
  }, [client]);
  async function submit() {
    if (!client) return;
    B(true);
    Z("");
    try {
      const redirect = location.origin + "/account";
      const r =
        mode === "Set new password"
          ? await client.auth.updateUser({ password })
          : mode === "Recover password"
            ? await client.auth.resetPasswordForEmail(email, {
                redirectTo: redirect,
              })
            : mode === "Register"
              ? await client.auth.signUp({
                  email,
                  password,
                  options: { emailRedirectTo: redirect },
                })
              : await client.auth.signInWithPassword({ email, password });
      if (r.error) throw r.error;
      Z(
        mode === "Register"
          ? "Registration submitted. Check your email if verification is enabled."
          : mode === "Recover password"
            ? "Check your email for the recovery link."
            : "Saved.",
      );
      P("");
      if (mode === "Set new password") M("Log in");
      if (mode === "Register" && "session" in r.data && r.data.session)
        router.push("/studio/settings");
    } catch (e) {
      Z(e instanceof Error ? e.message : "Request failed.");
    } finally {
      B(false);
    }
  }
  return (
    <main className="auth">
      <Brand />
      <section className="panel">
        <h1>
          {session && mode !== "Set new password" ? "Your account" : mode}
        </h1>
        {!client ? (
          <>
            <p>
              This installation is in guest mode. Practice, lessons and progress
              tracking are available in this browser.
            </p>
            <Link href="/studio/dashboard" className="btn primary">
              Open guest workspace
            </Link>
          </>
        ) : session && mode !== "Set new password" ? (
          <>
            <p>{session.user.email}</p>
            <Link className="btn primary" href="/exam">
              Account exam workspace
            </Link>
            {session.user.app_metadata.role === "admin" && (
              <Link className="btn" href="/admin">
                Content administration
              </Link>
            )}
            <Link className="btn" href="/studio/settings">
              Set study preferences
            </Link>
            <button
              onClick={async () => {
                const r = await client.auth.signOut();
                Z(r.error?.message || "Signed out.");
              }}
            >
              Log out
            </button>
            <button
              onClick={async () => {
                if (!confirm("Permanently delete your SAT Studio account?"))
                  return;
                try {
                  const r = await fetch("/api/account", {
                    method: "DELETE",
                    headers: {
                      Authorization: "Bearer " + session.access_token,
                    },
                  });
                  if (!r.ok)
                    throw Error("Account deletion could not be completed.");
                  await client.auth.signOut({ scope: "local" });
                  Z("Account deleted.");
                } catch (e) {
                  Z(String(e));
                }
              }}
            >
              Delete account
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submit();
            }}
          >
            {mode !== "Set new password" && (
              <label>
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => E(e.target.value)}
                />
              </label>
            )}
            {mode !== "Recover password" && (
              <label>
                Password
                <input
                  type="password"
                  required
                  minLength={mode === "Log in" ? 1 : 8}
                  value={password}
                  onChange={(e) => P(e.target.value)}
                  autoComplete={
                    mode === "Log in" ? "current-password" : "new-password"
                  }
                />
              </label>
            )}
            <button className="primary" disabled={busy}>
              {mode}
            </button>
            {["Log in", "Register", "Recover password"]
              .filter((x) => x !== mode)
              .map((x) => (
                <button
                  type="button"
                  onClick={() => {
                    M(x);
                    Z("");
                  }}
                  key={x}
                >
                  {x}
                </button>
              ))}
            {process.env.NEXT_PUBLIC_GOOGLE_AUTH === "true" && (
              <button
                type="button"
                onClick={async () => {
                  const r = await client.auth.signInWithOAuth({
                    provider: "google",
                    options: { redirectTo: location.origin + "/account" },
                  });
                  if (r.error) Z(r.error.message);
                }}
              >
                Continue with Google
              </button>
            )}
          </form>
        )}
        <p role="status">{msg}</p>
      </section>
      <Link href="/">Return home</Link>
    </main>
  );
}
