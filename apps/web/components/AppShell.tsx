import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

export const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardNavIcon },
  { href: "/discover", label: "Discover", icon: DiscoverNavIcon },
  { href: "/academics", label: "Academics", icon: AcademicsNavIcon },
  { href: "/opportunities", label: "Opportunities", icon: OpportunitiesNavIcon },
  { href: "/community", label: "Community", icon: CommunityNavIcon },
  { href: "/campus", label: "Campus", icon: CampusNavIcon },
  { href: "/messages", label: "Messages", icon: MessagesNavIcon },
  { href: "/projects", label: "Projects", icon: ProjectsNavIcon },
];

// Plain component, not a route-group layout.tsx — this is deliberate.
// A few routes (like /opportunities) need the exact same shell for
// logged-in users but must also work, unwrapped, for logged-out
// visitors on the same URL, which route-group layouts can't express.
// Both app/(app)/layout.tsx and those hybrid pages import this directly.
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen flex overflow-hidden bg-ink text-bone">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 border-r border-border p-5 gap-1 overflow-y-auto shrink-0 bg-ink">
        <Link href="/dashboard" className="font-display text-lg text-bone mb-7 px-2.5">
          CampusOS
        </Link>

        <nav className="space-y-0.5">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 text-sm text-muted hover:text-bone hover:bg-surface rounded-md px-2.5 py-2 transition-colors"
              >
                <span className="w-4 h-4 shrink-0">
                  <Icon />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-border space-y-0.5">
          <Link
            href="/settings"
            className="flex items-center gap-2.5 text-sm text-muted hover:text-bone hover:bg-surface rounded-md px-2.5 py-2 transition-colors"
          >
            <span className="w-4 h-4 shrink-0">
              <SettingsNavIcon />
            </span>
            <span>Settings</span>
          </Link>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="flex items-center justify-between border-b border-border px-6 py-3.5 bg-ink">
          <form action="/discover" method="GET" className="relative flex-1 max-w-xs">
            <input
              name="q"
              className="w-full bg-surface border border-border rounded-md pl-8 pr-3 py-1.5 text-sm text-bone placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors"
              placeholder="Search..."
            />
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
          </form>

          <div className="flex items-center gap-3">
            <Link
              href="/notifications"
              className="text-muted hover:text-bone p-1.5 rounded-md hover:bg-surface transition-colors"
              aria-label="Notifications"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.7 21a2 2 0 0 1-3.4 0" />
              </svg>
            </Link>
            <Link
              href="/profile"
              className="w-8 h-8 rounded-full bg-surface border border-border hover:border-gold/50 flex items-center justify-center text-muted hover:text-bone transition-colors"
              aria-label="Profile"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </Link>
          </div>
        </header>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-ink flex justify-around py-2 z-40">
          {NAV.slice(0, 5).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1 text-[10px] text-muted hover:text-bone px-2 py-1"
              >
                <span className="w-4 h-4">
                  <Icon />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-6 pb-24 md:pb-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ================= NAV ICONS ================= */

function DashboardNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function DiscoverNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function AcademicsNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="M6 10.5V16c0 1.5 2.5 3 6 3s6-1.5 6-3v-5.5" />
    </svg>
  );
}

function OpportunitiesNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="7" width="18" height="13" rx="1.5" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
    </svg>
  );
}

function CommunityNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="9" cy="8" r="3" />
      <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
      <circle cx="17" cy="8" r="2.3" opacity="0.6" />
      <path d="M16 14.2c2.9.5 5 2.6 5 5.8" opacity="0.6" />
    </svg>
  );
}

function CampusNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
    </svg>
  );
}

function MessagesNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
    </svg>
  );
}

function ProjectsNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6h5.4c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Z" />
    </svg>
  );
}

function SettingsNavIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
