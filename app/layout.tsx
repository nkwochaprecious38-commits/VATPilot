import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "VATPilot | US sales tax, nexus monitoring and filing worksheets for SaaS", template: "%s | VATPilot" },
  description: "VATPilot helps software companies monitor economic nexus, calculate state sales tax, track registrations and prepare filing worksheets.",
  icons: { icon: "/icon.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
