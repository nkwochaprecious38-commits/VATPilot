"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Loader2 } from "lucide-react";
import { STATES, DISCLAIMER } from "@/lib/taxdata";
import { money, type TaxResult } from "@/lib/calc";
import { Empty, downloadCsv } from "./ui";

type H = { id: string; state: string; description: string | null; base_cents: number; rate: number; tax_cents: number; created_at: string };
export function CalculatorClient({ history, remaining }: { history: H[]; remaining: number }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [res, setRes] = useState<TaxResult | null>(null); const [err, setErr] = useState<string | null>(null); const [left, setLeft] = useState(remaining);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); setBusy(true); setErr(null);
    const r = await fetch("/api/calculate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: f.get("state"), amount: Number(f.get("amount")), taxable: f.get("taxable") === "on", description: f.get("description") || undefined }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) { setErr(j.error ?? "Calculation failed."); return; }
    setRes(j.result); setLeft(j.remaining); router.refresh();
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form onSubmit={submit} className="card space-y-4 p-6 lg:self-start">
        <div><label className="label" htmlFor="k-state">Customer state</label><select id="k-state" name="state" className="input" defaultValue="TX">{STATES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}</select></div>
        <div><label className="label" htmlFor="k-amt">Sale amount (USD)</label><input id="k-amt" name="amount" type="number" min="0" step="0.01" className="input" required /></div>
        <div><label className="label" htmlFor="k-desc">Description (optional)</label><input id="k-desc" name="description" maxLength={200} className="input" placeholder="Invoice #1042" /></div>
        <label className="flex items-center gap-2 text-sm text-ink-700"><input name="taxable" type="checkbox" defaultChecked className="h-4 w-4 rounded border-ink-300 text-brand-600" />This sale is taxable</label>
        {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
        <button className="btn-primary w-full" disabled={busy || left <= 0}>{busy && <Loader2 className="h-4 w-4 animate-spin" />}Calculate and save</button>
        <p className="text-xs text-ink-500">{left} calculation(s) remaining. {DISCLAIMER}</p>
      </form>
      <div className="space-y-6">
        {res && <section className="card p-6"><h2 className="font-bold text-ink-900">{res.stateName}</h2><dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">{[["Subtotal", money(res.baseCents)], ["Rate", `${res.rate}%`], ["Tax", money(res.taxCents)], ["Total", money(res.totalCents)]].map(([k, v]) => <div key={k}><dt className="text-xs text-ink-500">{k}</dt><dd className="mt-1 text-lg font-bold text-ink-900">{v}</dd></div>)}</dl><p className="mt-4 rounded-lg bg-ink-50 p-3 text-sm text-ink-600">{res.note}</p></section>}
        <section className="card overflow-x-auto"><div className="flex items-center justify-between p-6 pb-3"><h2 className="font-bold text-ink-900">History</h2>{history.length > 0 && <button className="btn-secondary !py-2" onClick={() => downloadCsv("vatpilot-calculations.csv", [["Date", "State", "Description", "Subtotal USD", "Rate %", "Tax USD"], ...history.map((h) => [h.created_at.slice(0, 10), h.state, h.description ?? "", h.base_cents / 100, h.rate, h.tax_cents / 100])])}><Download className="h-4 w-4" />Export</button>}</div>
          {history.length ? <table className="w-full min-w-[480px]"><thead><tr className="border-y border-ink-100"><th className="th">Date</th><th className="th">State</th><th className="th">Subtotal</th><th className="th">Rate</th><th className="th">Tax</th></tr></thead><tbody className="divide-y divide-ink-100">{history.map((h) => <tr key={h.id}><td className="td">{h.created_at.slice(0, 10)}</td><td className="td">{h.state}</td><td className="td">{money(Number(h.base_cents))}</td><td className="td">{h.rate}%</td><td className="td font-medium">{money(Number(h.tax_cents))}</td></tr>)}</tbody></table> : <div className="p-6"><Empty title="No calculations yet" body="Your saved calculations appear here." /></div>}</section>
      </div>
    </div>
  );
}
