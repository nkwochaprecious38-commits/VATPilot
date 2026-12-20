"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Radar, Calculator, ClipboardCheck, FileSpreadsheet, Sparkles, CreditCard, Settings, Menu, X, LogOut } from "lucide-react";
import { Logo } from "../Logo";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard }, { href: "/dashboard/exposure", label: "Exposure", icon: Radar },
  { href: "/dashboard/calculator", label: "Calculator", icon: Calculator }, { href: "/dashboard/registrations", label: "Registrations", icon: ClipboardCheck },
  { href: "/dashboard/filings", label: "Filings", icon: FileSpreadsheet }, { href: "/dashboard/assistant", label: "AI assistant", icon: Sparkles },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard }, { href: "/dashboard/settings", label: "Settings", icon: Settings },
];
export function Sidebar({ email, planName }: { email: string; planName: string }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const links = (
    <nav className="space-y-1">{NAV.map((n) => { const on = n.href === "/dashboard" ? path === n.href : path.startsWith(n.href); return (
      <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${on ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"}`}><n.icon className="h-[18px] w-[18px]" />{n.label}</Link>); })}</nav>
  );
  const foot = (
    <div className="border-t border-ink-100 pt-4"><p className="truncate text-sm font-medium text-ink-800">{email}</p><p className="mb-3 text-xs text-ink-500">{planName} plan</p>
      <form action="/auth/signout" method="post"><button className="btn-secondary w-full !py-2"><LogOut className="h-4 w-4" />Sign out</button></form></div>
  );
  return (<>
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-ink-100 bg-white p-5 lg:flex"><div><div className="mb-8"><Logo size={34} /></div>{links}</div>{foot}</aside>
    <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-ink-100 bg-white px-4 lg:hidden"><Logo size={30} /><button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="grid h-10 w-10 place-items-center rounded-lg hover:bg-ink-100">{open ? <X /> : <Menu />}</button></div>
    {open && <div className="fixed inset-x-0 top-16 z-30 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-ink-100 bg-white p-5 shadow-lift lg:hidden"><div className="space-y-6">{links}{foot}</div></div>}
  </>);
}
