"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: Wire this to your newsletter / email API route.
    setSubmitted(true);
    setEmail("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
    >
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (submitted) setSubmitted(false);
        }}
        placeholder="Enter your email"
        className="flex-1 min-w-0 sm:w-64 lg:w-72 rounded-md border border-border bg-white/[0.04] px-4 py-2.5 text-sm text-bone placeholder:text-muted focus:border-gold/60 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/60"
      />
      <button
        type="submit"
        className="shrink-0 rounded-md bg-gold px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
      >
        {submitted ? "Subscribed" : "Subscribe"}
      </button>
    </form>
  );
}
