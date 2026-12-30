import { db } from './db';

export interface Announcement {
  id: string;
  title: string;
  body: string | null;
  createdAt: string;
}

/** Real announcement-type notifications for this user — not mocked. */
export async function getRecentAnnouncements(userId: string, limit = 3): Promise<Announcement[]> {
  try {
    const res = await db.query(
      `select id, title, body, created_at from notifications
       where user_id = $1 and type = 'announcement'
       order by created_at desc limit $2`,
      [userId, limit]
    );
    return res.rows.map((r) => ({ id: r.id, title: r.title, body: r.body, createdAt: r.created_at }));
  } catch {
    return [];
  }
}

export interface PopularCommunity {
  orgNodeId: string;
  name: string;
  memberCount: number;
}

/** Org nodes with the most active memberships platform-wide. Scoped to the user's university. */
export async function getPopularCommunities(universityId: string, limit = 4): Promise<PopularCommunity[]> {
  try {
    const res = await db.query(
      `select n.id as org_node_id, n.name, count(*) as member_count
       from user_org_memberships m
       join org_nodes n on n.id = m.org_node_id
       where n.university_id = $1 and m.status = 'active'
       group by n.id, n.name
       order by member_count desc
       limit $2`,
      [universityId, limit]
    );
    return res.rows.map((r) => ({
      orgNodeId: r.org_node_id,
      name: r.name,
      memberCount: parseInt(r.member_count, 10),
    }));
  } catch {
    return [];
  }
}

export interface UpcomingAssignment {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  dueAt: string;
}

/** Active assignments due for courses the user is currently enrolled in. */
export async function getUpcomingAssignments(userId: string, limit = 3): Promise<UpcomingAssignment[]> {
  try {
    const res = await db.query(
      `select a.id, a.title, a.due_at, c.id as course_id, c.code as course_code, c.title as course_title
       from assignments a
       join courses c on c.id = a.course_id
       join enrollments e on e.course_id = c.id
       where e.user_id = $1 and e.status in ('registered', 'active')
       order by a.due_at asc
       limit $2`,
      [userId, limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      courseId: r.course_id,
      courseCode: r.course_code,
      courseTitle: r.course_title,
      title: r.title,
      dueAt: r.due_at,
    }));
  } catch {
    return [];
  }
}

/** Get the readable name of the user's institution. */
export async function getUniversityName(universityId: string): Promise<string> {
  try {
    const res = await db.query(`select name from universities where id = $1`, [universityId]);
    return res.rows[0]?.name ?? 'Campus';
  } catch {
    return 'Campus';
  }
}
