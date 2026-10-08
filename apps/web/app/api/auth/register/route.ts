import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "../../../../lib/db";
import { hashPassword } from "../../../../lib/passwords";
import { sendVerificationEmail } from "../../../../lib/email";
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, password, universityId } = body;
  if (!name || !email || !password || !universityId) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters" },
      { status: 400 },
    );
  }
  const existing = await db.query(
    "select id from users where university_id = $1 and email = $2",
    [universityId, email],
  );
  if ((existing.rowCount ?? 0) > 0) {
    return NextResponse.json(
      { error: "An account with this email already exists" },
      { status: 409 },
    );
  }
  const passwordHash = await hashPassword(password);
  const userRes = await db.query(
    "insert into users (university_id, email, password_hash, name, status, email_verified_at) values ($1, $2, $3, $4, 'pending', null) returning id",
    [universityId, email, passwordHash, name],
  );
  const userId = userRes.rows[0].id;
  await db.query(
    "insert into roles (user_id, scope_org_node_id, role_type) values ($1, null, 'student')",
    [userId],
  );
  const token = crypto.randomBytes(32).toString("hex");
  await db.query(
    "insert into verification_tokens (user_id, token, type, expires_at) values ($1, $2, 'email_verify', now() + interval '24 hours')",
    [userId, token],
  );
  await sendVerificationEmail(email, name, token);
  return NextResponse.json({
    ok: true,
    redirectTo: "/auth/check-email?email=" + encodeURIComponent(email),
  });
}
