import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "../../../../lib/db";
import { sendPasswordResetEmail } from "../../../../lib/email";
export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }
  const res = await db.query(
    "select id, name, status from users where email = $1 limit 1",
    [email],
  );
  if (res.rowCount !== 0) {
    const user = res.rows[0];
    if (user.status !== "suspended") {
      const token = crypto.randomBytes(32).toString("hex");
      await db.query(
        "insert into verification_tokens (user_id, token, type, expires_at) values ($1, $2, 'password_reset', now() + interval '1 hour')",
        [user.id, token],
      );
      await sendPasswordResetEmail(email, user.name, token);
    }
  }
  return NextResponse.json({
    ok: true,
    message:
      "If that email is registered, a password reset link has been sent.",
  });
}
