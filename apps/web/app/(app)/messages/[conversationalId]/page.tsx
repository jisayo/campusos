import { redirect, notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getAuthContext } from "../../../../lib/authz";
import {
  isParticipant,
  getMessages,
  sendMessage,
} from "../../../../lib/messages";

export default async function ConversationPage({
  params,
}: {
  params: { conversationId: string };
}) {
  const ctx = await getAuthContext();
  if (!ctx) redirect("/auth/login");

  const allowed = await isParticipant(params.conversationId, ctx.userId);
  if (!allowed) notFound();

  const messages = await getMessages(params.conversationId);

  async function handleSend(formData: FormData) {
    "use server";
    const authCtx = await getAuthContext();
    if (!authCtx) redirect("/auth/login");
    const isAllowed = await isParticipant(
      params.conversationId,
      authCtx.userId,
    );
    if (!isAllowed) notFound();
    const body = formData.get("body");
    if (typeof body !== "string" || !body.trim()) return;
    await sendMessage(params.conversationId, authCtx.userId, body);
    revalidatePath("/messages/" + params.conversationId);
  }

  return (
    <div className="max-w-2xl">
      <div className="grid gap-3 mb-6">
        {messages.length === 0 ? (
          <p className="text-muted text-sm border border-dashed border-border rounded-md p-8 text-center">
            No messages yet. Say hello.
          </p>
        ) : (
          messages.map(function (m) {
            const isMine = m.senderId === ctx.userId;
            return (
              <div
                key={m.id}
                className={
                  "max-w-[75%] rounded-md p-3 " +
                  (isMine
                    ? "bg-gold/10 border border-gold/30 ml-auto"
                    : "bg-surface border border-border")
                }
              >
                <p className="text-muted text-xs mb-1">
                  {isMine ? "You" : m.senderName}
                </p>
                <p className="text-bone text-sm">{m.body}</p>
              </div>
            );
          })
        )}
      </div>

      <form action={handleSend} className="flex gap-3">
        <input
          name="body"
          required
          placeholder="Type a message..."
          className="flex-1 bg-surface border border-border rounded-sm px-4 py-2.5 text-bone text-sm"
        />
        <button
          type="submit"
          className="bg-gold text-ink px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-bright transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}
