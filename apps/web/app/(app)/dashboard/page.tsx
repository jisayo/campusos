import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAuthContext } from '../../../lib/authz';
import { getMyCourses, getGpaSummary } from '../../../lib/academics';
import { getGlobalOpportunities, getUniversityOpportunities } from '../../../lib/opportunities';
import {
  getRecentAnnouncements,
  getPopularCommunities,
  getUpcomingAssignments,
  getUniversityName,
} from '../../../lib/dashboard';

const CURRENT_TERM = '2026/1';

export default async function DashboardPage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect('/auth/login');

  const [
    courses,
    gpa,
    globalOpps,
    uniOpps,
    announcements,
    popularCommunities,
    upcomingAssignments,
    universityName,
  ] = await Promise.all([
    getMyCourses(ctx.userId),
    getGpaSummary(ctx.userId, CURRENT_TERM),
    getGlobalOpportunities(),
    getUniversityOpportunities(ctx.universityId),
    getRecentAnnouncements(ctx.userId),
    getPopularCommunities(ctx.universityId),
    getUpcomingAssignments(ctx.userId),
    getUniversityName(ctx.universityId),
  ]);

  const opportunities = [...uniOpps, ...globalOpps].slice(0, 4);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = ctx.name.split(' ')[0] || ctx.name;

  const totalEnrolledCredits = courses.reduce(
    (acc, c) => acc + (c.creditUnits ?? 3),
    0
  );

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  return (
    <div className="max-w-5xl space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <p className="text-xs text-muted mb-1.5">
            {universityName} · Term {CURRENT_TERM}
          </p>
          <h1 className="font-display text-3xl text-bone tracking-tight">
            {greeting}, {firstName}
          </h1>
          <p className="text-xs text-muted mt-1">{todayFormatted}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/academics"
            className="text-xs border border-border hover:border-gold/40 text-bone px-3.5 py-2 rounded-md transition-colors"
          >
            Academics &amp; GPA
          </Link>
          <Link
            href="/opportunities"
            className="text-xs bg-gold hover:bg-gold-bright text-ink font-medium px-3.5 py-2 rounded-md transition-colors"
          >
            Opportunities
          </Link>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-border rounded-md bg-surface divide-y lg:divide-y-0 lg:divide-x divide-border">
        <div className="p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Courses</p>
          <p className="font-display text-2xl text-bone tabular-nums">{courses.length}</p>
          <p className="text-xs text-muted mt-0.5 tabular-nums">{totalEnrolledCredits} credit units</p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Term GPA</p>
          <p className="font-display text-2xl text-bone tabular-nums">
            {gpa.gpa !== null ? gpa.gpa.toFixed(2) : '—'}
          </p>
          <p className="text-xs text-muted mt-0.5">
            {gpa.gpa !== null ? `Term ${CURRENT_TERM}` : 'No grades yet'}
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Cumulative CGPA</p>
          <p className="font-display text-2xl text-gold tabular-nums">
            {gpa.cgpa !== null ? gpa.cgpa.toFixed(2) : '—'}
          </p>
          <p className="text-xs text-muted mt-0.5 tabular-nums">
            {gpa.cgpa !== null ? `5.00 scale · ${gpa.totalCredits} units` : 'Pending grades'}
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Deadlines</p>
          <p className="font-display text-2xl text-bone tabular-nums">
            {upcomingAssignments.length}
          </p>
          <p className="text-xs text-muted mt-0.5">
            {upcomingAssignments.length === 1 ? '1 active task' : `${upcomingAssignments.length} active tasks`}
          </p>
        </div>
      </div>

      {/* Main workspace */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 columns: Courses, Deadlines, Opportunities */}
        <div className="lg:col-span-2 space-y-8">
          {/* Courses */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg text-bone">My courses</h2>
              <Link href="/academics" className="text-xs text-muted hover:text-gold transition-colors">
                View all
              </Link>
            </div>

            {courses.length === 0 ? (
              <div className="border border-dashed border-border rounded-md p-6 text-center">
                <p className="text-sm text-muted mb-2">No courses registered for {CURRENT_TERM}.</p>
                <Link href="/academics" className="text-xs text-gold hover:underline">
                  Browse academics
                </Link>
              </div>
            ) : (
              <div className="border border-border rounded-md bg-surface divide-y divide-border">
                {courses.map((course) => (
                  <Link
                    key={course.id}
                    href={`/academics/courses/${course.id}`}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-gold shrink-0">
                          {course.code}
                        </span>
                        <span className="text-sm text-bone truncate group-hover:text-gold transition-colors">
                          {course.title}
                        </span>
                      </div>
                      {course.description && (
                        <p className="text-xs text-muted truncate mt-0.5">
                          {course.description}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-muted shrink-0 tabular-nums">
                      {course.creditUnits ?? 3} units
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Deadlines */}
          {upcomingAssignments.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg text-bone">Upcoming deadlines</h2>
                <Link href="/academics" className="text-xs text-muted hover:text-gold transition-colors">
                  Academics
                </Link>
              </div>

              <div className="border border-border rounded-md bg-surface divide-y divide-border">
                {upcomingAssignments.map((assignment) => {
                  const dueDate = new Date(assignment.dueAt);
                  const isSoon = dueDate.getTime() - Date.now() < 3 * 24 * 60 * 60 * 1000;

                  return (
                    <Link
                      key={assignment.id}
                      href={`/academics/courses/${assignment.courseId}`}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors group"
                    >
                      <div className="min-w-0">
                        <p className="text-sm text-bone truncate group-hover:text-gold transition-colors">
                          {assignment.title}
                        </p>
                        <p className="text-xs text-muted mt-0.5">
                          <span className="font-mono text-gold/90">{assignment.courseCode}</span>
                          {' · '}
                          {assignment.courseTitle}
                        </p>
                      </div>
                      <span
                        className={`text-xs shrink-0 tabular-nums ${
                          isSoon ? 'text-rose-400 font-medium' : 'text-muted'
                        }`}
                      >
                        Due {dueDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Opportunities */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg text-bone">Opportunities</h2>
              <Link href="/opportunities" className="text-xs text-muted hover:text-gold transition-colors">
                View all
              </Link>
            </div>

            {opportunities.length === 0 ? (
              <p className="text-sm text-muted border border-dashed border-border rounded-md p-6 text-center">
                No active opportunities right now.
              </p>
            ) : (
              <div className="border border-border rounded-md bg-surface divide-y divide-border">
                {opportunities.map((opp) => (
                  <Link
                    key={opp.id}
                    href={`/opportunities/${opp.id}`}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-bone truncate group-hover:text-gold transition-colors">
                        {opp.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5">
                        {opp.organization}
                        {opp.category ? ` · ${opp.category}` : ''}
                      </p>
                    </div>
                    {opp.deadline && (
                      <span className="text-xs text-muted shrink-0 tabular-nums">
                        {new Date(opp.deadline).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right column: Notices & Communities */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg text-bone">Notices</h2>
              <Link href="/notifications" className="text-xs text-muted hover:text-gold transition-colors">
                Inbox
              </Link>
            </div>

            {announcements.length === 0 ? (
              <p className="text-xs text-muted border border-dashed border-border rounded-md p-5 text-center">
                No recent notices.
              </p>
            ) : (
              <div className="border border-border rounded-md bg-surface divide-y divide-border">
                {announcements.map((a) => (
                  <div key={a.id} className="p-4">
                    <p className="text-sm text-bone leading-snug">{a.title}</p>
                    {a.body && (
                      <p className="text-xs text-muted mt-1 line-clamp-2 leading-relaxed">
                        {a.body}
                      </p>
                    )}
                    <p className="text-[11px] text-muted/70 mt-2 tabular-nums">
                      {new Date(a.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg text-bone">Communities</h2>
              <Link href="/community" className="text-xs text-muted hover:text-gold transition-colors">
                Explore
              </Link>
            </div>

            {popularCommunities.length === 0 ? (
              <p className="text-xs text-muted border border-dashed border-border rounded-md p-5 text-center">
                No active communities yet.
              </p>
            ) : (
              <div className="border border-border rounded-md bg-surface divide-y divide-border">
                {popularCommunities.map((c) => (
                  <Link
                    key={c.orgNodeId}
                    href="/community"
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group"
                  >
                    <span className="text-sm text-bone truncate group-hover:text-gold transition-colors">
                      {c.name}
                    </span>
                    <span className="text-xs text-muted shrink-0 tabular-nums">
                      {c.memberCount}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
