import { NextRequest, NextResponse } from "next/server";

// Fail closed until approved RSO credentials and verified identity persistence exist.
// The review demo never invokes this endpoint.
export async function GET(request: NextRequest): Promise<NextResponse> {
  return NextResponse.redirect(new URL("/?error=RIOT_RSO_NOT_AVAILABLE", request.url));
}
