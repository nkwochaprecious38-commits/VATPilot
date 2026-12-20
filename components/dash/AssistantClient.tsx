"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Sparkles } from "lucide-react";
export function AssistantClient({ enabled, left }: { enabled: boolean; left: number }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [a, setA] = useState<{ answer: string; disclaimer: string } | null>(null); const [err, setErr] = useState<string | null>(null);
  if (!enabled) return <div className="card p-8 text-center"><Sparkles className="mx-auto h-8 w-8 text-brand-500" /><p className="mt-3 font-semibold text-ink-900">The AI assistant is included with Growth and Scale.</p><Link href="/dashboard/billing" className="btn-primary mt-5">View plans</Link></div>;
  async function ask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const q = String(new FormData(e.currentTarget).get("q")); setBusy(true); setErr(null); setA(null);
    const r = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) }); const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) setErr(j.error ?? "Something went wrong."); else { setA(j); router.refresh(); }
  }
  return (<div className="space-y-6"><form onSubmit={ask} className="card space-y-4 p-6"><label className="label" htmlFor="q">Your question</label><textarea id="q" name="q" rows={3} minLength={5} maxLength={1000} required className="input" placeholder="Is SaaS taxable in Washington, and what should I do first?" />
    <div className="flex items-center justify-between"><button className="btn-primary" disabled={busy || left <= 0}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}Ask</button><span className="text-xs text-ink-500">{left} question(s) left this month</span></div></form>
    {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
    {a && <div className="card p-6"><div className="whitespace-pre-wrap leading-relaxed text-ink-800">{a.answer}</div><p className="mt-4 border-t border-ink-100 pt-4 text-xs text-ink-500">{a.disclaimer}</p></div>}</div>);
}
