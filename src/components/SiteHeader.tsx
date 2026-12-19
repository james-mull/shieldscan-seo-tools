import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-zinc-950 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-sm sm:text-base text-white tracking-tight group-hover:text-emerald-300 transition">
              ShieldScan AI
            </div>
            <div className="text-[11px] text-zinc-400">
              Free Credit, Bill, Lease &amp; Tax Auditors
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm">
          <Link
            href="/credit-repair-diy"
            className="text-amber-300 hover:text-amber-200 transition font-bold"
          >
            DIY Credit Repair
          </Link>
          <Link
            href="/medical-bill-auditor"
            className="text-zinc-300 hover:text-emerald-400 transition font-medium"
          >
            Medical Bills
          </Link>
          <Link
            href="/lease-red-flag-scanner"
            className="hidden sm:inline text-zinc-300 hover:text-emerald-400 transition font-medium"
          >
            Lease &amp; Contracts
          </Link>
          <Link
            href="/property-tax-appeal"
            className="hidden sm:inline text-zinc-300 hover:text-emerald-400 transition font-medium"
          >
            Property Tax
          </Link>
        </nav>
      </div>
    </header>
  );
}
