import { NextResponse, type NextRequest } from "next/server";
import { callBackend, cleanSegments } from "@/lib/backend-proxy";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ path: string[] }> };

async function proxy(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const segments = cleanSegments(path);
  if (!segments) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Route not found" } },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }
  const target = `/api/v1/${segments.map(encodeURIComponent).join("/")}${request.nextUrl.search}`;
  return callBackend(request, target);
}

export async function GET(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function HEAD(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export async function OPTIONS(request: NextRequest, context: RouteContext) {
  return proxy(request, context);
}

export const runtime = "nodejs";
