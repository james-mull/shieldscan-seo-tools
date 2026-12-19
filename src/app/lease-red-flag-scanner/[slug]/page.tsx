import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoToolPage } from "@/components/SeoToolPage";
import { getGuide, getGuidesByTool } from "@/data/seoPages";

export function generateStaticParams() {
  return getGuidesByTool("lease").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide("lease", slug);
  if (!guide) return {};
  return {
    title: guide.keywordTitle,
    description: guide.metaDescription,
  };
}

export default async function LeaseGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide("lease", slug);
  if (!guide) notFound();

  return (
    <SeoToolPage
      tool="lease"
      badge="Lease & Contract Red-Flag Guide"
      h1={guide.h1}
      intro={guide.intro}
      placeholder="Paste your lease clauses, HOA rules, or contract text here..."
      ctaLabel="Scan For Red Flags Free"
      unlockPrice="$19 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_LEASE_URL}
      defaultState={guide.defaultState}
      showStateField
      commonTraps={guide.commonTraps}
      faqs={guide.faqs}
      currentSlug={guide.slug}
    />
  );
}
