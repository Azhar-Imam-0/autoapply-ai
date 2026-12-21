"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(value => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || cooldown > 0) return;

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
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setLoading(false);

    if (signInError) {
      if (/rate limit|over_email_send_rate_limit/i.test(signInError.message)) {
        setCooldown(60);
        setError("Supabase's free built-in email service has reached its sending limit. Please wait before trying again. It may only deliver to email addresses added to your Supabase organization's team.");
      } else if (/email address not authorized/i.test(signInError.message)) {
        setError("The free Supabase email service only sends to authorized team email addresses. Add this address to your Supabase organization's team, or use a custom email provider later.");
      } else {
        setError(signInError.message);
      }
    } else {
      setCooldown(60);
      setMessage("Sign-in link requested. Check your inbox and spam folder. You can request another link after the short cooldown.");
    }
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
          <button type="submit" disabled={loading || cooldown > 0}>
            {loading ? "Sending link…" : cooldown > 0 ? `Wait ${cooldown}s` : "Send sign-in link"}
          </button>
        </form>
        {message && <div className="auth-success" role="status">{message}</div>}
        {error && <div className="auth-error" role="alert">{error}</div>}
        <small>Your resume and application data stay in your private account.</small>
      </section>
    </main>
  );
}
