import { Check } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";
import { PLANS, checkoutUrl } from "@/lib/plans";
import { PageHead, Badge } from "@/components/dash/ui";
export const metadata = { title: "Billing" };
export default async function Page({ searchParams }: { searchParams: { paid?: string } }) {
  const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); const ent = await getEntitlements(supabase, user!.id);
  const pct = Math.min(100, (ent.creditsUsed / ent.creditLimit) * 100);
  return (<>
    <PageHead title="Billing & usage" sub="Plans are billed monthly through Stripe. Your plan is upgraded after Stripe confirms payment to our server." />
    {searchParams.paid && !ent.plan && <p className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Thanks! We're waiting for Stripe to confirm your payment. This usually takes a few seconds; refresh this page shortly. Your plan is never upgraded from the redirect alone.</p>}
    <section className="card p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-ink-500">Current plan</p><p className="text-2xl font-bold text-ink-900">{ent.plan ? ent.plan.name : "Free"} {ent.plan && <Badge tone="green">{ent.status}</Badge>}</p>{ent.periodEnd && <p className="mt-1 text-sm text-ink-500">Renews / current period ends {ent.periodEnd.slice(0, 10)}</p>}</div>
      <div className="min-w-[240px] flex-1 sm:max-w-sm"><div className="flex justify-between text-sm"><span className="text-ink-600">Calculations {ent.plan ? "this month" : "(free allowance)"}</span><span className="font-semibold">{ent.creditsUsed} / {ent.creditLimit}</span></div><div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-brand-gradient" style={{ width: `${pct}%` }} /></div>
        {ent.ai && <p className="mt-2 text-xs text-ink-500">AI questions: {ent.aiUsed} / {ent.aiLimit} this month</p>}</div></div></section>
    <div className="mt-6 grid gap-6 lg:grid-cols-3">{PLANS.map((p) => { const cur = ent.plan?.id === p.id; return (
      <div key={p.id} className={`card flex flex-col p-6 ${cur ? "border-brand-500 ring-4 ring-brand-100" : ""}`}><div className="flex items-center justify-between"><h2 className="text-lg font-bold text-ink-900">{p.name}</h2>{cur && <Badge tone="blue">Current</Badge>}</div>
        <p className="mt-3"><span className="text-4xl font-extrabold text-ink-900">${p.price}</span><span className="text-ink-500"> / month</span></p>
        <ul className="my-5 flex-1 space-y-2.5 text-sm text-ink-700">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" strokeWidth={3} />{f}</li>)}</ul>
        {cur ? <button className="btn-secondary" disabled>Your current plan</button> : <a href={checkoutUrl(p, user!.id, user!.email ?? undefined)} className={p.popular ? "btn-primary" : "btn-secondary"}>{ent.plan ? `Switch to ${p.name}` : `Upgrade to ${p.name}`}</a>}</div>); })}</div>
    <p className="mt-6 text-sm text-ink-500">Need to cancel or update your card? Use the receipt email from Stripe, or contact us from the Contact page.</p></>);
}
