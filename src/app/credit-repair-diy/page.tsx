import type { Metadata } from "next";
import { SeoToolPage } from "@/components/SeoToolPage";
import { CreditAssistUpsell } from "@/components/CreditAssistUpsell";

export const metadata: Metadata = {
  title: "Free DIY Credit Repair & Dispute Letter Generator (FCRA / FDCPA)",
  description:
    "Skip $129/month credit repair agencies. Scan your credit report items for free, generate FCRA & FDCPA dispute letters, or add 1-on-1 guided assistance.",
};

export default function CreditRepairDiyPage() {
  return (
    <div id="top">
      <SeoToolPage
        tool="credit"
        badge="DIY Credit Repair + Optional 1-on-1 Assistance"
        h1="DIY Credit Report Error Scanner & Dispute Letter Generator"
        intro="Paste inaccurate collections, medical debt under $500, isolated late payments, or unauthorized hard inquiries below. Generate compliant FCRA & FDCPA dispute letters free—or add 1-on-1 guided assistance when you want a human review."
        placeholder="Paste negative credit report items (collections, late payments, medical debt, unauthorized inquiries) or click 'Load Sample'..."
        ctaLabel="Scan My Credit Items Free"
        unlockPrice="$29 one-time"
        stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_CREDIT_DIY_URL}
        commonTraps={[
          "Paid medical debt or unpaid medical collections under $500 still reporting",
          "Duplicate collection accounts or conflicting Dates of First Delinquency",
          "Accounts older than 7 years from first delinquency still on your report",
          "Unauthorized hard inquiries pulled without permissible purpose (FCRA § 604)",
          "Isolated 30-day late payment eligible for a polite Goodwill Adjustment letter",
          "Mismatched balances or closed accounts reporting open across the 3 bureaus",
        ]}
        faqs={[
          {
            q: "Is DIY credit repair legal?",
            a: "Yes. Under the Fair Credit Reporting Act (FCRA § 611), every consumer has the legal right to dispute inaccurate, incomplete, or unverifiable items directly with Experian, Equifax, and TransUnion.",
          },
          {
            q: "What's the difference between the Free DIY tool and the +$149 Guided Assistance upgrade?",
            a: "The DIY tool lets you scan items and generate dispute letters yourself at no cost. The +$149 Guided Assistance upgrade adds a human line-by-line review of your 3-bureau report, a custom Round 1–3 sequencing plan, and direct Q&A support.",
          },
        ]}
      />
      <CreditAssistUpsell />
    </div>
  );
}
