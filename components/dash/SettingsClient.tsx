"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export function SettingsClient({ userId, email, fullName, company, homeState }: { userId: string; email: string; fullName: string; company: string; homeState: string }) {
  const router = useRouter(); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [pw, setPw] = useState<{ ok: boolean; t: string } | null>(null);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("profiles").upsert({ id: userId, email, full_name: String(f.get("name")), company: String(f.get("company")), home_state: String(f.get("home")) || null });
    setMsg(error ? { ok: false, t: "Could not save your profile." } : { ok: true, t: "Profile saved." }); if (!error) router.refresh();
  }
  async function changePw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const p = String(new FormData(form).get("pw"));
    if (p.length < 8) return setPw({ ok: false, t: "Use at least 8 characters." });
    const { error } = await createClient().auth.updateUser({ password: p }); setPw(error ? { ok: false, t: error.message } : { ok: true, t: "Password updated." }); if (!error) form.reset();
  }
  return (<div className="grid gap-6 lg:grid-cols-2">
    <form onSubmit={save} className="card space-y-4 p-6"><h2 className="font-bold text-ink-900">Profile</h2>
      <div><label className="label">Email</label><input className="input bg-ink-50" value={email} disabled /></div>
      <div><label className="label" htmlFor="s-name">Full name</label><input id="s-name" name="name" className="input" defaultValue={fullName} /></div>
      <div><label className="label" htmlFor="s-co">Company</label><input id="s-co" name="company" className="input" defaultValue={company} /></div>
      <div><label className="label" htmlFor="s-home">Home state (2-letter code)</label><input id="s-home" name="home" className="input" maxLength={2} defaultValue={homeState} /></div>
      <button className="btn-primary">Save profile</button>{msg && <p role="status" className={`text-sm ${msg.ok ? "text-teal-700" : "text-red-700"}`}>{msg.t}</p>}</form>
    <div className="space-y-6"><form onSubmit={changePw} className="card space-y-4 p-6"><h2 className="font-bold text-ink-900">Change password</h2><div><label className="label" htmlFor="s-pw">New password</label><input id="s-pw" name="pw" type="password" minLength={8} autoComplete="new-password" className="input" required /></div><button className="btn-secondary">Update password</button>{pw && <p role="status" className={`text-sm ${pw.ok ? "text-teal-700" : "text-red-700"}`}>{pw.t}</p>}</form>
      <div className="card p-6"><h2 className="font-bold text-ink-900">Session</h2><p className="mt-1 text-sm text-ink-600">Sign out of VATPilot on this device.</p><form action="/auth/signout" method="post"><button className="btn-secondary mt-4">Sign out</button></form></div></div></div>);
}
