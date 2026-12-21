"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const [message, setMessage] = useState("Verifying your sign-in link…");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function verify() {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        if (active) { setFailed(true); setMessage("Supabase is not configured for this deployment."); }
        return;
      }

      // Google OAuth uses the PKCE authorization-code flow. Exchange the code
      // before checking for the resulting Supabase session.
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          if (active) { setFailed(true); setMessage(error.message); }
          return;
        }
        window.location.replace("/");
        return;
      }

      // Standard Supabase email templates return a session in the URL hash.
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) {
        window.location.replace("/");
        return;
      }

      // Custom email templates may return a token_hash in the query string.
      const tokenHash = params.get("token_hash");
      const type = params.get("type") as EmailOtpType | null;
      if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
        if (active) {
          if (error) { setFailed(true); setMessage(error.message); }
          else window.location.replace("/");
        }
        return;
      }

      if (active) {
        setFailed(true);
        setMessage("This sign-in link is incomplete or has expired. Request a new one.");
      }
    }
    void verify();
    return () => { active = false; };
  }, []);

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="auth-brand">✦ AutoApply AI</Link>
        <h1>{failed ? "Sign-in unsuccessful" : "Almost there"}</h1>
        <p>{message}</p>
        {failed && <Link className="auth-link" href="/login">Request a new sign-in link</Link>}
      </section>
    </main>
  );
}
