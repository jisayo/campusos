import Link from "next/link";
import { AuthShell } from "../components/AuthShell";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;
  const email = params.email || "";

  return (
    <AuthShell>
      <div className="text-center py-4">
        <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto mb-5 shadow-[0_0_20px_rgba(217,164,65,0.2)]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl text-bone mb-3">
          Check your email
        </h1>

        <p className="text-muted text-sm mb-6 leading-relaxed">
          We sent a verification link to{" "}
          <span className="text-bone font-medium">{email || "your email address"}</span>.
          Please click it to activate your CampusOS account.
        </p>

        <div className="p-4 rounded-xl bg-ink/60 border border-border/80 text-xs text-muted leading-relaxed mb-6 text-left">
          <p className="font-medium text-bone mb-1">Local Development Note:</p>
          In development, verification links are output directly to your terminal
          console (where <code className="text-gold font-mono">npm run dev</code> is running).
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/auth/login"
            className="w-full bg-gold hover:bg-gold-bright text-ink py-3 px-4 rounded-xl font-semibold text-sm transition-all"
          >
            Proceed to Sign In
          </Link>
          <Link
            href="/auth/register"
            className="text-xs text-muted hover:text-bone transition-colors"
          >
            Used the wrong email? Register again
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
