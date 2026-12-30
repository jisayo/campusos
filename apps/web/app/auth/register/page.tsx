"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthShell, inputClass } from "../components/AuthShell";

interface University {
  id: string;
  name: string;
}

const DEFAULT_UNIVERSITIES: University[] = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Obafemi Awolowo University",
  },
];

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    universityId: "00000000-0000-0000-0000-000000000001",
  });

  const [universities, setUniversities] =
    useState<University[]>(DEFAULT_UNIVERSITIES);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch available universities dynamically
  useEffect(() => {
    let mounted = true;
    fetch("/api/universities")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: University[]) => {
        if (mounted && Array.isArray(data) && data.length > 0) {
          setUniversities(data);
          if (
            !form.universityId ||
            !data.some((u) => u.id === form.universityId)
          ) {
            setForm((prev) => ({ ...prev, universityId: data[0].id }));
          }
        }
      })
      .catch(() => {
        // Fallback to default universities
      });
    return () => {
      mounted = false;
    };
  }, []);

  const passwordLengthMet = form.password.length >= 8;
  const passwordHasNumberOrSpecial = /[0-9!@#$%^&*(),.?":{}|<>]/.test(
    form.password,
  );
  const passwordsMatch =
    form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.universityId) {
      setError("Please select your university.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          universityId: form.universityId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to create account.");
        return;
      }

      router.push(
        data.redirectTo ||
          "/auth/check-email?email=" + encodeURIComponent(form.email),
      );
    } catch {
      setError(
        "Unable to connect to CampusOS. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <AuthShell activeTab="register">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl text-bone mb-1.5">
          Join <span className="text-gold">CampusOS.</span>
        </h2>
        <p className="text-muted text-xs sm:text-sm">
          Set up your student profile in less than two minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-300 flex items-start gap-3"
          >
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
            <span>{error}</span>
          </div>
        )}

        {/* Full Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium text-bone/90 mb-1.5 uppercase tracking-wider"
          >
            Full Name
          </label>
          <div className="relative">
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Alex Adeyemi"
              className={`${inputClass} pl-10`}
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
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </div>
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium text-bone/90 mb-1.5 uppercase tracking-wider"
          >
            Email Address
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="e.g. name@student.university.edu"
              className={`${inputClass} pl-10`}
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

        {/* University Selector */}
        <div>
          <label
            htmlFor="university"
            className="block text-xs font-medium text-bone/90 mb-1.5 uppercase tracking-wider"
          >
            Institution
          </label>
          <div className="relative">
            <select
              id="university"
              name="university"
              required
              value={form.universityId}
              onChange={(e) => updateField("universityId", e.target.value)}
              className={`${inputClass} pl-10 pr-10 appearance-none cursor-pointer bg-no-repeat`}
            >
              {universities.map((uni) => (
                <option
                  key={uni.id}
                  value={uni.id}
                  className="bg-ink text-bone"
                >
                  {uni.name}
                </option>
              ))}
            </select>
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
              </svg>
            </div>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-xs font-medium text-bone/90 mb-1.5 uppercase tracking-wider"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="Create a strong password"
              className={`${inputClass} pl-10 pr-12`}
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
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-gold transition-colors p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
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

          {/* Micro indicator */}
          {form.password && (
            <div className="flex items-center gap-4 mt-2 text-[11px] text-muted">
              <span
                className={`flex items-center gap-1 ${passwordLengthMet ? "text-green-400" : "text-muted"}`}
              >
                {passwordLengthMet ? "✓" : "•"} 8+ chars
              </span>
              <span
                className={`flex items-center gap-1 ${passwordHasNumberOrSpecial ? "text-green-400" : "text-muted"}`}
              >
                {passwordHasNumberOrSpecial ? "✓" : "•"} Number or symbol
              </span>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-xs font-medium text-bone/90 mb-1.5 uppercase tracking-wider"
          >
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              placeholder="Re-enter your password"
              className={`${inputClass} pl-10 pr-12`}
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
                <path d="m9 12 2 2 4-4" />
                <rect width="18" height="18" x="3" y="3" rx="2" />
              </svg>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmPassword((value) => !value)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-gold transition-colors p-1"
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              {showConfirmPassword ? (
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
          {form.confirmPassword && (
            <p
              className={`text-[11px] mt-1.5 ${passwordsMatch ? "text-green-400" : "text-amber-400"}`}
            >
              {passwordsMatch
                ? "✓ Passwords match"
                : "Passwords do not match yet"}
            </p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 pt-1">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-border bg-ink text-gold accent-gold focus:ring-0"
          />
          <label htmlFor="terms" className="text-xs leading-relaxed text-muted">
            I agree to the CampusOS{" "}
            <Link href="/terms" className="text-gold hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-gold hover:underline">
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {/* Create account button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-gold via-gold-bright to-gold text-ink py-3.5 px-4 rounded-xl font-semibold text-sm hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_8px_20px_-4px_rgba(217,164,65,0.4)] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-2"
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
              <span>Creating your account...</span>
            </>
          ) : (
            <span>Create Student Account →</span>
          )}
        </button>
      </form>

      <div className="mt-7 pt-6 border-t border-border/70 text-center">
        <p className="text-xs text-muted">
          Already registered?{" "}
          <Link
            href="/auth/login"
            className="text-gold font-medium hover:text-gold-bright hover:underline transition-colors"
          >
            Sign in to your account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
