"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured. Add the project URL and publishable key to your deployment environment variables.");
      return;
    }
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/auth/callback` },
    });
    setLoading(false);
    if (signInError) setError(signInError.message);
    else setMessage("Check your inbox for your secure sign-in link.");
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ AutoApply AI</Link>
        <span className="eyebrow">YOUR CAREER WORKSPACE</span>
        <h1>Sign in to continue</h1>
        <p>We’ll email you a one-time secure link. No password required.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
          <button type="submit" disabled={loading}>{loading ? "Sending link…" : "Send sign-in link"}</button>
        </form>
        {message && <div className="auth-success" role="status">{message}</div>}
        {error && <div className="auth-error" role="alert">{error}</div>}
        <small>Your resume and application data stay in your private account.</small>
      </section>
    </main>
  );
}
