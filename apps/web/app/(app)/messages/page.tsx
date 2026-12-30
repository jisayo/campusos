import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthContext } from "../../../lib/authz";
import {
  getConversations,
  findOrCreateConversation,
} from "../../../lib/messages";

export default async function MessagesPage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect("/auth/login");

  const conversations = await getConversations(ctx.userId);

  async function startConversation(formData: FormData) {
    "use server";
    const authCtx = await getAuthContext();
    if (!authCtx) redirect("/auth/login");
    const email = formData.get("email");
    if (typeof email !== "string" || !email.trim()) return;
    const result = await findOrCreateConversation(
      authCtx.userId,
      email.trim(),
      authCtx.universityId,
    );
    if (result.id) {
      redirect("/messages/" + result.id);
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl text-bone mb-1">Messages</h1>
      <p className="text-muted mb-8">
        Direct conversations with classmates and staff.
      </p>

      <form
        action={startConversation}
        className="bg-surface border border-border rounded-md p-4 mb-8 flex gap-3"
      >
        <input
          name="email"
          type="email"
          required
          placeholder="Start a conversation by email..."
          className="flex-1 bg-ink border border-border rounded-sm px-4 py-2.5 text-bone text-sm"
        />
        <button
          type="submit"
          className="bg-gold text-ink px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-bright transition-colors"
        >
          Start
        </button>
      </form>

      {conversations.length === 0 ? (
        <p className="text-muted text-sm border border-dashed border-border rounded-md p-8 text-center">
          No conversations yet.
        </p>
      ) : (
        <div className="grid gap-3">
          {conversations.map(function (c) {
            return (
              <Link
                key={c.id}
                href={"/messages/" + c.id}
                className="block bg-surface border border-border rounded-md p-4 hover:border-gold/40 transition-colors"
              >
                <p className="text-bone text-sm">{c.otherUserName}</p>
                {c.lastMessageBody && (
                  <p className="text-muted text-xs mt-1 truncate">
                    {c.lastMessageBody}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
