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
        body: JSON.stringify({ email }),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }
  if (submitted) {
    return (
      <AuthShell>
        {" "}
        <h1 className="font-display text-3xl text-bone mb-2">
          Check your email
        </h1>{" "}
        <p className="text-muted text-sm">
          {" "}
          If an account exists for <span className="text-bone">{email}</span>,
          we've sent a password reset link. In local dev, look for it in your
          terminal (the "EMAIL (DEV MODE...)" block) instead of a real
          inbox.{" "}
        </p>{" "}
        <Link
          href="/auth/login"
          className="text-gold hover:text-gold-bright text-sm mt-6 inline-block"
        >
          {" "}
          Back to login{" "}
        </Link>{" "}
      </AuthShell>
    );
  }
  return (
    <AuthShell>
      {" "}
      <h1 className="font-display text-3xl text-bone mb-2">
        Forgot your password?
      </h1>{" "}
      <p className="text-muted text-sm mb-8">
        Enter your email and we'll send you a reset link.
      </p>{" "}
      <form className="space-y-5" onSubmit={handleSubmit}>
        {" "}
        <div>
          {" "}
          <label htmlFor="email" className="text-sm text-bone/80 block mb-1.5">
            Email
          </label>{" "}
          <input
            id="email"
            className={inputClass}
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />{" "}
        </div>{" "}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#b8893a] via-[#e0b560] to-[#b8893a] text-ink py-3.5 rounded-lg font-medium hover:brightness-110 transition-colors disabled:opacity-50"
        >
          {" "}
          {loading ? "Sending..." : "Send reset link"}{" "}
        </button>{" "}
      </form>{" "}
      <p className="text-sm text-muted mt-8">
        {" "}
        <Link href="/auth/login" className="text-gold hover:text-gold-bright">
          {" "}
          Back to login{" "}
        </Link>{" "}
      </p>{" "}
    </AuthShell>
  );
}
