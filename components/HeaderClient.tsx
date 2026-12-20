"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { PRODUCTS, SOLUTIONS } from "@/lib/content";

function Dropdown({ label, base, items }: { label: string; base: string; items: typeof PRODUCTS }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-ink-900" aria-haspopup="true">
        {label}<ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="card p-2">
          {items.map((p) => (
            <Link key={p.slug} href={`${base}/${p.slug}`} className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-brand-50">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Icon name={p.icon} className="h-5 w-5" /></span>
              <span><span className="block text-sm font-semibold text-ink-900">{p.nav}</span><span className="block text-xs text-ink-500">{p.navDesc}</span></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeaderClient({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/85 backdrop-blur-lg">
      <div className="container-x flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <Dropdown label="Product" base="/product" items={PRODUCTS} />
            <Dropdown label="Solutions" base="/solutions" items={SOLUTIONS} />
            <Link href="/pricing" className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100">Pricing</Link>
            <Link href="/resources" className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100">Resources</Link>
            <Link href="/about" className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100">Company</Link>
          </nav>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          {signedIn ? (
            <>
              <Link href="/dashboard" className="btn-primary">Dashboard</Link>
              <form action="/auth/signout" method="post"><button className="btn-secondary">Sign out</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost">Sign in</Link>
              <Link href="/signup" className="btn-primary">Get started</Link>
            </>
          )}
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-lg text-ink-800 hover:bg-ink-100 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-ink-100 bg-white lg:hidden">
          <div className="container-x space-y-6 py-5">
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Product</p>
              {PRODUCTS.map((p) => <Link key={p.slug} onClick={() => setOpen(false)} href={`/product/${p.slug}`} className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink-800 hover:bg-ink-50">{p.nav}</Link>)}</div>
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Solutions</p>
              {SOLUTIONS.map((p) => <Link key={p.slug} onClick={() => setOpen(false)} href={`/solutions/${p.slug}`} className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink-800 hover:bg-ink-50">{p.nav}</Link>)}</div>
            <div className="grid gap-1">
              {[["Pricing", "/pricing"], ["Resources", "/resources"], ["Company", "/about"], ["Contact", "/contact"]].map(([l, h]) => <Link key={h} onClick={() => setOpen(false)} href={h} className="rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink-800 hover:bg-ink-50">{l}</Link>)}
            </div>
            <div className="grid gap-3 border-t border-ink-100 pt-5">
              {signedIn ? (<><Link href="/dashboard" className="btn-primary" onClick={() => setOpen(false)}>Dashboard</Link>
                <form action="/auth/signout" method="post"><button className="btn-secondary w-full">Sign out</button></form></>) : (<>
                <Link href="/signup" className="btn-primary" onClick={() => setOpen(false)}>Get started</Link>
                <Link href="/login" className="btn-secondary" onClick={() => setOpen(false)}>Sign in</Link></>)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
