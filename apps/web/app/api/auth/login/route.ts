import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { verifyPassword } from "../../../../lib/passwords";
import { createSessionResponse } from "../../../../lib/session";
import { checkRateLimit, getClientIp } from "../../../../lib/rateLimit";
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const { allowed } = await checkRateLimit(`login:${ip}`, 5, 900);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again in a few minutes." },
      { status: 429 },
    );
  }
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 },
    );
  }
  const res = await db.query(
    "select id, password_hash, status from users where email = $1 limit 1",
    [email],
  );
  if (res.rowCount === 0) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }
  const user = res.rows[0];
  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }
  if (user.status === "suspended") {
    return NextResponse.json(
      { error: "This account has been suspended" },
      { status: 403 },
    );
  }
  if (user.status === "pending") {
    return NextResponse.json(
      {
        error: "Please verify your email before logging in",
        code: "unverified",
        email,
      },
      { status: 403 },
    );
  }
  return createSessionResponse(user.id, "/dashboard");
}
