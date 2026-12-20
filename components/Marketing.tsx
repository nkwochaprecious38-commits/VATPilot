import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Icon } from "./Icon";
import { Check } from "lucide-react";
import type { Faq, Feature } from "@/lib/content";

export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /></>);
}
export function SectionHead({ kicker, title, sub, center = true }: { kicker?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {kicker && <span className="eyebrow">{kicker}</span>}
      <h2 className="h2 mt-4">{title}</h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-ink-600">{sub}</p>}
    </div>
  );
}
export function FeatureSplit({ f, flip }: { f: Feature; flip?: boolean }) {
  return (
    <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon name={f.icon} className="h-6 w-6" /></span>
        <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{f.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-ink-600">{f.body}</p>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-teal-50" />
        <ul className="card space-y-4 p-7 sm:p-9">
          {f.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[15px] font-medium text-ink-800">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-ink-200 rounded-2xl border border-ink-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-ink-900">{f.q}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-100 text-ink-600 transition group-open:rotate-45">+</span></summary>
          <p className="mt-3 leading-relaxed text-ink-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function CtaBand({ title = "Start monitoring your sales tax exposure today.", sub = "Create an account in under a minute. No sales call required." }: { title?: string; sub?: string }) {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-16 text-center text-white sm:px-16">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-teal-400/30 blur-3xl" />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">{sub}</p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/signup" className="btn btn-lg bg-white text-brand-700 hover:shadow-lift">Get started</Link>
          <Link href="/login" className="btn btn-lg border border-white/40 text-white hover:bg-white/10">Sign in</Link>
        </div>
      </div>
    </section>
  );
}
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {steps.map((s, i) => (
        <div key={s.title} className="card p-7">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white">{i + 1}</span>
          <h3 className="mt-5 text-lg font-bold text-ink-900">{s.title}</h3>
          <p className="mt-2 text-ink-600">{s.body}</p>
        </div>
      ))}
    </div>
  );
}
