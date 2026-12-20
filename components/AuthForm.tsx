"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Sign in to your VATPilot workspace.", cta: "Sign in" },
  signup: { title: "Create your account", sub: "Start monitoring your sales tax exposure.", cta: "Get started" },
  forgot: { title: "Reset your password", sub: "We'll email you a secure link to set a new one.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", cta: "Update password" },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(params.get("error"));
  const [info, setInfo] = useState<string | null>(null);
  const c = COPY[mode];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null); setInfo(null); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    const password = String(f.get("password") ?? "");
    const supabase = createClient();
    const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(safeNext); router.refresh(); return;
      }
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${origin}/auth/callback?next=/dashboard`, data: { full_name: String(f.get("name") ?? ""), company: String(f.get("company") ?? "") } },
        });
        if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); return; }
        if (data.user && data.user.identities?.length === 0) throw new Error("An account with this email already exists. Try signing in.");
        setInfo("Check your inbox. We sent a confirmation link to finish creating your account."); return;
      }
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo("If an account exists for that email, a reset link is on its way."); return;
      }
      if (mode === "reset") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        router.push("/dashboard"); router.refresh(); return;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="card w-full max-w-md p-8 sm:p-10">
      <h1 className="text-2xl font-bold tracking-tight text-ink-900">{c.title}</h1>
      <p className="mt-1.5 text-sm text-ink-600">{c.sub}</p>
      <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate={false}>
        {mode === "signup" && (<>
          <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" className="input" autoComplete="name" required /></div>
          <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="input" autoComplete="organization" /></div>
        </>)}
        {mode !== "reset" && <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" className="input" autoComplete="email" required /></div>}
        {mode !== "forgot" && (
          <div>
            <div className="flex items-center justify-between"><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label>
              {mode === "login" && <Link href="/forgot-password" className="mb-1.5 text-xs font-semibold text-brand-600 hover:underline">Forgot password?</Link>}</div>
            <input id="password" name="password" type="password" className="input" minLength={mode === "login" ? undefined : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} required />
          </div>
        )}
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        {info && <p role="status" className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-700">{info}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}{c.cta}</button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-600">
        {mode === "login" && <>New to VATPilot? <Link href="/signup" className="font-semibold text-brand-600 hover:underline">Get started</Link></>}
        {mode === "signup" && <>Already have an account? <Link href="/login" className="font-semibold text-brand-600 hover:underline">Sign in</Link></>}
        {(mode === "forgot" || mode === "reset") && <Link href="/login" className="font-semibold text-brand-600 hover:underline">Back to sign in</Link>}
      </p>
    </div>
  );
}
