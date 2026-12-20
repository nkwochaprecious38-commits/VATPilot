import { Shell, SectionHead, CtaBand } from "@/components/Marketing";
import { Icon } from "@/components/Icon";
export const metadata = { title: "About" };
export default function About() {
  return (
    <Shell>
      <section className="bg-gradient-to-b from-brand-50/70 to-white py-24"><div className="container-x"><SectionHead kicker="About VATPilot" title="We make US sales tax understandable for software teams." sub="VATPilot exists because the first out-of-state customer should not trigger a compliance scramble. We build practical tools that show you where you stand and what to do next." /></div></section>
      <section className="container-x py-20"><div className="grid gap-6 md:grid-cols-3">
        {[["Compass", "Clarity first", "Plain-language labels, clear disclaimers and no jargon for its own sake."], ["Binary", "Precision where it counts", "Tax arithmetic is deterministic. AI is used for research, never for the numbers you collect."], ["ShieldCheck", "Honest about limits", "We say what VATPilot does today and what it doesn't. It is not tax advice."]].map(([i, t, b]) => (
          <div key={t} className="card p-8"><span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-xl font-bold text-ink-900">{t}</h3><p className="mt-2 text-ink-600">{b}</p></div>))}</div></section>
      <section className="bg-ink-50/70 py-20"><div className="container-x max-w-3xl space-y-5 text-lg leading-relaxed text-ink-700"><h2 className="h2">What we're building</h2>
        <p>A workspace that connects four tasks teams usually handle in separate spreadsheets: measuring nexus exposure, calculating tax, keeping registrations organised and preparing filing worksheets.</p>
        <p>We start with US state sales tax because it is where early software companies feel the pain first. We will expand carefully and say so clearly when we do.</p></div></section>
      <CtaBand />
    </Shell>
  );
}
