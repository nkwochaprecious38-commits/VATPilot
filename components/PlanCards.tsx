import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/plans";

export function PlanCards() {
  return (<>
    {PLANS.map((p) => (
      <div key={p.id} className={`card relative flex flex-col p-8 ${p.popular ? "border-brand-500 ring-4 ring-brand-100" : ""}`}>
        {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-brand-gradient px-3 py-1 text-xs font-bold text-white">Most popular</span>}
        <h3 className="text-xl font-bold text-ink-900">{p.name}</h3><p className="mt-2 min-h-[3rem] text-sm text-ink-600">{p.tagline}</p>
        <p className="mt-5"><span className="text-5xl font-extrabold tracking-tight text-ink-900">${p.price}</span><span className="text-ink-500"> / month</span></p>
        <Link href={`/signup?plan=${p.id}`} className={`mt-6 ${p.popular ? "btn-primary" : "btn-secondary"}`}>Get started</Link>
        <ul className="mt-7 space-y-3 text-sm text-ink-700">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" strokeWidth={3} />{f}</li>)}</ul>
      </div>
    ))}
  </>);
}
