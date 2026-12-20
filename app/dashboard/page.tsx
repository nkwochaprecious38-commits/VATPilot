import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { computeExposure, money, usd } from "@/lib/calc";
import { PageHead, Stat, Empty, Badge } from "@/components/dash/ui";
import { ExposureChart } from "@/components/dash/ExposureChart";

export default async function Overview() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [ent, { data: sales }, { data: regs }, { data: filings }, { data: profile }] = await Promise.all([
    getEntitlements(supabase, user!.id), supabase.from("sales_records").select("state,amount_cents,txn_count,period"),
    supabase.from("registrations").select("state,status"), supabase.from("filings").select("state,period,due_date,status,tax_due_cents").order("due_date"),
    supabase.from("profiles").select("full_name").eq("id", user!.id).maybeSingle(),
  ]);
  const exposure = computeExposure(sales ?? []);
  const registered = new Set((regs ?? []).filter((r) => r.status === "registered").map((r) => r.state));
  const attention = exposure.filter((e) => (e.status === "exceeded" && !registered.has(e.code)) || e.status === "approaching");
  const dueSoon = (filings ?? []).filter((f) => f.status === "draft" && f.due_date);
  const name = profile?.full_name?.split(" ")[0];
  return (
    <>
      <PageHead title={`Welcome${name ? `, ${name}` : ""}`} sub="Here's where your sales tax exposure stands." action={<Link href="/dashboard/exposure" className="btn-primary">Add sales data</Link>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="States exceeding nexus" value={exposure.filter((e) => e.status === "exceeded").length} hint="Trailing 12 months" />
        <Stat label="Approaching threshold" value={exposure.filter((e) => e.status === "approaching").length} hint="≥ 80% of threshold" />
        <Stat label="Active registrations" value={registered.size} hint={`${(regs ?? []).length} tracked`} />
        <Stat label="Calculations used" value={`${ent.creditsUsed}/${ent.creditLimit}`} hint={ent.plan ? `${ent.plan.name} plan, this month` : "Free allowance"} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2"><h2 className="font-bold text-ink-900">Progress toward nexus thresholds</h2><p className="mb-4 text-sm text-ink-500">Top states by % of threshold (bars above 100% have exceeded it)</p>
          {exposure.length ? <ExposureChart data={exposure.slice(0, 12)} /> : <Empty title="No sales data yet" body="Import a CSV or add sales by state to see your exposure." ><Link href="/dashboard/exposure" className="btn-primary">Go to Exposure</Link></Empty>}</section>
        <section className="card p-6"><h2 className="font-bold text-ink-900">Notifications</h2>
          <ul className="mt-4 space-y-3">
            {attention.slice(0, 5).map((e) => <li key={e.code} className="flex gap-3 text-sm"><AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${e.status === "exceeded" ? "text-red-600" : "text-amber-600"}`} /><span><b>{e.name}</b>: {e.status === "exceeded" ? "threshold exceeded, no active registration" : `${Math.round(e.pct * 100)}% of threshold`}</span></li>)}
            {dueSoon.slice(0, 3).map((f, i) => <li key={i} className="flex gap-3 text-sm"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><span><b>{f.state}</b> {f.period} draft filing due {f.due_date} ({money(f.tax_due_cents)})</span></li>)}
            {!attention.length && !dueSoon.length && <li className="text-sm text-ink-500">Nothing needs your attention right now.</li>}
          </ul></section>
      </div>
      <section className="card mt-6 overflow-x-auto"><div className="flex items-center justify-between p-6 pb-3"><h2 className="font-bold text-ink-900">Highest exposure</h2><Link href="/dashboard/exposure" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">View all <ArrowRight className="h-4 w-4" /></Link></div>
        {exposure.length ? <table className="w-full min-w-[560px]"><thead><tr className="border-y border-ink-100"><th className="th">State</th><th className="th">Trailing sales</th><th className="th">Threshold</th><th className="th">Status</th></tr></thead><tbody className="divide-y divide-ink-100">
          {exposure.slice(0, 5).map((e) => <tr key={e.code}><td className="td font-medium">{e.name}</td><td className="td">{money(e.salesCents)}</td><td className="td">{usd(e.threshold)}</td><td className="td"><Badge tone={e.status === "exceeded" ? "red" : e.status === "approaching" ? "amber" : "green"}>{e.status}</Badge></td></tr>)}</tbody></table> : <p className="px-6 pb-6 text-sm text-ink-500">No data yet.</p>}</section>
    </>
  );
}
