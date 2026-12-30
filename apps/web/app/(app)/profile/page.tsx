import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getAuthContext } from '../../../lib/authz';
import { getUniversityName } from '../../../lib/dashboard';
import { getMyCourses, getGpaSummary } from '../../../lib/academics';

const CURRENT_TERM = '2026/1';

export default async function ProfilePage() {
  const ctx = await getAuthContext();
  if (!ctx) redirect('/auth/login');

  const [universityName, courses, gpa] = await Promise.all([
    getUniversityName(ctx.universityId),
    getMyCourses(ctx.userId),
    getGpaSummary(ctx.userId, CURRENT_TERM),
  ]);

  const initials = ctx.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="max-w-3xl space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-surface border border-border flex items-center justify-center text-gold font-display text-lg shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl text-bone">
              {ctx.name}
            </h1>
            <p className="text-muted text-xs sm:text-sm mt-0.5">
              {universityName} · {courses.length} courses · CGPA{' '}
              <span className="tabular-nums">
                {gpa.cgpa !== null ? gpa.cgpa.toFixed(2) : '—'}
              </span>
            </p>
          </div>
        </div>

        <Link
          href="/settings"
          className="text-xs border border-border hover:border-gold/40 text-bone px-3.5 py-2 rounded-md transition-colors self-start sm:self-center"
        >
          Account settings
        </Link>
      </div>

      {/* Account Details & Academic Summary */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-border rounded-md bg-surface divide-y divide-border">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <h2 className="font-display text-base text-bone">Academic summary</h2>
            <Link href="/academics" className="text-xs text-muted hover:text-gold">
              Academics
            </Link>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Institution</span>
            <span className="text-bone">{universityName}</span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Current term</span>
            <span className="text-bone tabular-nums">{CURRENT_TERM}</span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Enrolled courses</span>
            <span className="text-bone tabular-nums">{courses.length}</span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Cumulative CGPA</span>
            <span className="text-bone tabular-nums">
              {gpa.cgpa !== null ? `${gpa.cgpa.toFixed(2)} / 5.00` : '—'}
            </span>
          </div>
        </div>

        <div className="border border-border rounded-md bg-surface divide-y divide-border">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <h2 className="font-display text-base text-bone">Account</h2>
            <Link href="/settings" className="text-xs text-muted hover:text-gold">
              Manage
            </Link>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Status</span>
            <span className="text-bone capitalize">{ctx.status}</span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Role</span>
            <span className="text-bone capitalize">
              {ctx.roles[0]?.roleType || 'Student'}
            </span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">User ID</span>
            <span className="text-muted font-mono text-[11px] truncate max-w-[180px]">
              {ctx.userId}
            </span>
          </div>
          <div className="px-5 py-3 flex justify-between text-xs">
            <span className="text-muted">Password</span>
            <span className="text-muted">••••••••</span>
          </div>
        </div>
      </div>
    </div>
  );
}
