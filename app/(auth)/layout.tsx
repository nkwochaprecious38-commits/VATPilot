import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-10"><Suspense>{children}</Suspense></div>
        <Link href="/" className="text-sm text-ink-500 hover:text-ink-800">← Back to website</Link>
      </div>
      <aside className="relative hidden overflow-hidden bg-brand-gradient p-14 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-10 h-96 w-96 rounded-full bg-teal-300/30 blur-3xl" />
        <h2 className="relative max-w-md text-4xl font-bold leading-tight tracking-tight">Navigate US sales tax with confidence.</h2>
        <ul className="relative mt-8 max-w-md space-y-4 text-lg text-white/90">
          <li>• Monitor economic nexus in all 50 states + DC</li><li>• Calculate state sales tax in exact cents</li><li>• Track registrations and prepare filing worksheets</li>
        </ul>
      </aside>
    </div>
  );
}
