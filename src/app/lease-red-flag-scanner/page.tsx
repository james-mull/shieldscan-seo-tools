import type { Metadata } from "next";
import { SeoToolPage } from "@/components/SeoToolPage";

export const metadata: Metadata = {
  title: "Free Lease, HOA & Contract Red-Flag Scanner (AI Review)",
  description:
    "Paste any apartment lease, HOA CC&Rs, or vendor contract to catch illegal repair shifting, auto-renewal traps, deposit violations, and get a polite redline email.",
};

export default function LeaseRedFlagScannerPage() {
  return (
    <SeoToolPage
      tool="lease"
      badge="Lease, HOA & Contract Scanner"
      h1="Scan Your Lease, HOA Rules or Contract for Hidden Traps"
      intro="Don't sign a 40-page lease or HOA agreement blind. Paste the key sections below to catch illegal repair cost-shifting, 90-day auto-renewal traps, and deposit fees—plus get a polite negotiation email."
      placeholder="Paste your lease clauses, HOA rules, or vendor contract text here..."
      ctaLabel="Scan For Red Flags Free"
      unlockPrice="$19 one-time"
      stripeEnvUrl={process.env.NEXT_PUBLIC_STRIPE_LEASE_URL}
      showStateField
      commonTraps={[
        "Hidden 60–90 day auto-renewal clauses with automatic rent hikes",
        "Illegal tenant liability for HVAC, plumbing, or structural repairs",
        "No-notice landlord entry clauses violating state privacy laws",
        "Non-refundable cleaning/carpet fees disguised as security deposits",
        "One-sided attorney fee waivers and excessive late-fee penalties",
        "HOA rental bans, vehicle restrictions, and uncapped special assessments",
      ]}
      faqs={[
        {
          q: "Will a landlord actually accept lease edits?",
          a: "Many landlords use generic online templates and will gladly adjust unreasonable repair-shifting, entry-notice, or auto-renewal clauses when you ask politely before signing.",
        },
        {
          q: "Does this work for commercial leases and HOA CC&Rs too?",
          a: "Yes—paste any residential lease, NNN commercial lease, HOA bylaw, or contractor/vendor agreement and our AI adapts its risk checklist automatically.",
        },
      ]}
    />
  );
}
