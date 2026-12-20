import Link from "next/link";
export function Logo({ light = false, size = 40 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="VATPilot home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" width={Math.round(size * 1.76)} height={size} style={{ height: size, width: "auto" }} />
      <span className="text-[22px] font-extrabold tracking-tight">
        <span className={light ? "text-white" : "text-brand-600"}>VAT</span><span className={light ? "text-teal-400" : "text-teal-500"}>Pilot</span>
      </span>
    </Link>
  );
}
