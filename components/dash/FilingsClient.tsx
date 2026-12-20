"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { STATE_BY_CODE } from "@/lib/taxdata";
import { money, type SalesRow } from "@/lib/calc";
import { Badge, Empty, downloadCsv } from "./ui";

type Reg = { state: string; filing_frequency: string };
type Filing = { id: string; state: string; period: string; due_date: string | null; gross_sales_cents: number; taxable_sales_cents: number; tax_due_cents: number; status: string };

function periodOptions(freq: string): string[] {
  const now = new Date(); const out: string[] = [];
  if (freq === "monthly") for (let i = 1; i <= 12; i++) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); out.push(d.toISOString().slice(0, 7)); }
  else if (freq === "quarterly") for (let i = 0; i < 8; i++) { const q = Math.floor(now.getMonth() / 3) - 1 - i; const y = now.getFullYear() + Math.floor(q / 4); out.push(`${y}-Q${((q % 4) + 4) % 4 + 1}`); }
  else for (let i = 1; i <= 4; i++) out.push(String(now.getFullYear() - i));
  return out;
}
function periodMonths(p: string): string[] {
  if (/^\d{4}-\d{2}$/.test(p)) return [p];
  const q = p.match(/^(\d{4})-Q([1-4])$/); if (q) return [0, 1, 2].map((k) => `${q[1]}-${String((Number(q[2]) - 1) * 3 + k + 1).padStart(2, "0")}`);
  return Array.from({ length: 12 }, (_, k) => `${p}-${String(k + 1).padStart(2, "0")}`);
}
const dueDate = (months: string[]) => { const [y, m] = months[months.length - 1].split("-").map(Number); return new Date(Date.UTC(y, m, 20)).toISOString().slice(0, 10); };

export function FilingsClient({ regs, sales, filings, userId }: { regs: Reg[]; sales: SalesRow[]; filings: Filing[]; userId: string }) {
  const router = useRouter(); const supabase = useMemo(() => createClient(), []);
  const [state, setState] = useState(regs[0]?.state ?? ""); const reg = regs.find((r) => r.state === state);
  const opts = useMemo(() => periodOptions(reg?.filing_frequency ?? "quarterly"), [reg]); const [period, setPeriod] = useState(""); const p = opts.includes(period) ? period : opts[0];
  const [taxable, setTaxable] = useState(true); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const calc = useMemo(() => { if (!state || !p) return null; const ms = periodMonths(p); const s = STATE_BY_CODE[state];
    const gross = sales.filter((r) => r.state === state && ms.includes(r.period)).reduce((a, r) => a + Number(r.amount_cents), 0);
    const tx = taxable ? gross : 0; return { gross, tx, tax: Math.round((tx * Math.round(s.rate * 1000)) / 100000), due: dueDate(ms) }; }, [state, p, sales, taxable]);
  async function save() {
    if (!calc) return; const { error } = await supabase.from("filings").insert({ user_id: userId, state, period: p, due_date: calc.due, gross_sales_cents: calc.gross, taxable_sales_cents: calc.tx, tax_due_cents: calc.tax });
    setMsg(error ? { ok: false, t: "Could not save the worksheet." } : { ok: true, t: "Worksheet saved as a draft." }); if (!error) router.refresh();
  }
  async function markFiled(id: string) { await supabase.from("filings").update({ status: "filed", filed_at: new Date().toISOString() }).eq("id", id); router.refresh(); }
  async function remove(id: string) { if (confirm("Delete this worksheet?")) { await supabase.from("filings").delete().eq("id", id); router.refresh(); } }
  return (
    <div className="space-y-6">
      {regs.length ? <section className="card p-6"><h2 className="font-bold text-ink-900">New worksheet</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3"><div><label className="label" htmlFor="f-state">Registered state</label><select id="f-state" className="input" value={state} onChange={(e) => setState(e.target.value)}>{regs.map((r) => <option key={r.state} value={r.state}>{STATE_BY_CODE[r.state]?.name}</option>)}</select></div>
          <div><label className="label" htmlFor="f-period">Period ({reg?.filing_frequency})</label><select id="f-period" className="input" value={p} onChange={(e) => setPeriod(e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
          <label className="flex items-end gap-2 pb-2.5 text-sm text-ink-700"><input type="checkbox" checked={taxable} onChange={(e) => setTaxable(e.target.checked)} className="h-4 w-4 rounded border-ink-300 text-brand-600" />Sales are taxable in this state</label></div>
        {calc && <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-ink-50 p-5 sm:grid-cols-4">{[["Gross sales", money(calc.gross)], ["Taxable sales", money(calc.tx)], ["Tax due", money(calc.tax)], ["Due date", calc.due]].map(([k, v]) => <div key={k}><dt className="text-xs text-ink-500">{k}</dt><dd className="mt-1 text-lg font-bold text-ink-900">{v}</dd></div>)}</dl>}
        {calc && calc.gross === 0 && <p className="mt-3 text-sm text-amber-700">No sales records found for this state and period. Add them on the Exposure page first.</p>}
        <div className="mt-5 flex items-center gap-4"><button className="btn-primary" onClick={save}>Save worksheet</button>{msg && <p role="status" className={`text-sm ${msg.ok ? "text-teal-700" : "text-red-700"}`}>{msg.t}</p>}</div></section>
        : <Empty title="No registered states yet" body="Worksheets are available for states whose registration status is Registered. Update a registration first." />}
      {filings.length > 0 && <section className="card overflow-x-auto"><div className="flex items-center justify-between p-6 pb-3"><h2 className="font-bold text-ink-900">Worksheets</h2><button className="btn-secondary !py-2" onClick={() => downloadCsv("vatpilot-filings.csv", [["State", "Period", "Due", "Gross USD", "Taxable USD", "Tax due USD", "Status"], ...filings.map((f) => [f.state, f.period, f.due_date ?? "", Number(f.gross_sales_cents) / 100, Number(f.taxable_sales_cents) / 100, Number(f.tax_due_cents) / 100, f.status])])}><Download className="h-4 w-4" />Export</button></div>
        <table className="w-full min-w-[720px]"><thead><tr className="border-y border-ink-100"><th className="th">State</th><th className="th">Period</th><th className="th">Due</th><th className="th">Taxable</th><th className="th">Tax due</th><th className="th">Status</th><th className="th" /></tr></thead><tbody className="divide-y divide-ink-100">
          {filings.map((f) => <tr key={f.id}><td className="td font-medium">{f.state}</td><td className="td">{f.period}</td><td className="td">{f.due_date}</td><td className="td">{money(Number(f.taxable_sales_cents))}</td><td className="td font-medium">{money(Number(f.tax_due_cents))}</td><td className="td"><Badge tone={f.status === "filed" ? "green" : "amber"}>{f.status}</Badge></td>
            <td className="td text-right whitespace-nowrap">{f.status === "draft" && <button className="mr-3 text-xs font-semibold text-brand-600 hover:underline" onClick={() => markFiled(f.id)}>Mark as filed</button>}<button aria-label="Delete" onClick={() => remove(f.id)} className="align-middle text-ink-400 hover:text-red-600"><Trash2 className="inline h-4 w-4" /></button></td></tr>)}</tbody></table></section>}
    </div>
  );
}
