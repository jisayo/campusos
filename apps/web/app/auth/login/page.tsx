"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell, inputClass } from "../components/AuthShell";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [resendStatus, setResendStatus] = useState<"idle" | "sending" | "sent">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setUnverifiedEmail(null);
    setResendStatus("idle");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        if (data.code === "unverified") {
          setUnverifiedEmail(data.email || email);
        }
        return;
      }

      router.push(data.redirectTo || "/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!unverifiedEmail) return;
    setResendStatus("sending");
    try {
      await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: unverifiedEmail }),
      });
      setResendStatus("sent");
    } catch {
      setResendStatus("idle");
    }
  }

  return (
    <AuthShell activeTab="login">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl text-bone mb-1.5">
          Welcome <span className="text-gold">back.</span>
        </h2>
        <p className="text-muted text-xs sm:text-sm">
          Sign in to access your courses, opportunities and campus feed.
        </p>
      </div>

      <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm rounded-xl p-3.5 flex items-start gap-3">
            <svg
              className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div className="flex-1">
              <p>{error}</p>
              {unverifiedEmail && (
                <div className="mt-2 pt-2 border-t border-red-500/20">
                  {resendStatus === "sent" ? (
                    <span className="text-green-400 font-medium">
                      ✓ A fresh verification link was sent to your email.
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={resendStatus === "sending"}
                      className="text-gold hover:text-gold-bright underline font-medium disabled:opacity-50"
                    >
                      {resendStatus === "sending"
                        ? "Sending verification link..."
                        : "Click here to resend verification email"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="text-xs font-medium text-bone/90 block mb-1.5 uppercase tracking-wider"
          >
            Email Address
          </label>
          <div className="relative">
            <input
              id="email"
              className={`${inputClass} pl-10`}
              type="email"
              required
              autoComplete="email"
              placeholder="e.g. name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="password"
              className="text-xs font-medium text-bone/90 uppercase tracking-wider"
            >
              Password
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs text-gold hover:text-gold-bright transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              className={`${inputClass} pl-10 pr-12`}
              type={showPw ? "text" : "password"}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-gold transition-colors p-1"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center text-xs pt-1">
          <label className="flex items-center gap-2.5 text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-border bg-ink text-gold accent-gold focus:ring-0 focus:ring-offset-0"
            />
            <span>Keep me signed in for 30 days</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-gold via-gold-bright to-gold text-ink py-3.5 px-4 rounded-xl font-semibold text-sm hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_8px_20px_-4px_rgba(217,164,65,0.4)] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-4 w-4 text-ink"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign in to CampusOS →</span>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-border/70 text-center">
        <p className="text-xs text-muted">
          New to CampusOS?{" "}
          <Link
            href="/auth/register"
            className="text-gold font-medium hover:text-gold-bright hover:underline transition-colors"
          >
            Create your student account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
