import { NextRequest, NextResponse } from "next/server";

// Review deployment is intentionally fail-closed. Only the fictional demo and
// public information pages are available; no legacy authentication or mutations.
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (["/", "/demo", "/privacy", "/terms", "/riot.txt", "/favicon.ico"].includes(path)) {
    return NextResponse.next();
  }
  return new NextResponse("Not available in the review prototype.", { status: 404 });
}
export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
