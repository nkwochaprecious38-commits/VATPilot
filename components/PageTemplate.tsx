import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell, SectionHead, FeatureSplit, FaqList, CtaBand, Steps } from "./Marketing";
import { Icon } from "./Icon";
import type { Page } from "@/lib/content";

export function PageTemplate({ p, others, base }: { p: Page; others: Page[]; base: string }) {
  return (
    <Shell>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rise">
            <span className="eyebrow">{p.kicker}</span>
            <h1 className="h1 mt-6 !text-4xl sm:!text-5xl">{p.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600">{p.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/signup" className="btn-primary btn-lg">Get started <ArrowRight className="h-4 w-4" /></Link><Link href="/login" className="btn-secondary btn-lg">Sign in</Link></div>
          </div>
          <div className="hidden justify-center lg:flex"><div className="floaty grid h-56 w-56 place-items-center rounded-[2.5rem] bg-brand-gradient text-white shadow-lift"><Icon name={p.icon} className="h-24 w-24" /></div></div>
        </div>
      </section>
      <section className="container-x space-y-24 py-24">{p.features.map((f, i) => <FeatureSplit key={f.title} f={f} flip={i % 2 === 1} />)}</section>
      <section className="bg-ink-50/70 py-24"><div className="container-x"><SectionHead kicker="How it works" title="Three steps." /><div className="mt-12"><Steps steps={p.steps} /></div></div></section>
      <section className="container-x py-24"><SectionHead kicker="FAQ" title="Common questions" /><div className="mt-12"><FaqList faqs={p.faqs} /></div></section>
      <section className="container-x pb-4">
        <h3 className="text-center text-sm font-semibold uppercase tracking-wide text-ink-500">Explore more</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.filter((o) => o.slug !== p.slug).slice(0, 3).map((o) => (
            <Link key={o.slug} href={`${base}/${o.slug}`} className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon name={o.icon} className="h-5 w-5" /></span><span><span className="block font-semibold text-ink-900">{o.nav}</span><span className="text-sm text-ink-500">{o.navDesc}</span></span></Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </Shell>
  );
}
