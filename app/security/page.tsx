import { Shell, SectionHead, CtaBand } from "@/components/Marketing";
import { Icon } from "@/components/Icon";
export const metadata = { title: "Security" };
export default function Security() {
  const items: [string, string, string][] = [
    ["Lock", "Authentication", "Accounts use Supabase Auth with hashed passwords, email confirmation and secure password recovery. Sessions are stored in HTTP-only cookies."],
    ["ShieldCheck", "Row-level security", "Every table has policies so a signed-in user can only read and change their own rows."],
    ["KeyRound", "Secrets handling", "Service-role and AI keys are server-only environment variables and are never shipped to the browser."],
    ["BadgeCheck", "Payment verification", "Plan upgrades are applied only when a Stripe webhook signature is verified, not on a browser redirect."],
    ["Database", "Data ownership", "You can delete your records at any time from the dashboard."],
    ["Bug", "Responsible disclosure", "Found a vulnerability? Please contact us through the Contact page."],
  ];
  return (<Shell><section className="bg-gradient-to-b from-brand-50/70 to-white py-24"><div className="container-x"><SectionHead kicker="Security" title="How we protect your data." sub="A practical overview of the controls built into VATPilot." /></div></section>
    <section className="container-x py-16"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map(([i, t, b]) => <div key={t} className="card p-7"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-lg font-bold text-ink-900">{t}</h3><p className="mt-2 text-ink-600">{b}</p></div>)}</div></section><CtaBand /></Shell>);
}
