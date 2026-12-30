"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthShell, inputClass } from "../components/AuthShell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <AuthShell>
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto mb-5 shadow-[0_0_20px_rgba(217,164,65,0.2)]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl text-bone mb-3">
            Check your email
          </h2>

          <p className="text-muted text-xs sm:text-sm mb-6 leading-relaxed">
            If an account exists for <span className="text-bone font-medium">{email}</span>,
            we have dispatched password reset instructions.
          </p>

          <div className="p-3.5 rounded-xl bg-ink/60 border border-border/80 text-xs text-muted leading-relaxed mb-6 text-left">
            <p className="font-medium text-bone mb-1">Local Development Note:</p>
            In dev mode, reset links appear in your server console log.
          </div>

          <Link
            href="/auth/login"
            className="w-full inline-block bg-gold hover:bg-gold-bright text-ink py-3 px-4 rounded-xl font-semibold text-sm transition-all"
          >
            Back to Sign In
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl text-bone mb-1.5">
          Forgot <span className="text-gold">password?</span>
        </h2>
        <p className="text-muted text-xs sm:text-sm">
          Enter your registered email and we will send you a secure reset link.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="text-xs font-medium text-bone/90 block mb-1.5 uppercase tracking-wider">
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
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-gold via-gold-bright to-gold text-ink py-3.5 px-4 rounded-xl font-semibold text-sm hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_8px_20px_-4px_rgba(217,164,65,0.4)] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-ink" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <span>Sending reset link...</span>
            </>
          ) : (
            <span>Send Reset Instructions →</span>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-border/70 text-center">
        <Link
          href="/auth/login"
          className="text-xs text-gold font-medium hover:text-gold-bright hover:underline transition-colors"
        >
          ← Return to Sign In
        </Link>
      </div>
    </AuthShell>
  );
}
