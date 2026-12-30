import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { verifyPassword, hashPassword } from "../../../../lib/passwords";
import { getAuthContext } from "../../../../lib/authz";

export async function POST(req: NextRequest) {
  const ctx = await getAuthContext();
  if (!ctx) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }
  if (ctx.status === "suspended") {
    return NextResponse.json(
      { error: "This account has been suspended" },
      { status: 403 },
    );
  }

  const body = await req.json();
  const currentPassword = body.currentPassword;
  const newPassword = body.newPassword;

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  if (newPassword.length < 8) {
    return NextResponse.json(
      { error: "New password must be at least 8 characters" },
      { status: 400 },
    );
  }

  const res = await db.query("select password_hash from users where id = $1", [
    ctx.userId,
  ]);
  if (res.rowCount === 0) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }

  const valid = await verifyPassword(
    currentPassword,
    res.rows[0].password_hash,
  );
  if (!valid) {
    return NextResponse.json(
      { error: "Current password is incorrect" },
      { status: 401 },
    );
  }

  const newHash = await hashPassword(newPassword);
  await db.query("update users set password_hash = $1 where id = $2", [
    newHash,
    ctx.userId,
  ]);

  return NextResponse.json({ ok: true });
}
