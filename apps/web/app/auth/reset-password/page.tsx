"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthShell, inputClass } from "../components/AuthShell";
export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!token) {
      setError("This reset link is missing its token. Request a new one.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      router.push(data.redirectTo || "/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }
  if (!token) {
    return (
      <AuthShell>
        {" "}
        <h1 className="font-display text-3xl text-bone mb-2">
          Invalid link
        </h1>{" "}
        <p className="text-muted text-sm mb-6">
          {" "}
          This password reset link is missing its token. Request a new one.{" "}
        </p>{" "}
        <Link
          href="/auth/forgot-password"
          className="text-gold hover:text-gold-bright text-sm"
        >
          {" "}
          Request a new reset link{" "}
        </Link>{" "}
      </AuthShell>
    );
  }
  return (
    <AuthShell>
      {" "}
      <h1 className="font-display text-3xl text-bone mb-2">
        Set a new password
      </h1>{" "}
      <p className="text-muted text-sm mb-8">
        Choose a new password for your account.
      </p>{" "}
      <form className="space-y-5" onSubmit={handleSubmit}>
        {" "}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-md px-4 py-3">
            {" "}
            {error}{" "}
          </div>
        )}{" "}
        <div>
          {" "}
          <label
            htmlFor="newPassword"
            className="text-sm text-bone/80 block mb-1.5"
          >
            New password
          </label>{" "}
          <input
            id="newPassword"
            className={inputClass}
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />{" "}
        </div>{" "}
        <div>
          {" "}
          <label
            htmlFor="confirmPassword"
            className="text-sm text-bone/80 block mb-1.5"
          >
            Confirm new password
          </label>{" "}
          <input
            id="confirmPassword"
            className={inputClass}
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />{" "}
        </div>{" "}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#b8893a] via-[#e0b560] to-[#b8893a] text-ink py-3.5 rounded-lg font-medium hover:brightness-110 transition-colors disabled:opacity-50"
        >
          {" "}
          {loading ? "Saving..." : "Reset password"}{" "}
        </button>{" "}
      </form>{" "}
    </AuthShell>
  );
}
