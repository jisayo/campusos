import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db";
import { createSessionResponse } from "../../../lib/session";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.redirect(
      new URL("/auth/login?error=missing_token", APP_URL),
    );
  }
  const tokenRes = await db.query(
    "select id, user_id, expires_at, used_at from verification_tokens where token = $1 and type = 'email_verify'",
    [token],
  );
  if (tokenRes.rowCount === 0) {
    return NextResponse.redirect(
      new URL("/auth/login?error=invalid_token", APP_URL),
    );
  }
  const record = tokenRes.rows[0];
  if (record.used_at) {
    return NextResponse.redirect(
      new URL("/auth/login?error=token_already_used", APP_URL),
    );
  }
  if (new Date(record.expires_at) < new Date()) {
    return NextResponse.redirect(
      new URL("/auth/login?error=token_expired", APP_URL),
    );
  }
  await db.query(
    "update users set status = 'active', email_verified_at = now() where id = $1",
    [record.user_id],
  );
  await db.query(
    "update verification_tokens set used_at = now() where id = $1",
    [record.id],
  );
  const jsonRes = await createSessionResponse(record.user_id, "/dashboard");
  const cookie = jsonRes.cookies.get("session");
  const redirectRes = NextResponse.redirect(
    new URL("/dashboard?welcome=1", APP_URL),
  );
  if (cookie)
    redirectRes.cookies.set(cookie.name, cookie.value, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  return redirectRes;
}
