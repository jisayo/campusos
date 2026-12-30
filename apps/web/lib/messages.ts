import { db } from './db';

export interface ConversationSummary {
  id: string;
  otherUserName: string;
  lastMessageBody: string | null;
  lastMessageAt: string | null;
}

export async function getConversations(userId: string): Promise<ConversationSummary[]> {
  const res = await db.query(
    'select c.id, ' +
    '(select u.name from conversation_participants cp2 join users u on u.id = cp2.user_id where cp2.conversation_id = c.id and cp2.user_id != $1 limit 1) as other_user_name, ' +
    '(select m.body from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) as last_message_body, ' +
    '(select m.created_at from messages m where m.conversation_id = c.id order by m.created_at desc limit 1) as last_message_at ' +
    'from conversations c join conversation_participants cp on cp.conversation_id = c.id ' +
    'where cp.user_id = $1 order by last_message_at desc nulls last',
    [userId]
  );
  return res.rows.map(function (r) {
    return {
      id: r.id,
      otherUserName: r.other_user_name || 'Unknown',
      lastMessageBody: r.last_message_body,
      lastMessageAt: r.last_message_at,
    };
  });
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  body: string;
  createdAt: string;
}

export async function isParticipant(conversationId: string, userId: string): Promise<boolean> {
  const res = await db.query(
    'select 1 from conversation_participants where conversation_id = $1 and user_id = $2',
    [conversationId, userId]
  );
  return (res.rowCount ?? 0) > 0;
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  const res = await db.query(
    'select m.id, m.sender_id, u.name as sender_name, m.body, m.created_at from messages m join users u on u.id = m.sender_id where m.conversation_id = $1 order by m.created_at asc',
    [conversationId]
  );
  return res.rows.map(function (r) {
    return { id: r.id, senderId: r.sender_id, senderName: r.sender_name, body: r.body, createdAt: r.created_at };
  });
}

export async function sendMessage(conversationId: string, senderId: string, body: string): Promise<void> {
  if (!body.trim()) throw new Error('Message cannot be empty');
  await db.query(
    'insert into messages (conversation_id, sender_id, body) values ($1, $2, $3)',
    [conversationId, senderId, body.trim()]
  );
}

export async function findOrCreateConversation(userId: string, otherUserEmail: string, universityId: string): Promise<{ id: string; error?: undefined } | { id?: undefined; error: string }> {
  const otherRes = await db.query(
    'select id from users where email = $1 and university_id = $2',
    [otherUserEmail, universityId]
  );
  if (otherRes.rowCount === 0) {
    return { error: 'No student found with that email at your university' };
  }
  const otherUserId = otherRes.rows[0].id;
  if (otherUserId === userId) {
    return { error: 'You cannot message yourself' };
  }

  const existing = await db.query(
    'select c.id from conversations c where c.is_group = false ' +
    'and exists (select 1 from conversation_participants where conversation_id = c.id and user_id = $1) ' +
    'and exists (select 1 from conversation_participants where conversation_id = c.id and user_id = $2)',
    [userId, otherUserId]
  );
  if ((existing.rowCount ?? 0) > 0) {
    return { id: existing.rows[0].id };
  }

  const created = await db.query('insert into conversations (is_group) values (false) returning id');
  const conversationId = created.rows[0].id;
  await db.query(
    'insert into conversation_participants (conversation_id, user_id) values ($1, $2), ($1, $3)',
    [conversationId, userId, otherUserId]
  );
  return { id: conversationId };
}