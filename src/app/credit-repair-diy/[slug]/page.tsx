import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoToolPage } from "@/components/SeoToolPage";
import { CreditAssistUpsell } from "@/components/CreditAssistUpsell";
import { getGuide, getGuidesByTool } from "@/data/seoPages";

export function generateStaticParams() {
  return getGuidesByTool("credit").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide("credit", slug);
  if (!guide) return {};
  return {
    title: guide.keywordTitle,
    description: guide.metaDescription,
  };
}

export default async function CreditGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide("credit", slug);
  if (!guide) notFound();

  return (
    <div id="top">
      <SeoToolPage
        tool="credit"
        badge="DIY Credit Dispute Guide & Generator"
        h1={guide.h1}
        intro={guide.intro}
        placeholder="Paste the credit report item, collection details, or late payment notes here..."
        ctaLabel="Generate My Dispute Letter Free"
        unlockPrice="$29 one-time"
        stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_CREDIT_DIY_URL}
        commonTraps={guide.commonTraps}
        faqs={guide.faqs}
        currentSlug={guide.slug}
      />
      <CreditAssistUpsell />
    </div>
  );
}
