import { Shell, SectionHead } from "@/components/Marketing";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (<Shell><section className="bg-gradient-to-b from-brand-50/70 to-white py-20"><div className="container-x"><SectionHead kicker="Contact" title="Talk to the VATPilot team." sub="Questions about plans, data or the product? Send a message and we'll reply by email." />
    <div className="mx-auto mt-12 max-w-2xl"><ContactForm /></div></div></section></Shell>);
}
