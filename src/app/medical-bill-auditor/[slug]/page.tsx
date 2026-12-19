import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoToolPage } from "@/components/SeoToolPage";
import { getGuide, getGuidesByTool } from "@/data/seoPages";

export function generateStaticParams() {
  return getGuidesByTool("medical").map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide("medical", slug);
  if (!guide) return {};
  return {
    title: guide.keywordTitle,
    description: guide.metaDescription,
  };
}

export default async function MedicalGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide("medical", slug);
  if (!guide) notFound();

  return (
    <SeoToolPage
      tool="medical"
      badge="Medical Bill Overcharge Guide & Auditor"
      h1={guide.h1}
      intro={guide.intro}
      placeholder="Paste your itemized medical bill, CPT codes, or EOB lines here..."
      ctaLabel="Audit My Medical Bill Free"
      unlockPrice="$29 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_MEDICAL_URL}
      commonTraps={guide.commonTraps}
      faqs={guide.faqs}
      currentSlug={guide.slug}
    />
  );
}
