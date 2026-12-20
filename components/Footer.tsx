import Link from "next/link";
import { Logo } from "./Logo";
import { PRODUCTS, SOLUTIONS, RESOURCES } from "@/lib/content";
export function Footer() {
  const col = "space-y-3 text-sm text-ink-300";
  const h = "mb-4 text-sm font-semibold text-white";
  const a = "transition hover:text-white";
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">US sales tax monitoring, calculation and filing worksheets for software companies.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/signup" className="btn-primary">Get started</Link>
            <Link href="/login" className="btn bg-white/10 text-white hover:bg-white/20">Sign in</Link>
          </div>
        </div>
        <div><p className={h}>Product</p><ul className={col}>{PRODUCTS.map((p) => <li key={p.slug}><Link className={a} href={`/product/${p.slug}`}>{p.nav}</Link></li>)}</ul></div>
        <div><p className={h}>Solutions</p><ul className={col}>{SOLUTIONS.map((p) => <li key={p.slug}><Link className={a} href={`/solutions/${p.slug}`}>{p.nav}</Link></li>)}</ul></div>
        <div><p className={h}>Resources</p><ul className={col}>{RESOURCES.slice(0, 4).map((r) => <li key={r.slug}><Link className={a} href={`/resources/${r.slug}`}>{r.title.split(":")[0].split(",")[0]}</Link></li>)}<li><Link className={a} href="/resources">All resources</Link></li></ul></div>
        <div><p className={h}>Company</p><ul className={col}>
          <li><Link className={a} href="/about">About</Link></li><li><Link className={a} href="/pricing">Pricing</Link></li><li><Link className={a} href="/security">Security</Link></li>
          <li><Link className={a} href="/contact">Contact</Link></li><li><Link className={a} href="/privacy">Privacy</Link></li><li><Link className={a} href="/terms">Terms</Link></li></ul></div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} VATPilot. All rights reserved.</p>
          <p>VATPilot provides informational tools and is not legal or tax advice.</p>
        </div>
      </div>
    </footer>
  );
}
