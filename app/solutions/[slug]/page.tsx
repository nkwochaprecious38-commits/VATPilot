import { notFound } from "next/navigation";
import { PageTemplate } from "@/components/PageTemplate";
import { SOLUTIONS } from "@/lib/content";
export const generateStaticParams = () => SOLUTIONS.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }: { params: { slug: string } }) => { const p = SOLUTIONS.find((x) => x.slug === params.slug); return { title: p?.nav, description: p?.lead }; };
export default function Page({ params }: { params: { slug: string } }) {
  const p = SOLUTIONS.find((x) => x.slug === params.slug); if (!p) notFound();
  return <PageTemplate p={p} others={SOLUTIONS} base="/solutions" />;
}
