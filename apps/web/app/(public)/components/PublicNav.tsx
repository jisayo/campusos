import Link from "next/link";

const links = [
  { href: "/universities", label: "Universities" },
  { href: "/features", label: "Features" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicNav() {
  return (
    <header className="sticky top-0 z-50 flex items-center gap-6 px-8 py-5 border-b border-border bg-ink/90 backdrop-blur-md">
      <Link
        href="/"
        className="font-display text-lg text-bone whitespace-nowrap"
      >
        CampusOS
      </Link>

      <div className="flex-1 max-w-md relative hidden md:block">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          placeholder="Search pages and tools"
          className="w-full bg-surface border border-border rounded-full pl-10 pr-16 py-2 text-sm text-bone placeholder:text-muted"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted border border-border rounded px-1.5 py-0.5">
          Ctrl K
        </span>
      </div>

      <nav className="hidden lg:flex items-center gap-2 whitespace-nowrap">
        {links.map(function (l) {
          return (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted hover:text-bone hover:bg-gold/10 transition-colors rounded-full px-4 py-2"
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 ml-auto whitespace-nowrap">
        <Link
          href="/auth/login"
          className="text-sm text-bone border border-border rounded-full px-5 py-2 hover:border-gold/40 transition-colors"
        >
          Log in
        </Link>
        <Link
          href="/auth/register"
          className="text-sm bg-gold text-ink px-5 py-2 rounded-full font-medium hover:bg-gold-bright transition-colors"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
