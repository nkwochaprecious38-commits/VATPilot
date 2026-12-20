import { STATE_BY_CODE } from "./taxdata";

/** Deterministic tax computation in integer cents. Never delegated to an AI model. */
export type TaxResult = { state: string; stateName: string; baseCents: number; rate: number; taxCents: number; totalCents: number; taxable: boolean; note: string };

export function calculateTax(stateCode: string, amount: number, productTaxable: boolean): TaxResult {
  const s = STATE_BY_CODE[stateCode];
  if (!s) throw new Error("Unknown state");
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Amount must be a positive number");
  const baseCents = Math.round(amount * 100);
  const taxable = productTaxable && s.rate > 0;
  const taxCents = taxable ? Math.round((baseCents * Math.round(s.rate * 1000)) / 100000) : 0;
  const note = s.rate === 0 ? `${s.name} has no state sales tax.` : !productTaxable ? "Marked non-taxable by you; no tax applied." : s.saas === "exempt" ? `${s.name} generally does not tax SaaS, but you marked this item taxable. Confirm before collecting.` : s.saas === "varies" ? `Taxability in ${s.name} depends on how the product is delivered. Confirm before collecting.` : `${s.name} generally taxes SaaS.`;
  return { state: s.code, stateName: s.name, baseCents, rate: s.rate, taxCents, totalCents: baseCents + taxCents, taxable, note };
}

export const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export type SalesRow = { state: string; amount_cents: number; txn_count: number; period: string };
export type ExposureRow = { code: string; name: string; salesCents: number; txns: number; threshold: number; txnThreshold?: number; pct: number; status: "none" | "below" | "approaching" | "exceeded"; saas: string; rate: number; estLiabilityCents: number };

export function computeExposure(rows: SalesRow[], trailingMonths = 12, now = new Date()): ExposureRow[] {
  const cutoff = new Date(now.getFullYear(), now.getMonth() - trailingMonths + 1, 1).toISOString().slice(0, 7);
  const agg = new Map<string, { c: number; t: number }>();
  for (const r of rows) {
    if (r.period < cutoff) continue;
    const a = agg.get(r.state) ?? { c: 0, t: 0 };
    a.c += r.amount_cents; a.t += r.txn_count; agg.set(r.state, a);
  }
  const out: ExposureRow[] = [];
  agg.forEach((a, code) => {
    const s = STATE_BY_CODE[code]; if (!s) return;
    const byAmt = a.c / 100 / s.salesThreshold;
    const byTxn = s.txnThreshold ? a.t / s.txnThreshold : 0;
    const pct = Math.max(byAmt, byTxn);
    const status = s.rate === 0 && s.saas === "no_tax" && code !== "AK" ? "none" : pct >= 1 ? "exceeded" : pct >= 0.8 ? "approaching" : "below";
    out.push({ code, name: s.name, salesCents: a.c, txns: a.t, threshold: s.salesThreshold, txnThreshold: s.txnThreshold, pct, status, saas: s.saas, rate: s.rate,
      estLiabilityCents: s.saas === "taxable" || s.saas === "varies" ? Math.round((a.c * Math.round(s.rate * 1000)) / 100000) : 0 });
  });
  return out.sort((x, y) => y.pct - x.pct);
}
