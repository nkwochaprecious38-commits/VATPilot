import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, CtaBand } from "@/components/Marketing";
import { RESOURCES } from "@/lib/content";
export const generateStaticParams = () => RESOURCES.map((r) => ({ slug: r.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => ({ title: RESOURCES.find((r) => r.slug === params.slug)?.title });
export default function Article({ params }: { params: { slug: string } }) {
  const r = RESOURCES.find((x) => x.slug === params.slug); if (!r) notFound();
  return (<Shell><article className="container-x max-w-3xl py-20"><Link href="/resources" className="text-sm font-semibold text-brand-600 hover:underline">← All resources</Link>
    <div className="mt-6 flex items-center gap-3 text-xs font-semibold"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">{r.tag}</span><span className="text-ink-500">{r.read} read</span></div>
    <h1 className="h2 mt-4 !text-4xl">{r.title}</h1><div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-700">{r.body.map((p, i) => <p key={i}>{p}</p>)}</div>
    <p className="mt-10 rounded-xl bg-ink-50 p-4 text-sm text-ink-500">General information only. Not legal or tax advice. Verify with the relevant state authority or a qualified adviser.</p></article><CtaBand /></Shell>);
}
