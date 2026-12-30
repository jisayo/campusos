import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db";
import { redis } from "../../../../lib/redis";
import { getAuthContext } from "../../../../lib/authz";
import { invalidateAuthContext } from "@campusos/shared";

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
  const name = body.name;

  if (!name || typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  await db.query("update users set name = $1 where id = $2", [
    name.trim(),
    ctx.userId,
  ]);
  await invalidateAuthContext(redis, ctx.userId);

  return NextResponse.json({ ok: true });
}
