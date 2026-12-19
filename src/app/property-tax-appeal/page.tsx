import type { Metadata } from "next";
import { SeoToolPage } from "@/components/SeoToolPage";

export const metadata: Metadata = {
  title: "Free Property Tax Appeal & Protest Letter Generator (2026)",
  description:
    "County assessor hiked your property value? Paste your Notice of Valuation and nearby comps to build a ready-to-file property tax protest packet.",
};

export default function PropertyTaxAppealPage() {
  return (
    <SeoToolPage
      tool="tax"
      badge="Property Tax Protest Generator"
      h1="Challenge Your Property Tax Valuation & Cut Your Annual Bill"
      intro="County mass-appraisals routinely overvalue homes by ignoring deferred maintenance and comparing unrenovated houses to flipped comps. Paste your notice & comps below to generate your protest letter."
      placeholder="Paste your County Notice of Valuation, property condition notes, and 2–3 nearby recent sales..."
      ctaLabel="Generate My Tax Protest Free"
      unlockPrice="$39 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_TAX_URL}
      showStateField
      commonTraps={[
        "Assessed market value exceeding recent closed sales of renovated neighbors",
        "County assuming updated interior while ignoring roof, stucco, or kitchen wear",
        "Missing Homestead or Primary Residence annual assessment cap (3%–10%)",
        "Wrong square footage, lot size, or bedroom/bath count in county records",
      ]}
      faqs={[
        {
          q: "Do I need to hire a tax protest company that takes 30%–50% of my savings?",
          a: "No. Most counties let homeowners file an informal or board protest online in 15 minutes using comparable sales and condition photos—keeping 100% of your tax savings.",
        },
        {
          q: "What evidence makes a property tax appeal win?",
          a: "Three nearby closed sales (lower $/sq ft), 4–6 dated photos of needed repairs (roof, exterior, older kitchen/bath), and a contractor repair quote if available.",
        },
      ]}
    />
  );
}
