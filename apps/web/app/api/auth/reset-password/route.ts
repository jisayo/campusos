import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { hashPassword } from "../../../../lib/passwords";
import { createSessionResponse } from "../../../../lib/session";
export async function POST(req: NextRequest) {
  const { token, newPassword } = await req.json();
  if (!token || !newPassword) {
    return NextResponse.json(
      { error: "Missing token or new password" },
      { status: 400 },
    );
  }
  if (newPassword.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters" },
      { status: 400 },
    );
  }
  const tokenRes = await db.query(
    "select id, user_id, expires_at, used_at from verification_tokens where token = $1 and type = 'password_reset'",
    [token],
  );
  if (tokenRes.rowCount === 0) {
    return NextResponse.json(
      { error: "Invalid or expired reset link" },
      { status: 400 },
    );
  }
  const record = tokenRes.rows[0];
  if (record.used_at) {
    return NextResponse.json(
      { error: "This reset link has already been used" },
      { status: 400 },
    );
  }
  if (new Date(record.expires_at) < new Date()) {
    return NextResponse.json(
      { error: "This reset link has expired. Request a new one." },
      { status: 400 },
    );
  }
  const passwordHash = await hashPassword(newPassword);
  await db.query("update users set password_hash = $1 where id = $2", [
    passwordHash,
    record.user_id,
  ]);
  await db.query(
    "update verification_tokens set used_at = now() where id = $1",
    [record.id],
  );
  return createSessionResponse(record.user_id, "/dashboard");
}
