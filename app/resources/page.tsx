import Link from "next/link";
import { Shell, SectionHead, CtaBand } from "@/components/Marketing";
import { RESOURCES } from "@/lib/content";
export const metadata = { title: "Resources" };
export default function Resources() {
  return (<Shell><section className="bg-gradient-to-b from-brand-50/70 to-white py-20"><div className="container-x"><SectionHead kicker="Resources" title="Guides for sales tax compliance." sub="Practical explainers for software teams. General information only, not tax advice." /></div></section>
    <section className="container-x py-16"><div className="grid gap-6 md:grid-cols-2">{RESOURCES.map((r) => (
      <Link key={r.slug} href={`/resources/${r.slug}`} className="card group p-8 transition hover:-translate-y-1 hover:shadow-lift"><div className="flex items-center gap-3 text-xs font-semibold"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">{r.tag}</span><span className="text-ink-500">{r.read} read</span></div>
        <h2 className="mt-4 text-2xl font-bold text-ink-900 group-hover:text-brand-700">{r.title}</h2><p className="mt-2 text-ink-600">{r.summary}</p></Link>))}</div></section><CtaBand /></Shell>);
}
