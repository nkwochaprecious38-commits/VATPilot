"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";
import { Download, Loader2, Trash2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { STATES, STATE_BY_CODE, TAXABILITY_LABEL } from "@/lib/taxdata";
import { computeExposure, money, usd, type SalesRow } from "@/lib/calc";
import { Badge, Empty, downloadCsv } from "./ui";

type Rec = SalesRow & { id: string };
const NAME_TO_CODE = Object.fromEntries(STATES.flatMap((s) => [[s.name.toLowerCase(), s.code], [s.code.toLowerCase(), s.code]]));

export function ExposureClient({ records, registered, userId }: { records: Rec[]; registered: string[]; userId: string }) {
  const router = useRouter(); const supabase = useMemo(() => createClient(), []);
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const exposure = useMemo(() => computeExposure(records), [records]);

  async function insertRows(rows: Omit<Rec, "id">[], source: string) {
    for (let i = 0; i < rows.length; i += 500) {
      const { error } = await supabase.from("sales_records").insert(rows.slice(i, i + 500).map((r) => ({ ...r, user_id: userId, source })));
      if (error) throw new Error("Could not save records. Make sure supabase/schema.sql has been run.");
    }
  }
  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
    if (file.size > 5_000_000) return setMsg({ ok: false, text: "File is too large (max 5 MB)." });
    setBusy(true); setMsg(null);
    Papa.parse<Record<string, string>>(file, { header: true, skipEmptyLines: true, transformHeader: (h) => h.trim().toLowerCase(),
      complete: async (res) => {
        const good: Omit<Rec, "id">[] = []; let bad = 0;
        for (const r of res.data) {
          const state = NAME_TO_CODE[(r.state ?? "").trim().toLowerCase()]; const period = (r.period ?? r.month ?? "").trim().slice(0, 7);
          const amount = Number(String(r.amount ?? r.revenue ?? "").replace(/[$,]/g, "")); const txn = Number(r.transactions ?? r.txn_count ?? 1) || 0;
          if (!state || !/^\d{4}-\d{2}$/.test(period) || !Number.isFinite(amount) || amount < 0) { bad++; continue; }
          good.push({ state, period, amount_cents: Math.round(amount * 100), txn_count: Math.max(0, Math.round(txn)) });
        }
        try { if (good.length) await insertRows(good, "csv"); setMsg({ ok: good.length > 0, text: `Imported ${good.length} row(s)${bad ? `; skipped ${bad} invalid row(s). Expected columns: state, period (YYYY-MM), amount, transactions.` : "."}` }); router.refresh(); }
        catch (err) { setMsg({ ok: false, text: (err as Error).message }); } finally { setBusy(false); }
      }, error: () => { setMsg({ ok: false, text: "Could not read that file." }); setBusy(false); } });
  }
  async function addManual(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); setBusy(true); setMsg(null);
    try { await insertRows([{ state: String(f.get("state")), period: String(f.get("period")), amount_cents: Math.round(Number(f.get("amount")) * 100), txn_count: Number(f.get("txns")) || 0 }], "manual"); form.reset(); setMsg({ ok: true, text: "Row added." }); router.refresh(); }
    catch (err) { setMsg({ ok: false, text: (err as Error).message }); } finally { setBusy(false); }
  }
  async function del(id?: string) {
    if (!id && !confirm("Delete ALL of your sales records? This cannot be undone.")) return;
    setBusy(true); const q = supabase.from("sales_records").delete(); const { error } = id ? await q.eq("id", id) : await q.eq("user_id", userId);
    setBusy(false); if (error) setMsg({ ok: false, text: "Could not delete." }); else router.refresh();
  }
  async function startReg(state: string) {
    setBusy(true); const r = await fetch("/api/registrations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state, status: "planned" }) });
    const j = await r.json(); setBusy(false); setMsg({ ok: r.ok, text: r.ok ? `${STATE_BY_CODE[state].name} added to Registrations.` : j.error }); if (r.ok) router.refresh();
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6"><h2 className="font-bold text-ink-900">Import CSV</h2><p className="mt-1 text-sm text-ink-600">Columns: <code className="rounded bg-ink-100 px-1">state</code> (code or name), <code className="rounded bg-ink-100 px-1">period</code> (YYYY-MM), <code className="rounded bg-ink-100 px-1">amount</code>, optional <code className="rounded bg-ink-100 px-1">transactions</code>.</p>
          <div className="mt-4 flex flex-wrap gap-3"><label className="btn-primary cursor-pointer">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}Choose CSV<input type="file" accept=".csv,text/csv" className="hidden" onChange={onFile} disabled={busy} /></label>
            <button className="btn-secondary" onClick={() => downloadCsv("vatpilot-sample.csv", [["state", "period", "amount", "transactions"], ["TX", "2026-10", "42000", "120"], ["NY", "2026-10", "18500", "64"]])}><Download className="h-4 w-4" />Sample file</button></div></section>
        <form onSubmit={addManual} className="card p-6"><h2 className="font-bold text-ink-900">Add a row</h2>
          <div className="mt-4 grid grid-cols-2 gap-3"><div className="col-span-2"><label className="label" htmlFor="m-state">State</label><select id="m-state" name="state" className="input" required>{STATES.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}</select></div>
            <div><label className="label" htmlFor="m-period">Month</label><input id="m-period" name="period" type="month" className="input" required /></div>
            <div><label className="label" htmlFor="m-amt">Amount (USD)</label><input id="m-amt" name="amount" type="number" min="0" step="0.01" className="input" required /></div>
            <div><label className="label" htmlFor="m-txn">Transactions</label><input id="m-txn" name="txns" type="number" min="0" className="input" defaultValue={1} /></div>
            <div className="flex items-end"><button className="btn-primary w-full" disabled={busy}>Add</button></div></div></form>
      </div>
      {msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
      <section className="card overflow-x-auto"><div className="flex flex-wrap items-center justify-between gap-3 p-6 pb-3"><div><h2 className="font-bold text-ink-900">Nexus exposure (trailing 12 months)</h2><p className="text-sm text-ink-500">Estimates use state base rates. Verify before acting.</p></div>
        {exposure.length > 0 && <button className="btn-secondary !py-2" onClick={() => downloadCsv("vatpilot-exposure.csv", [["State", "Sales USD", "Transactions", "Threshold USD", "Progress %", "Status", "SaaS taxability", "Est. liability USD"], ...exposure.map((e) => [e.name, e.salesCents / 100, e.txns, e.threshold, Math.round(e.pct * 100), e.status, TAXABILITY_LABEL[e.saas as keyof typeof TAXABILITY_LABEL], e.estLiabilityCents / 100])])}><Download className="h-4 w-4" />Export</button>}</div>
        {exposure.length ? <table className="w-full min-w-[820px]"><thead><tr className="border-y border-ink-100"><th className="th">State</th><th className="th">Sales</th><th className="th">Txns</th><th className="th">Threshold</th><th className="th">Progress</th><th className="th">SaaS</th><th className="th">Est. tax</th><th className="th" /></tr></thead>
          <tbody className="divide-y divide-ink-100">{exposure.map((e) => (<tr key={e.code}><td className="td font-medium">{e.name}</td><td className="td">{money(e.salesCents)}</td><td className="td">{e.txns}</td><td className="td">{usd(e.threshold)}{e.txnThreshold ? ` / ${e.txnThreshold} txns` : ""}</td>
            <td className="td"><div className="flex items-center gap-2"><div className="h-2 w-20 overflow-hidden rounded-full bg-ink-100"><div className={`h-full ${e.status === "exceeded" ? "bg-red-500" : e.status === "approaching" ? "bg-amber-500" : "bg-brand-500"}`} style={{ width: `${Math.min(100, e.pct * 100)}%` }} /></div><Badge tone={e.status === "exceeded" ? "red" : e.status === "approaching" ? "amber" : "green"}>{Math.round(e.pct * 100)}%</Badge></div></td>
            <td className="td text-xs text-ink-600">{TAXABILITY_LABEL[e.saas as keyof typeof TAXABILITY_LABEL]}</td><td className="td">{e.estLiabilityCents ? money(e.estLiabilityCents) : "-"}</td>
            <td className="td text-right">{e.status === "exceeded" && !registered.includes(e.code) && <button className="text-xs font-semibold text-brand-600 hover:underline" onClick={() => startReg(e.code)} disabled={busy}>Start registration</button>}{registered.includes(e.code) && <Badge tone="green">registered</Badge>}</td></tr>))}</tbody></table>
          : <div className="p-6"><Empty title="No sales records yet" body="Import a CSV or add a row above to see how close you are to each state's threshold." /></div>}</section>
      <section className="card overflow-x-auto"><div className="flex items-center justify-between p-6 pb-3"><h2 className="font-bold text-ink-900">Your records ({records.length})</h2>{records.length > 0 && <button className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline" onClick={() => del()}><Trash2 className="h-4 w-4" />Delete all</button>}</div>
        {records.length > 0 && <table className="w-full min-w-[520px]"><thead><tr className="border-y border-ink-100"><th className="th">State</th><th className="th">Month</th><th className="th">Amount</th><th className="th">Txns</th><th className="th" /></tr></thead><tbody className="divide-y divide-ink-100">
          {records.slice(0, 100).map((r) => <tr key={r.id}><td className="td">{r.state}</td><td className="td">{r.period}</td><td className="td">{money(r.amount_cents)}</td><td className="td">{r.txn_count}</td><td className="td text-right"><button aria-label="Delete row" onClick={() => del(r.id)} className="text-ink-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table>}
        {records.length > 100 && <p className="px-6 pb-4 text-xs text-ink-500">Showing the first 100 rows.</p>}</section>
    </div>
  );
}
