"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
export function ContactForm() {
  const [busy, setBusy] = useState(false); const [done, setDone] = useState(false); const [err, setErr] = useState<string | null>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(null);
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("contact_messages").insert({ name: String(f.get("name")), email: String(f.get("email")), company: String(f.get("company") || ""), message: String(f.get("message")) });
    setBusy(false);
    if (error) setErr("We couldn't send your message. Please try again in a moment."); else setDone(true);
  }
  if (done) return <div className="card p-8 text-center"><p className="text-xl font-bold text-ink-900">Thanks, we've got your message.</p><p className="mt-2 text-ink-600">We'll reply by email as soon as we can.</p></div>;
  return (
    <form onSubmit={submit} className="card space-y-4 p-8">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="c-name">Name</label><input id="c-name" name="name" className="input" required /></div><div><label className="label" htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" className="input" required /></div></div>
      <div><label className="label" htmlFor="c-co">Company</label><input id="c-co" name="company" className="input" /></div>
      <div><label className="label" htmlFor="c-msg">How can we help?</label><textarea id="c-msg" name="message" rows={5} minLength={5} maxLength={5000} className="input" required /></div>
      {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
      <button className="btn-primary" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}Send message</button>
    </form>
  );
}
