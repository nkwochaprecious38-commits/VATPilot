import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Shell, SectionHead, FeatureSplit, FaqList, CtaBand, Steps } from "@/components/Marketing";
import { RateLookup } from "@/components/RateLookup";
import { Icon } from "@/components/Icon";
import { PRODUCTS, SOLUTIONS, HOME_FAQ, RESOURCES } from "@/lib/content";
import { PlanCards } from "@/components/PlanCards";

export default function Home() {
  return (
    <Shell>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-[22rem] w-[22rem] rounded-full bg-teal-100/60 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rise">
            <span className="eyebrow">US sales tax for software companies</span>
            <h1 className="h1 mt-6">Sales tax, <span className="gradient-text">on autopilot</span> for modern software teams.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 sm:text-xl">Monitor economic nexus in every state, calculate tax in exact cents, track registrations and prepare filing worksheets, all from one workspace.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="btn-primary btn-lg">Get started <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/login" className="btn-secondary btn-lg">Sign in</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600">
              {["All 50 states + DC", "Exact integer-cent math", "Row-level data security"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-500" strokeWidth={3} />{t}</li>)}
            </ul>
          </div>
          <div className="rise floaty" style={{ animationDelay: ".15s" }}><RateLookup /></div>
        </div>
      </section>

      {/* 2. Value strip */}
      <section className="border-y border-ink-100 bg-ink-50/60">
        <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {[["51", "jurisdictions covered", "50 states plus DC"], ["2", "nexus tests", "Revenue and transaction count"], ["4", "stages", "Monitor, register, calculate, file"], ["0", "AI arithmetic", "Tax math is always deterministic"]].map(([n, l, d]) => (
            <div key={l}><p className="gradient-text text-5xl font-extrabold tracking-tight">{n}</p><p className="mt-1 font-semibold text-ink-900">{l}</p><p className="text-sm text-ink-500">{d}</p></div>
          ))}
        </div>
      </section>

      {/* 3. Problem */}
      <section className="container-x py-24">
        <SectionHead kicker="The challenge" title="Sales tax gets complicated the moment you sell across state lines." sub="Nexus thresholds, uneven SaaS taxability and recurring filings pile up quickly. Most teams manage it with a spreadsheet and a calendar reminder, until a notice arrives." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[["MapPinned", "Thresholds vary by state", "Revenue tests, transaction tests and different measurement windows are hard to track by hand."],
            ["Scale", "Taxability is inconsistent", "Some states tax SaaS outright, others depend on delivery, and many do not tax it at all."],
            ["CalendarClock", "Obligations repeat forever", "Every registration brings recurring returns, so small gaps compound into penalties."]].map(([i, t, b]) => (
            <div key={t} className="card p-7 transition hover:-translate-y-1 hover:shadow-lift"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon name={i} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-bold text-ink-900">{t}</h3><p className="mt-2 text-ink-600">{b}</p></div>
          ))}
        </div>
      </section>

      {/* 4. How it works */}
      <section className="bg-ink-50/70 py-24">
        <div className="container-x">
          <SectionHead kicker="How it works" title="From raw sales data to a filing worksheet in four moves." />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[["Upload", "Import sales by state and month from a CSV, or enter them manually."], ["Monitor", "See trailing-12-month totals against every state's nexus threshold."], ["Register", "Track permits, status and filing frequency for each state."], ["File", "Generate worksheets with gross sales, taxable sales and tax due."]].map(([t, b], i) => (
              <div key={t} className="card relative p-7"><span className="text-5xl font-extrabold text-brand-100">0{i + 1}</span><h3 className="mt-2 text-xl font-bold text-ink-900">{t}</h3><p className="mt-2 text-ink-600">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-7. Feature splits */}
      <section className="container-x space-y-28 py-28">
        <FeatureSplit f={{ icon: "Radar", title: "Exposure monitoring that tells you where to look first.", body: "States are ranked by how close you are to their thresholds, with an early warning at 80% so registration is a decision, not a scramble.", bullets: ["Revenue and transaction-count tests", "Trailing 12-month window", "Estimated liability for generally taxable states"] }} />
        <FeatureSplit flip f={{ icon: "Calculator", title: "Tax calculation you can explain to an auditor.", body: "Integer-cent arithmetic, a fixed rate table and a saved history. Every result records the rate used, so you can always reconstruct what was charged.", bullets: ["Deterministic, never AI-generated", "Taxability notes per state", "CSV export of your history"] }} />
        <FeatureSplit f={{ icon: "FileSpreadsheet", title: "Registrations and filings in one connected flow.", body: "Exceeded states roll straight into your registrations pipeline. Registered states unlock filing worksheets built from your own sales records.", bullets: ["Planned → in progress → registered → closed", "Due dates from filing frequency", "Draft and filed worksheet history"] }} />
      </section>

      {/* 8. Product grid */}
      <section className="bg-ink-50/70 py-24">
        <div className="container-x">
          <SectionHead kicker="The platform" title="Everything you need to stay on top of US sales tax." />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="card group p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white"><Icon name={p.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-bold text-ink-900">{p.nav}</h3><p className="mt-2 text-ink-600">{p.navDesc}.</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
            <Link href="/signup" className="flex flex-col justify-center rounded-2xl bg-brand-gradient p-7 text-white transition hover:-translate-y-1 hover:shadow-lift">
              <h3 className="text-xl font-bold">Ready to try it?</h3><p className="mt-2 text-white/85">Create a free account and run 25 calculations before you choose a plan.</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">Get started <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Solutions */}
      <section className="container-x py-24">
        <SectionHead kicker="Solutions" title="Built for the way software companies sell." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
              <div className="grid h-36 place-items-center bg-gradient-to-br from-brand-50 to-teal-50 text-brand-600"><Icon name={s.icon} className="h-14 w-14" /></div>
              <div className="p-7"><p className="text-xs font-semibold uppercase tracking-wide text-teal-600">{s.kicker}</p><h3 className="mt-2 text-xl font-bold text-ink-900">{s.nav}</h3><p className="mt-2 text-ink-600">{s.navDesc}.</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Data & integrations (honest) */}
      <section className="bg-ink-900 py-24 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow !border-white/20 !bg-white/10 !text-teal-100">Your data, your way</span>
            <h2 className="h2 mt-4 !text-white">Start with a CSV. Keep full control of your records.</h2>
            <p className="mt-4 text-lg text-ink-300">VATPilot works alongside your billing system. Export monthly sales by state, import them, and you are monitoring in minutes. Direct billing-platform integrations are not available yet, and we won't pretend otherwise.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[["FileUp", "CSV import", "State, month, amount, transactions."], ["Download", "CSV export", "Exposure, history and worksheets."], ["Trash2", "Delete anytime", "Remove records whenever you choose."], ["Lock", "Private by default", "Row-level security on every table."]].map(([i, t, b]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6"><Icon name={i} className="h-6 w-6 text-teal-400" /><p className="mt-4 font-semibold">{t}</p><p className="mt-1 text-sm text-ink-300">{b}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Security */}
      <section className="container-x py-24">
        <SectionHead kicker="Security" title="Designed so your records stay yours." sub="Authentication and storage run on Supabase. Every table is protected by row-level security, and sensitive operations run on the server." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[["ShieldCheck", "Row-level security", "Policies restrict every read and write to the signed-in owner."], ["KeyRound", "Server-side secrets", "Service keys and AI keys never reach the browser."], ["BadgeCheck", "Verified payments", "Plans upgrade only after a signed Stripe webhook confirms payment."]].map(([i, t, b]) => (
            <div key={t} className="card p-7"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-lg font-bold text-ink-900">{t}</h3><p className="mt-2 text-ink-600">{b}</p></div>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/security" className="font-semibold text-brand-600 hover:underline">Read more about security →</Link></p>
      </section>

      {/* 12. Pricing preview */}
      <section className="bg-gradient-to-b from-brand-50/70 to-white py-24">
        <div className="container-x">
          <SectionHead kicker="Pricing" title="Simple monthly plans. Start small, grow when you need to." />
          <div className="mt-14 grid gap-6 lg:grid-cols-3"><PlanCards /></div>
          <p className="mt-8 text-center"><Link href="/pricing" className="font-semibold text-brand-600 hover:underline">Compare plans in detail →</Link></p>
        </div>
      </section>

      {/* 13. Resources */}
      <section className="container-x py-24">
        <SectionHead kicker="Resources" title="Guides for teams new to sales tax." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {RESOURCES.slice(0, 4).map((r) => (
            <Link key={r.slug} href={`/resources/${r.slug}`} className="card group p-7 transition hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-center gap-3 text-xs font-semibold"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">{r.tag}</span><span className="text-ink-500">{r.read} read</span></div>
              <h3 className="mt-4 text-xl font-bold text-ink-900 group-hover:text-brand-700">{r.title}</h3><p className="mt-2 text-ink-600">{r.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="bg-ink-50/70 py-24"><div className="container-x"><SectionHead kicker="FAQ" title="Questions, answered." /><div className="mt-12"><FaqList faqs={HOME_FAQ} /></div></div></section>

      {/* 15. CTA */}
      <CtaBand />
    </Shell>
  );
}
