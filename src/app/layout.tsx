import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "ShieldScan AI — Free Medical Bill, Lease & Property Tax Auditors",
    template: "%s | ShieldScan AI",
  },
  description:
    "Instant AI document auditors built to save you thousands: catch medical bill overcharges, spot illegal lease clauses, and generate property tax appeal packets in 30 seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-800/80 py-8 px-4 text-xs text-zinc-500">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} ShieldScan AI — Informational AI Audit Tools</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/credit-repair-diy" className="hover:text-amber-300 transition">
                DIY Credit Repair
              </Link>
              <Link href="/medical-bill-auditor" className="hover:text-zinc-300 transition">
                Medical Bill Auditor
              </Link>
              <Link href="/lease-red-flag-scanner" className="hover:text-zinc-300 transition">
                Lease Red-Flag Scanner
              </Link>
              <Link href="/property-tax-appeal" className="hover:text-zinc-300 transition">
                Property Tax Appeal
              </Link>
              <Link href="/sitemap.xml" className="hover:text-zinc-300 transition">
                Sitemap
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
