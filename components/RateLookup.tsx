"use client";
import { useMemo, useState } from "react";
import { STATES, STATE_BY_CODE, TAXABILITY_LABEL } from "@/lib/taxdata";
import { calculateTax, money, usd } from "@/lib/calc";

export function RateLookup() {
  const [state, setState] = useState("TX");
  const [amount, setAmount] = useState("1000");
  const [taxable, setTaxable] = useState(true);
  const s = STATE_BY_CODE[state];
  const r = useMemo(() => { try { return calculateTax(state, Number(amount) || 0, taxable); } catch { return null; } }, [state, amount, taxable]);
  return (
    <div className="card relative p-6 sm:p-7">
      <p className="text-sm font-semibold text-ink-900">State sales tax lookup</p>
      <p className="mt-0.5 text-xs text-ink-500">Free, no account needed. State base rates only.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="lk-state">Customer state</label>
          <select id="lk-state" className="input" value={state} onChange={(e) => setState(e.target.value)}>{STATES.map((x) => <option key={x.code} value={x.code}>{x.name}</option>)}</select></div>
        <div><label className="label" htmlFor="lk-amt">Sale amount (USD)</label>
          <input id="lk-amt" className="input" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} /></div>
      </div>
      <label className="mt-4 flex items-center gap-2 text-sm text-ink-700"><input type="checkbox" className="h-4 w-4 rounded border-ink-300 text-brand-600" checked={taxable} onChange={(e) => setTaxable(e.target.checked)} />Treat this sale as taxable</label>
      {r && (
        <dl className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-ink-50 p-4 text-center">
          <div><dt className="text-xs text-ink-500">Rate</dt><dd className="mt-1 text-lg font-bold text-ink-900">{r.rate}%</dd></div>
          <div><dt className="text-xs text-ink-500">Tax</dt><dd className="mt-1 text-lg font-bold text-brand-700">{money(r.taxCents)}</dd></div>
          <div><dt className="text-xs text-ink-500">Total</dt><dd className="mt-1 text-lg font-bold text-ink-900">{money(r.totalCents)}</dd></div>
        </dl>
      )}
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-brand-50 px-2.5 py-1 font-medium text-brand-700">SaaS: {TAXABILITY_LABEL[s.saas]}</span>
        <span className="rounded-full bg-teal-50 px-2.5 py-1 font-medium text-teal-700">Nexus: {usd(s.salesThreshold)}{s.txnThreshold ? ` or ${s.txnThreshold} txns` : ""}</span>
      </div>
    </div>
  );
}
