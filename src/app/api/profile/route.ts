import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { VALID_TOKEN } from "@/lib/constants";

function constantTimeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  // Check header exists
  if (!authHeader) {
    return NextResponse.json({ error: "Missing authorization header" }, { status: 401 });
  }

  // Check it starts with "Bearer "
  if (!authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Invalid authorization format" }, { status: 401 });
  }

  // Extract token after "Bearer "
  const token = authHeader.slice(7);

  // Check token is not empty
  if (!token) {
    return NextResponse.json({ error: "Token is empty" }, { status: 401 });
  }

  // Timing-safe comparison to prevent timing attacks
  if (!constantTimeCompare(token, VALID_TOKEN)) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  return NextResponse.json({
    name: "Admin User",
    email: "admin@connexin.com",
  });
}
