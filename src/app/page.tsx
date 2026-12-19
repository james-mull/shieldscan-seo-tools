import Link from "next/link";
import {
  FileWarning,
  HeartPulse,
  Home,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  CreditCard,
} from "lucide-react";
import { getGuidesByTool } from "@/data/seoPages";

export default function HomePage() {
  const medicalGuides = getGuidesByTool("medical");
  const leaseGuides = getGuidesByTool("lease");
  const taxGuides = getGuidesByTool("tax");
  const creditGuides = getGuidesByTool("credit");

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20">
      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Gemini AI • Free Instant Audit
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.06]">
          Stop Overpaying on{" "}
          <span className="text-emerald-400">Bills, Leases &amp; Property Taxes.</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
          Paste any hospital bill, rental lease, HOA rulebook, or property tax valuation notice. Our AI flags hidden overcharges and illegal clauses in 30 seconds—and writes the exact dispute letter for you.
        </p>
      </section>

      {/* 4 Flagship SEO Tools */}
      <section className="grid md:grid-cols-2 gap-6">
        {[
          {
            href: "/credit-repair-diy",
            icon: CreditCard,
            badge: "Free DIY + $149 Assisted",
            title: "DIY Credit Repair & Dispute Generator",
            desc: "Flag medical debt under $500, duplicate collections, late payments & unauthorized inquiries—generate FCRA/FDCPA letters free or add 1-on-1 guided assistance.",
            cta: "Start DIY Credit Scan",
            guides: creditGuides,
          },
          {
            href: "/medical-bill-auditor",
            icon: HeartPulse,
            badge: "Avg. Savings: $850–$2,900",
            title: "Medical Bill & EOB Auditor",
            desc: "Catch CPT upcoding (99285), duplicate X-rays, unbundled supplies, and No Surprises Act violations—plus generate a formal hospital dispute letter.",
            cta: "Audit My Medical Bill",
            guides: medicalGuides,
          },
          {
            href: "/lease-red-flag-scanner",
            icon: FileWarning,
            badge: "Protect $2,000+ Deposit",
            title: "Lease, HOA & Contract Scanner",
            desc: "Spot predatory auto-renewals, illegal repair cost-shifting, no-notice entry clauses, and HOA traps—plus get a polite redline email.",
            cta: "Scan My Lease / Contract",
            guides: leaseGuides,
          },
          {
            href: "/property-tax-appeal",
            icon: Home,
            badge: "Save $600–$1,400 / yr",
            title: "Property Tax Appeal Generator",
            desc: "Challenge inflated county valuations using comparable sales, deferred maintenance deductions, and homestead cap checks—with a ready-to-file letter.",
            cta: "Build My Tax Protest",
            guides: taxGuides,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.href}
              className="rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 transition p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-zinc-800 text-amber-300">
                    {card.badge}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-white">{card.title}</h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {card.desc}
                </p>
                <div className="pt-2 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Popular Guides &amp; Checkers
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {card.guides.slice(0, 3).map((g) => (
                      <Link
                        key={g.slug}
                        href={`${g.basePath}/${g.slug}`}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 text-zinc-300 hover:text-emerald-300 transition"
                      >
                        {g.slug.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href={card.href}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-sm transition"
              >
                {card.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </section>

      {/* Why It Works */}
      <section className="rounded-3xl bg-zinc-900/60 border border-zinc-800 p-8 sm:p-10 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "1. Paste or Upload in 10 Seconds",
            desc: "Drop in your itemized medical bill, lease clauses, or property tax valuation notice—or test any tool with a 1-click sample.",
          },
          {
            title: "2. AI Flags Hidden Overcharges",
            desc: "Pinpoints duplicate CPT codes, unlawful lease clauses, and over-assessed valuations with plain-English explanations.",
          },
          {
            title: "3. Copy Your Dispute Letter",
            desc: "Walk away with a firm, polite dispute letter, redline email, or county protest packet ready to send today.",
          },
        ].map((step) => (
          <div key={step.title} className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-white text-base">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              {step.title}
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* All Programmatic SEO Guides Index */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <TrendingUp className="w-4 h-4" />
          State, County &amp; Document-Specific Checkers
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[...creditGuides, ...medicalGuides, ...leaseGuides, ...taxGuides].map((g) => (
            <Link
              key={`${g.basePath}-${g.slug}`}
              href={`${g.basePath}/${g.slug}`}
              className="rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 p-4 flex items-center justify-between gap-3 transition group"
            >
              <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-emerald-300 transition">
                {g.h1}
              </span>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 shrink-0 transition" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
