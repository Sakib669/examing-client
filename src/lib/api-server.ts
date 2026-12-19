import { env } from "@/lib/env";

export function backendUrl(path: string): string {
  return `${env.API_BASE_URL.replace(/\/+$/, "")}${path}`;
}

export async function getApiJson<T>(
  path: string,
  init: { headers?: HeadersInit; allowNotFound?: boolean } = {},
): Promise<T | null> {
  const response = await fetch(backendUrl(path), {
    headers: { accept: "application/json", ...init.headers },
    cache: "no-store",
  });
  if (init.allowNotFound && response.status === 404) {
    return null;
  }
  const payload = (await response.json().catch(() => null)) as
    | T
    | { error?: { message?: string } }
    | null;
  if (!response.ok || payload === null) {
    const message =
      payload && typeof payload === "object" && "error" in payload
        ? payload.error?.message
        : undefined;
    throw new Error(message ?? `Backend request failed (${response.status})`);
  }
  return payload as T;
}
