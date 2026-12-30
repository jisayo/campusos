import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getAuthContext } from "../../../lib/authz";
import { db } from "../../../lib/db";
export default async function NotificationsPage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect("/auth/login");
  const res = await db.query(
    "select id, type, title, body, link, read_at, created_at from notifications where user_id = $1 order by created_at desc limit 50",
    [ctx.userId],
  );
  const notifications = res.rows;
  const unreadCount = notifications.filter(function (n) {
    return !n.read_at;
  }).length;
  async function markAllRead() {
    "use server";
    const authCtx = await getAuthContext();
    if (!authCtx) redirect("/auth/login");
    await db.query(
      "update notifications set read_at = now() where user_id = $1 and read_at is null",
      [authCtx.userId],
    );
    revalidatePath("/notifications");
  }
  async function markOneRead(formData: FormData) {
    "use server";
    const authCtx = await getAuthContext();
    if (!authCtx) redirect("/auth/login");
    const notificationId = formData.get("id");
    await db.query(
      "update notifications set read_at = now() where id = $1 and user_id = $2",
      [notificationId, authCtx.userId],
    );
    revalidatePath("/notifications");
  }
  return (
    <div className="max-w-2xl">
      {" "}
      <div className="flex items-center justify-between mb-1">
        {" "}
        <h1 className="text-3xl text-bone">Notifications</h1>{" "}
        {unreadCount > 0 && (
          <form action={markAllRead}>
            {" "}
            <button
              type="submit"
              className="text-gold text-sm hover:text-gold-bright"
            >
              {" "}
              Mark all as read{" "}
            </button>{" "}
          </form>
        )}{" "}
      </div>{" "}
      <p className="text-muted mb-8">{unreadCount} unread</p>{" "}
      {notifications.length === 0 ? (
        <p className="text-muted text-sm border border-dashed border-border rounded-md p-8 text-center">
          {" "}
          No notifications yet.{" "}
        </p>
      ) : (
        <div className="grid gap-3">
          {" "}
          {notifications.map(function (n) {
            return (
              <div
                key={n.id}
                className={
                  "bg-surface border rounded-md p-4 flex items-start justify-between gap-4 " +
                  (n.read_at ? "border-border" : "border-gold/40")
                }
              >
                {" "}
                <div>
                  {" "}
                  <div className="flex items-center gap-2 mb-1">
                    {" "}
                    {!n.read_at && (
                      <span className="w-2 h-2 rounded-full bg-gold" />
                    )}{" "}
                    <p className="text-bone text-sm">{n.title}</p>{" "}
                  </div>{" "}
                  {n.body && (
                    <p className="text-muted text-xs">{n.body}</p>
                  )}{" "}
                </div>{" "}
                {!n.read_at && (
                  <form action={markOneRead}>
                    {" "}
                    <input type="hidden" name="id" value={n.id} />{" "}
                    <button
                      type="submit"
                      className="text-xs text-muted hover:text-gold whitespace-nowrap"
                    >
                      {" "}
                      Mark read{" "}
                    </button>{" "}
                  </form>
                )}{" "}
              </div>
            );
          })}{" "}
        </div>
      )}{" "}
    </div>
  );
}
