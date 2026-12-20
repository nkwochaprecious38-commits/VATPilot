import { Shell } from "@/components/Marketing";
export const metadata = { title: "Privacy Policy" };
const BODY = ["VATPilot collects the account details you provide (name, email, company) and the sales, registration, filing and calculation records you add to the product.", "We use this information to operate the service, authenticate you, enforce plan limits and respond to support requests. We do not sell your data.", "Data is stored with Supabase and protected by row-level security. Payments are processed by Stripe; we do not store card numbers.", "You may delete your records from the dashboard or contact us to close your account."];
export default function Page() {
  return (<Shell><div className="container-x max-w-3xl py-20"><h1 className="h2">Privacy Policy</h1><p className="mt-2 text-sm text-ink-500">Last updated: December 2026. This is a starter document; have it reviewed by counsel before launch.</p>
    <div className="mt-8 space-y-5 leading-relaxed text-ink-700">{BODY.map((p, i) => <p key={i}>{p}</p>)}</div></div></Shell>);
}
