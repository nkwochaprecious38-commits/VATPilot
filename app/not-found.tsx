import Link from "next/link";
import { Shell } from "@/components/Marketing";
export default function NotFound() { return <Shell><div className="container-x py-32 text-center"><p className="gradient-text text-7xl font-extrabold">404</p><h1 className="mt-4 text-2xl font-bold text-ink-900">We couldn't find that page.</h1><Link href="/" className="btn-primary mt-8">Back home</Link></div></Shell>; }
