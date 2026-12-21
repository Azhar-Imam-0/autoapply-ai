"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
      const params = new URLSearchParams(window.location.search);
      const tokenHash = params.get("token_hash");
      const type = params.get("type");
      if (!tokenHash || !type) {
        if (active) { setFailed(true); setMessage("This sign-in link is incomplete or has expired. Request a new one."); }
        return;
      }
      const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: type as "email" | "magiclink" });
      if (active) {
        if (error) { setFailed(true); setMessage(error.message); }
        else window.location.replace("/");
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
