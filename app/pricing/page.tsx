import { Shell, SectionHead, FaqList, CtaBand } from "@/components/Marketing";
import { PlanCards } from "@/components/PlanCards";
import { PLANS, FREE_CREDITS } from "@/lib/plans";
import { Check, Minus } from "lucide-react";
export const metadata = { title: "Pricing" };
const rows: [string, (p: (typeof PLANS)[number]) => string | boolean][] = [
  ["Tax calculations per month", (p) => p.credits.toLocaleString()], ["State registrations tracked", (p) => (p.registrations >= 51 ? "Unlimited" : String(p.registrations))],
  ["Exposure monitoring (50 states + DC)", () => true], ["CSV import and export", () => true], ["Filing worksheets", () => true], ["AI tax assistant", (p) => p.ai], ["Priority support", (p) => p.id !== "starter"],
];
export default function Pricing() {
  return (
    <Shell>
      <section className="bg-gradient-to-b from-brand-50/70 to-white pt-20 sm:pt-28">
        <div className="container-x"><SectionHead kicker="Pricing" title="Straightforward plans for every stage." sub={`Create a free account and run ${FREE_CREDITS} calculations before you pay. Paid plans are billed monthly through secure Stripe checkout.`} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3"><PlanCards /></div></div>
      </section>
      <section className="container-x py-24">
        <h2 className="h2 text-center">Compare plans</h2>
        <div className="card mt-10 overflow-x-auto"><table className="w-full min-w-[640px]"><thead><tr className="border-b border-ink-200"><th className="th">Feature</th>{PLANS.map((p) => <th key={p.id} className="th !text-ink-900">{p.name} · ${p.price}</th>)}</tr></thead>
          <tbody className="divide-y divide-ink-100">{rows.map(([l, fn]) => <tr key={l}><td className="td font-medium text-ink-800">{l}</td>{PLANS.map((p) => { const v = fn(p); return <td key={p.id} className="td">{v === true ? <Check className="h-5 w-5 text-teal-500" /> : v === false ? <Minus className="h-5 w-5 text-ink-300" /> : v}</td>; })}</tr>)}</tbody></table></div>
        <p className="mt-6 text-center text-sm text-ink-500">Prices in USD. Plans are activated after Stripe confirms payment to our server.</p>
      </section>
      <section className="bg-ink-50/70 py-24"><div className="container-x"><SectionHead title="Billing questions" /><div className="mt-12"><FaqList faqs={[
        { q: "How do I pay?", a: "Choose a plan, complete Stripe checkout and your plan is activated as soon as Stripe confirms the payment to our server." },
        { q: "What happens if I hit my calculation limit?", a: "Calculations pause until your monthly allowance resets or you upgrade. Your data is never deleted." },
        { q: "Can I change plans?", a: "Yes. Choose a different plan from the Billing page at any time." },
        { q: "Is there a free tier?", a: `Every account includes ${FREE_CREDITS} free calculations so you can evaluate the product.` },
      ]} /></div></div></section>
      <CtaBand />
    </Shell>
  );
}
