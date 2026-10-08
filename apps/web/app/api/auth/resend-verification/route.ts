import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "../../../../lib/db";
import { sendVerificationEmail } from "../../../../lib/email";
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
    if (user.status === "pending") {
      const token = crypto.randomBytes(32).toString("hex");
      await db.query(
        "insert into verification_tokens (user_id, token, type, expires_at) values ($1, $2, 'email_verify', now() + interval '24 hours')",
        [user.id, token],
      );
      await sendVerificationEmail(email, user.name, token);
    }
  }
  return NextResponse.json({
    ok: true,
    message:
      "If that email is registered and not yet verified, a new link has been sent.",
  });
}
