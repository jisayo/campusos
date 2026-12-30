import Image from "next/image";
import Link from "next/link";

const AUTH_BG = "/hero-home.webp";

export const inputClass =
  "w-full bg-[#12110D]/90 border border-border/80 rounded-lg px-4 py-3 text-bone placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/40 hover:border-gold/30 transition-all text-sm";

interface AuthShellProps {
  children: React.ReactNode;
  activeTab?: "login" | "register";
}

export function AuthShell({ children, activeTab }: AuthShellProps) {
  return (
    <div className="relative min-h-screen bg-ink text-bone overflow-hidden flex flex-col justify-between selection:bg-gold selection:text-ink">
      {/* Background with cinematic darkening and warm ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src={AUTH_BG}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25 filter brightness-75 scale-105"
        />
        {/* Multilayer gradient: heavy left protection + bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/90 to-black/80" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      </div>

      {/* Top Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-6 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-3 text-xs">
          <span className="hidden sm:inline text-muted">Need assistance?</span>
          <Link
            href="/contact"
            className="text-muted hover:text-bone transition-colors underline underline-offset-4"
          >
            Help &amp; Support
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-6 sm:py-10 flex-1 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Editorial Presentation */}
        <div className="hidden lg:flex lg:col-span-7 flex-col justify-center pr-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs tracking-wider uppercase mb-6 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            The Campus Operating System
          </div>

          <h1 className="font-display text-5xl xl:text-6xl leading-[1.08] text-bone mb-6">
            University life, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-bright to-gold">
              all in one place.
            </span>
          </h1>

          <p className="text-bone/80 text-lg leading-relaxed max-w-xl mb-10">
            Join thousands of students organizing their academics, discovering
            high-impact opportunities, and staying connected with their campus
            community.
          </p>

          {/* Value pillars */}
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <div className="p-4 rounded-xl border border-border/70 bg-surface/50 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
                <AcademicCapIcon />
              </div>
              <h3 className="text-sm font-medium text-bone mb-1">Academics</h3>
              <p className="text-xs text-muted leading-relaxed">
                Course schedules, materials &amp; real-time CGPA calculator.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border/70 bg-surface/50 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
                <SparklesIcon />
              </div>
              <h3 className="text-sm font-medium text-bone mb-1">
                Opportunities
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Vetted internships, global scholarships &amp; hackathons.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border/70 bg-surface/50 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-gold/15 text-gold flex items-center justify-center mb-3">
                <UsersIcon />
              </div>
              <h3 className="text-sm font-medium text-bone mb-1">Community</h3>
              <p className="text-xs text-muted leading-relaxed">
                Faculty feeds, 1:1 messaging &amp; verified peer groups.
              </p>
            </div>
          </div>

          {/* Social Proof Quote */}
          <div className="flex items-center gap-4 pt-6 border-t border-border/60">
            <div className="w-10 h-10 rounded-full bg-surface border border-gold/30 flex items-center justify-center text-gold font-display font-medium text-sm shrink-0">
              OA
            </div>
            <div>
              <p className="text-xs italic text-bone/90">
                &ldquo;CampusOS replaced the endless maze of scattered WhatsApp
                groups and missing links.&rdquo;
              </p>
              <p className="text-[11px] text-muted mt-0.5">
                Verified Student · Obafemi Awolowo University
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Glass Card */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto lg:col-span-5">
          <div className="relative rounded-2xl border border-gold/30 bg-surface/85 backdrop-blur-2xl p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_35px_rgba(217,164,65,0.08)] overflow-hidden">
            {/* Top gold ambient accent line */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

            {/* Optional Tab Switcher */}
            {activeTab && (
              <div className="grid grid-cols-2 p-1 bg-ink/70 rounded-xl border border-border/80 mb-7 text-xs font-medium">
                <Link
                  href="/auth/login"
                  className={`py-2 text-center rounded-lg transition-all ${
                    activeTab === "login"
                      ? "bg-gold text-ink font-semibold shadow-sm"
                      : "text-muted hover:text-bone"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/register"
                  className={`py-2 text-center rounded-lg transition-all ${
                    activeTab === "register"
                      ? "bg-gold text-ink font-semibold shadow-sm"
                      : "text-muted hover:text-bone"
                  }`}
                >
                  Create Account
                </Link>
              </div>
            )}

            {children}
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted border-t border-border/40">
        <p>
          &copy; {new Date().getFullYear()} CampusOS. Designed for higher
          education.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-bone transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-bone transition-colors">
            Terms of Service
          </Link>
          <Link href="/" className="hover:text-bone transition-colors">
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold group-hover:scale-105 group-hover:border-gold transition-all">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path d="M12 3 2 8l10 5 10-5-10-5Z" />
          <path d="M6 10.5V16c0 1.5 2.5 3 6 3s6-1.5 6-3v-5.5" />
        </svg>
      </div>
      <div>
        <span className="font-display text-xl text-bone tracking-tight">
          CampusOS
        </span>
        <span className="hidden sm:inline-block ml-2 text-[10px] uppercase tracking-widest text-gold/80 font-mono">
          v1.0
        </span>
      </div>
    </Link>
  );
}

function AcademicCapIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="M6 10.5V16c0 1.5 2.5 3 6 3s6-1.5 6-3v-5.5" />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
