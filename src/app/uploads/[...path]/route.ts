import { NextResponse, type NextRequest } from "next/server";
import { callBackend, cleanSegments } from "@/lib/backend-proxy";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ path: string[] }> };

async function serve(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const segments = cleanSegments(path);
  if (!segments) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "File not found" } },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }
  const target = `/uploads/${segments.map(encodeURIComponent).join("/")}`;
  return callBackend(request, target, {
    forwardBody: false,
    requestHeaders: new Headers({ accept: request.headers.get("accept") ?? "*/*" }),
  });
}

export async function GET(request: NextRequest, context: RouteContext) {
  return serve(request, context);
}

export async function HEAD(request: NextRequest, context: RouteContext) {
  return serve(request, context);
}

export const runtime = "nodejs";
