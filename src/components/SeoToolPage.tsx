import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { ToolWorkbench } from "@/components/ToolWorkbench";
import { getGuidesByTool, SeoGuide } from "@/data/seoPages";
import { ToolType } from "@/lib/analyzer";

interface SeoToolPageProps {
  tool: ToolType;
  badge: string;
  h1: string;
  intro: string;
  placeholder: string;
  ctaLabel: string;
  unlockPrice: string;
  stripeEnvUrl?: string;
  defaultState?: string;
  showStateField?: boolean;
  commonTraps: string[];
  faqs: { q: string; a: string }[];
  currentSlug?: string;
}

export function SeoToolPage({
  tool,
  badge,
  h1,
  intro,
  placeholder,
  ctaLabel,
  unlockPrice,
  stripeEnvUrl,
  defaultState,
  showStateField,
  commonTraps,
  faqs,
  currentSlug,
}: SeoToolPageProps) {
  const relatedGuides: SeoGuide[] = getGuidesByTool(tool).filter(
    (g) => g.slug !== currentSlug
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: h1,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Header */}
      <section className="space-y-4 text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
          {badge}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
          {h1}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">{intro}</p>
      </section>

      {/* Live Interactive Tool */}
      <ToolWorkbench
        tool={tool}
        placeholder={placeholder}
        ctaLabel={ctaLabel}
        unlockPrice={unlockPrice}
        stripeEnvUrl={stripeEnvUrl}
        defaultState={defaultState}
        showStateField={showStateField}
      />

      {/* Common Traps Checklist */}
      <section className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-white">
          What This AI Auditor Automatically Checks For
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {commonTraps.map((trap) => (
            <div
              key={trap}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 bg-zinc-950 border border-zinc-800/80 rounded-xl p-3.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{trap}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-400" />
          Frequently Asked Questions
        </h2>
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-2"
            >
              <h3 className="font-bold text-sm sm:text-base text-white">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Internal SEO Links */}
      {relatedGuides.length > 0 && (
        <section className="space-y-4 pt-2 border-t border-zinc-800/80">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
            Related Specific Checkers &amp; Guides
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`${g.basePath}/${g.slug}`}
                className="rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 p-4 flex items-center justify-between gap-3 transition group"
              >
                <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-emerald-300">
                  {g.h1}
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
