// ponytail: off Vercel there is no unspoofable client IP in the request headers.
// Return null so the API uses the TCP peer (loopback when Next runs beside it).
export function platformClientIp(get: (name: string) => string | null): string | null {
  if (!process.env.VERCEL) {
    return null;
  }
  const vercel = get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercel) {
    return vercel.slice(0, 200);
  }
  const real = get("x-real-ip")?.trim();
  return real ? real.slice(0, 200) : null;
}
