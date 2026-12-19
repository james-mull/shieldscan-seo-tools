import type { Metadata } from "next";
import { SeoToolPage } from "@/components/SeoToolPage";

export const metadata: Metadata = {
  title: "Free Medical Bill & EOB Overcharge Auditor (CPT Error Checker)",
  description:
    "Paste your itemized hospital bill or EOB to catch duplicate CPT codes, ER upcoding (99285), unbundled supplies, and generate a hospital dispute letter.",
};

export default function MedicalBillAuditorPage() {
  return (
    <SeoToolPage
      tool="medical"
      badge="Medical Bill & EOB Auditor"
      h1="Audit Your Medical Bill for Overcharges & Billing Errors"
      intro="Up to 80% of hospital bills contain coding errors, duplicate charges, or unbundled fees. Paste your itemized bill below to flag overcharges and generate a formal billing dispute letter."
      placeholder="Paste your itemized medical bill, CPT codes, or EOB lines here..."
      ctaLabel="Audit My Medical Bill Free"
      unlockPrice="$29 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_MEDICAL_URL}
      commonTraps={[
        "Duplicate CPT / HCPCS charges billed on the same date of service",
        "ER Level 5 upcoding (CPT 99285) for routine emergency visits",
        "Unbundled supplies & $95+ over-the-counter medications",
        "Federal No Surprises Act out-of-network balance billing violations",
        "Missing hospital 501(r) charity care or 20%–50% prompt-pay discounts",
        "Incorrect facility fees stacked onto outpatient imaging or labs",
      ]}
      faqs={[
        {
          q: "What should I ask the hospital for before using this tool?",
          a: "Call the billing number on your statement and ask for a 'fully itemized bill with CPT and revenue codes' (UB-04 or CMS-1500) plus a 30-day billing hold while you review it.",
        },
        {
          q: "Can I really get a hospital bill reduced just by disputing it?",
          a: "Yes—removing duplicate lines, correcting upcoded ER levels, and requesting prompt-pay or financial assistance adjustments routinely lowers patient balances by 30%–65%.",
        },
      ]}
    />
  );
}
