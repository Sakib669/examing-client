import { backendUrl } from "@/lib/api-server";

const FORWARD_REQUEST_HEADERS = [
  "accept",
  "accept-language",
  "authorization",
  "content-type",
  "cookie",
  "user-agent",
  "x-vercel-ip-city",
  "x-vercel-ip-country",
];

export function cleanSegments(path: string[] | undefined): string[] | null {
  if (!path || path.length === 0) {
    return null;
  }
  for (const segment of path) {
    if (!segment || segment === "." || segment === ".." || segment.includes("/") || segment.includes("\\")) {
      return null;
    }
  }
  return path;
}

export function proxyRequestHeaders(request: Request): Headers {
  const headers = new Headers();
  for (const name of FORWARD_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim();
  if (ip) {
    headers.set("x-forwarded-for", ip);
  }
  return headers;
}

export function proxyResponseHeaders(upstream: Response, fallbackCacheControl = "no-store"): Headers {
  const headers = new Headers();
  headers.set("cache-control", upstream.headers.get("cache-control") ?? fallbackCacheControl);
  for (const name of ["content-type", "retry-after", "www-authenticate"]) {
    const value = upstream.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  for (const cookie of upstream.headers.getSetCookie()) {
    headers.append("set-cookie", cookie);
  }
  return headers;
}

export async function callBackend(
  request: Request,
  path: string,
  options: { forwardBody?: boolean; requestHeaders?: Headers } = {},
): Promise<Response> {
  const method = request.method.toUpperCase();
  const hasBody = options.forwardBody !== false && method !== "GET" && method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  let upstream: Response;
  try {
    upstream = await fetch(backendUrl(path), {
      method,
      headers: options.requestHeaders ?? proxyRequestHeaders(request),
      body: body && body.byteLength > 0 ? body : undefined,
      cache: "no-store",
      redirect: "manual",
    });
  } catch {
    return Response.json(
      { error: { code: "BAD_GATEWAY", message: "Backend unavailable" } },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  const isHead = method === "HEAD";
  return new Response(isHead ? null : await upstream.arrayBuffer(), {
    status: upstream.status,
    headers: proxyResponseHeaders(upstream),
  });
}
