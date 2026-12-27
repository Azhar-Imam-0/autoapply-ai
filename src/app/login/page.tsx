"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase";

function safeReturnPath(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [nextPath, setNextPath] = useState("/");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setNextPath(safeReturnPath(params.get("next")));
    const authError = params.get("error");
    if (authError) {
      const friendly: Record<string, string> = {
        auth_not_configured: "Sign-in is temporarily unavailable because authentication is not configured for this deployment.",
        invalid_callback: "This sign-in link is incomplete or invalid. Please request a fresh link.",
      };
      setError(friendly[authError] || authError);
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(value => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  function callbackUrl() {
    return `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
  }

  async function handleGoogleSignIn() {
    if (googleLoading || loading) return;
    setMessage("");
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Authentication is not configured for this deployment. Please contact support.");
      return;
    }

    setGoogleLoading(true);
    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callbackUrl() },
    });
    if (signInError) {
      setGoogleLoading(false);
      setError(signInError.message);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || cooldown > 0) return;

    setMessage("");
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Authentication is not configured for this deployment. Please contact support.");
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: callbackUrl() },
    });
    setLoading(false);

    if (signInError) {
      if (/rate limit|over_email_send_rate_limit/i.test(signInError.message)) {
        setCooldown(60);
        setError("The email sign-in service has reached its sending limit. Wait a minute before trying again.");
      } else if (/email address not authorized/i.test(signInError.message)) {
        setError("The current email service is restricted. Use Google sign-in, or contact support to enable email delivery.");
      } else {
        setError(signInError.message);
      }
    } else {
      setCooldown(60);
      setMessage("Your secure sign-in link has been requested. Check your inbox and spam folder. The link will return you to the page you were trying to open.");
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/exam-prep" className="auth-brand">✦ ExamPath</Link>
        <span className="eyebrow">YOUR STUDY WORKSPACE</span>
        <h1>Welcome back</h1>
        <p>Sign in to continue your exam preparation. No password needed.</p>
        <button type="button" onClick={handleGoogleSignIn} disabled={googleLoading || loading}>
          {googleLoading ? "Connecting to Google…" : "Continue with Google"}
        </button>
        <div className="auth-divider" aria-hidden="true"><span>or use email</span></div>
        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
          <button type="submit" disabled={loading || googleLoading || cooldown > 0}>
            {loading ? "Sending link…" : cooldown > 0 ? `Wait ${cooldown}s` : "Email me a sign-in link"}
          </button>
        </form>
        {message && <div className="auth-success" role="status">{message}</div>}
        {error && <div className="auth-error" role="alert">{error}</div>}
        <small>Your study progress is available after you sign in.</small>
      </section>
    </main>
  );
}
