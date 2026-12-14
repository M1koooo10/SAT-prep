import { publicClient } from "./auth";
export async function accountApi<T>(path: string, body?: unknown): Promise<T> {
  const session = (await publicClient()?.auth.getSession())?.data.session;
  if (!session)
    throw Error("Sign in from Account settings to open this workspace.");
  const response = await fetch(path, {
    cache: "no-store",
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + session.access_token,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw Error(data.error || "Access denied or service unavailable.");
  return data;
}
