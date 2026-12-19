import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoToolPage } from "@/components/SeoToolPage";
import { getGuide, getGuidesByTool } from "@/data/seoPages";

export function generateStaticParams() {
  return getGuidesByTool("tax").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide("tax", slug);
  if (!guide) return {};
  return {
    title: guide.keywordTitle,
    description: guide.metaDescription,
  };
}

export default async function TaxGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide("tax", slug);
  if (!guide) notFound();

  return (
    <SeoToolPage
      tool="tax"
      badge="Property Tax Protest Guide & Generator"
      h1={guide.h1}
      intro={guide.intro}
      placeholder="Paste your Notice of Valuation, property condition notes, and nearby comparable sales..."
      ctaLabel="Generate My Tax Protest Free"
      unlockPrice="$39 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_TAX_URL}
      defaultState={guide.defaultState}
      showStateField
      commonTraps={guide.commonTraps}
      faqs={guide.faqs}
      currentSlug={guide.slug}
    />
  );
}
