import { Shell } from "@/components/Marketing";
export const metadata = { title: "Terms of Service" };
const BODY = ["VATPilot provides informational tools for estimating US state sales tax and tracking compliance tasks. It does not provide legal, tax or accounting advice.", "Rates, thresholds and taxability labels are simplified and may be out of date. You are responsible for verifying them and for your own tax filings.", "Paid plans are billed through Stripe. Access to paid features begins when payment is confirmed.", "The service is provided as is, without warranties, to the extent permitted by law."];
export default function Page() {
  return (<Shell><div className="container-x max-w-3xl py-20"><h1 className="h2">Terms of Service</h1><p className="mt-2 text-sm text-ink-500">Last updated: December 2026. This is a starter document; have it reviewed by counsel before launch.</p>
    <div className="mt-8 space-y-5 leading-relaxed text-ink-700">{BODY.map((p, i) => <p key={i}>{p}</p>)}</div></div></Shell>);
}
