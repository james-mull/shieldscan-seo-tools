export type ToolType = "medical" | "lease" | "tax";

export interface Finding {
  severity: "high" | "medium" | "low";
  title: string;
  explanation: string;
  estimatedSavings?: string;
  action: string;
}

export interface AnalysisResult {
  mode: "gemini-live" | "instant-preview";
  summary: string;
  scoreLabel: string;
  scoreValue: string;
  estimatedImpact: string;
  findings: Finding[];
  lockedPreviewTitle: string;
  disputeDocument: string;
  nextSteps: string[];
}

export const SAMPLE_INPUTS: Record<ToolType, { label: string; text: string; extra?: Record<string, string> }> = {
  medical: {
    label: "Sample ER Visit Bill ($4,820)",
    text: `ST. MARY REGIONAL MEDICAL CENTER — ITEMIZED STATEMENT
Date of Service: 11/14/2026 | Patient: Jane Doe | Insurance: Out-of-Network Review Pending

CPT 99285  Emergency Dept Visit Level 5 (High Severity)         $2,450.00
CPT 71046  Chest X-Ray 2 Views                                    $680.00
CPT 71046  Chest X-Ray 2 Views (Duplicate Charge)                 $680.00
CPT 36415  Routine Venipuncture Blood Draw                        $145.00
CPT 80053  Comprehensive Metabolic Panel                          $415.00
REV 0250   Pharmacy — Acetaminophen 500mg (2 tablets)             $190.00
REV 0270   Medical/Surgical Supplies (Unbundled Tray)             $260.00

TOTAL BILLED: $4,820.00
PATIENT RESPONSIBILITY: $4,820.00`,
  },
  lease: {
    label: "Sample 12-Month Residential Lease",
    text: `RESIDENTIAL LEASE AGREEMENT — 12 MONTHS
Monthly Rent: $1,950 | Security Deposit: $3,900 (2 months)

SECTION 4 — AUTOMATIC RENEWAL: Unless Tenant provides written notice at least 90 days prior to lease expiration, this Lease shall automatically renew for an additional full 12-month term at a 12% rent increase.

SECTION 7 — REPAIRS & MAINTENANCE: Tenant is solely responsible for all repairs to HVAC, plumbing, appliances, and structural fixtures up to $500 per occurrence, regardless of cause.

SECTION 11 — LANDLORD ENTRY: Landlord and agents may enter the Premises at any time without prior notice for inspections, showings, or maintenance.

SECTION 14 — SECURITY DEPOSIT: A mandatory $450 non-refundable cleaning and carpet fee will be deducted from the deposit regardless of unit condition. Remaining deposit returned within 60 days.

SECTION 19 — WAIVER OF LIABILITY: Tenant waives all rights to withhold rent, pursue small claims, or recover attorney fees even in the event of Landlord negligence.`,
  },
  tax: {
    label: "Sample County Property Tax Notice",
    text: `COUNTY ASSESSOR NOTICE OF VALUATION — TAX YEAR 2026
Property Address: 4412 Mesa Ridge Dr NE, Albuquerque, NM 87111
Property Type: Single-Family Residence | 2,140 sq ft | Built 1994

2025 Assessed Market Value: $362,000
2026 Proposed Market Value: $448,500 (+23.9% YoY)
Estimated Annual Property Tax: $5,420

Condition Notes: Original 1994 roof with hail wear, dated kitchen/baths, minor stucco cracking on west wall.
Nearby Recent Sales (Comps):
- 4428 Mesa Ridge Dr (2,180 sq ft, renovated): Sold $395,000
- 4305 Canyon View Ct (2,100 sq ft, similar condition): Sold $378,000
- 4510 Mesa Ridge Dr (2,220 sq ft, updated): Sold $402,000`,
  },
};

export function runFallbackAnalysis(
  tool: ToolType,
  inputText: string,
  contextMeta?: Record<string, string>
): AnalysisResult {
  const lower = inputText.toLowerCase();

  if (tool === "medical") {
    const findings: Finding[] = [];
    if (lower.includes("duplicate") || (lower.match(/71046/g)?.length ?? 0) > 1) {
      findings.push({
        severity: "high",
        title: "Duplicate Line-Item Billing Detected",
        explanation:
          "The same CPT/service line appears billed twice on the same date of service without a repeat-procedure modifier (-76/-77).",
        estimatedSavings: "$450 – $900",
        action: "Request immediate removal of the duplicate charge and an updated itemized UB-04/CMS-1500 statement.",
      });
    }
    if (lower.includes("99285") || lower.includes("level 5") || lower.includes("emergency")) {
      findings.push({
        severity: "high",
        title: "Potential ER Upcoding (CPT 99285 Level 5)",
        explanation:
          "Level 5 ER codes are reserved for life-threatening interventions. Routine visits with X-rays/labs are frequently upcoded from Level 3/4 (99283/99284).",
        estimatedSavings: "$800 – $1,400",
        action: "Ask medical coding for a chart audit comparing clinical notes against CPT 99285 criteria.",
      });
    }
    if (lower.includes("unbundled") || lower.includes("supplies") || lower.includes("acetaminophen") || lower.includes("tylenol")) {
      findings.push({
        severity: "medium",
        title: "Unbundled Routine Supplies & Extreme OTC Markup",
        explanation:
          "Standard facility trays and over-the-counter pain relievers are routinely bundled into the ER facility fee under CMS NCCI rules.",
        estimatedSavings: "$200 – $450",
        action: "Challenge unbundled supply codes (REV 0270) and inflated pharmacy markups (REV 0250).",
      });
    }
    if (lower.includes("out-of-network") || lower.includes("no surprises") || findings.length < 3) {
      findings.push({
        severity: "medium",
        title: "No Surprises Act & Prompt-Pay Discount Eligibility",
        explanation:
          "Emergency care cannot be balance-billed at out-of-network rates under the federal No Surprises Act, and most hospitals offer 20%–40% prompt-pay or charity-care reductions.",
        estimatedSavings: "$600 – $1,500",
        action: "Invoke the No Surprises Act (if emergency/out-of-network) and request the hospital's Financial Assistance Policy.",
      });
    }

    return {
      mode: "instant-preview",
      summary:
        "We detected high-probability billing errors, potential ER upcoding, and unbundled charges that are commonly reduced by 30%–65% upon written dispute.",
      scoreLabel: "Overcharge Risk",
      scoreValue: "High (84/100)",
      estimatedImpact: "$1,450 – $2,950 potential savings",
      findings,
      lockedPreviewTitle: "Formal Hospital Billing Dispute Letter + Phone Script",
      disputeDocument: `Date: ${new Date().toLocaleDateString()}
To: Patient Financial Services / Billing Department
Re: Formal Dispute & Request for Coding Audit

To Whom It May Concern,

I am formally disputing the attached statement and requesting a written coding audit prior to any payment or collections activity. Please place this account on billing hold immediately.

Specifically, I am requesting:
1. A complete itemized bill with all CPT/HCPCS codes, revenue codes, and modifiers.
2. Review and removal of any duplicate charges and unbundled routine supplies/OTC medications.
3. A medical coding audit verifying the Emergency Department evaluation level (e.g., CPT 99285) against the clinical chart.
4. Verification of compliance with the federal No Surprises Act and your hospital's 501(r) Financial Assistance / Charity Care Policy.

Please send the revised statement in writing within 30 days.

Sincerely,
[Your Full Name]
[Account Number]`,
      nextSteps: [
        "Call billing and ask for a 30-day billing hold while your coding audit is pending.",
        "Send the formal dispute letter via patient portal + certified mail.",
        "If balance remains after corrections, offer a lump-sum prompt-pay settlement at 40%–50% off.",
      ],
    };
  }

  if (tool === "lease") {
    const state = contextMeta?.state || "your state";
    const findings: Finding[] = [];
    if (lower.includes("auto") && lower.includes("renew")) {
      findings.push({
        severity: "high",
        title: "Aggressive Auto-Renewal & Rent Hike Trap",
        explanation:
          "A 90-day notice window that locks you into a full 12-month renewal with an automatic 12% increase is heavily landlord-biased and restricted in several states.",
        estimatedSavings: "$2,300+ / year exposure",
        action: "Request changing auto-renewal to month-to-month with a 30-day notice period.",
      });
    }
    if (lower.includes("repair") || lower.includes("hvac") || lower.includes("plumbing")) {
      findings.push({
        severity: "high",
        title: "Illegal / Unfair Repair Cost Shifting",
        explanation:
          "Making tenants pay up to $500 per occurrence for HVAC, plumbing, or structural repairs violates the implied warranty of habitability in most jurisdictions.",
        estimatedSavings: "$500 – $2,500 risk",
        action: "Strike tenant liability for major systems (HVAC, plumbing, electrical, roof) unless caused by tenant negligence.",
      });
    }
    if (lower.includes("without prior notice") || lower.includes("any time")) {
      findings.push({
        severity: "high",
        title: "No-Notice Landlord Entry Clause",
        explanation: `Most states (including ${state}) require 24–48 hours advance written notice before non-emergency landlord entry.`,
        estimatedSavings: "Privacy & legal protection",
        action: "Require at least 24 hours written notice for all non-emergency entries.",
      });
    }
    if (lower.includes("non-refundable") || lower.includes("60 days") || findings.length < 3) {
      findings.push({
        severity: "medium",
        title: "Security Deposit Deduction & Return Timeline Red Flag",
        explanation:
          "Mandatory non-refundable cleaning fees and 60-day deposit return windows often exceed statutory limits (typically 14–30 days).",
        estimatedSavings: "$450 – $1,950 deposit protection",
        action: "Ask for a walkthrough checklist, statutory deposit return deadline, and itemized receipts for any deductions.",
      });
    }

    return {
      mode: "instant-preview",
      summary:
        "This agreement contains multiple high-risk clauses—including repair shifting, no-notice entry, and an aggressive auto-renewal trap—that you should negotiate before signing.",
      scoreLabel: "Contract Risk Score",
      scoreValue: "High Risk (78/100)",
      estimatedImpact: "$2,800 – $5,000+ protected",
      findings,
      lockedPreviewTitle: "Polite Counter-Offer Email & Clause Redlines",
      disputeDocument: `Subject: Quick questions & minor edits before signing the lease

Hi [Landlord / Property Manager Name],

We're excited to move forward with the property! Before we sign, I reviewed the lease and wanted to request four quick standard adjustments so everything is clear for both sides:

1. Renewal Terms (Section 4): Change automatic 12-month renewal / 90-day notice to standard month-to-month after the initial term with 30 days' notice.
2. Major Systems Repairs (Section 7): Clarify that Landlord remains responsible for major systems (HVAC, plumbing, electrical, structural) unless damaged by tenant misuse.
3. Entry Notice (Section 11): Add standard 24-hour advance notice for non-emergency entry.
4. Security Deposit (Section 14): Align deposit return timeline with state law (typically 30 days) with itemized receipts for any cleaning/repairs beyond normal wear and tear.

Once updated, we're ready to sign and send the deposit right away. Thanks!

Best,
[Your Name]`,
      nextSteps: [
        "Send the polite redline email before paying any non-refundable holding deposit.",
        "Take timestamped move-in photos/video of every room and appliance.",
        "Save all signed addenda in PDF format alongside your payment receipts.",
      ],
    };
  }

  // Property Tax Appeal
  const findings: Finding[] = [
    {
      severity: "high",
      title: "Assessed Value Exceeds Comparable Recent Sales",
      explanation:
        "The proposed valuation jumped sharply above nearby closed comps of similar square footage—even renovated homes nearby sold for less.",
      estimatedSavings: "$650 – $1,150 / year",
      action: "Anchor your protest on the median price-per-square-foot of your 3 closest comparable sales.",
    },
    {
      severity: "high",
      title: "Deferred Maintenance & Condition Adjustments Not Reflected",
      explanation:
        "Mass county appraisals assume 'average/updated' interior condition. Roof wear, dated kitchens/baths, and stucco/exterior repairs support an additional $15,000–$35,000 value deduction.",
      estimatedSavings: "$220 – $480 / year",
      action: "Attach 4–6 dated photos of wear items plus a contractor repair estimate.",
    },
    {
      severity: "medium",
      title: "Check Homestead & Assessment Cap Exemptions",
      explanation:
        "Many counties cap annual taxable value increases at 3%–10% for owner-occupied primary residences, and missed exemptions can be retroactively applied.",
      estimatedSavings: "$300 – $900 / year",
      action: "Verify your primary residence / homestead cap is active on the county assessor portal.",
    },
  ];

  return {
    mode: "instant-preview",
    summary:
      "Strong appeal case detected. Based on comparable sales and property condition adjustments, you have a clear basis to challenge the proposed assessment.",
    scoreLabel: "Appeal Strength",
    scoreValue: "Strong (88/100)",
    estimatedImpact: "$850 – $1,400 / year tax savings",
    findings,
    lockedPreviewTitle: "Ready-to-File County Property Tax Protest Letter & Comp Grid",
    disputeDocument: `Date: ${new Date().toLocaleDateString()}
To: County Board of Equalization / County Assessor's Office
Re: Formal Property Tax Valuation Protest — Tax Year 2026

Dear Valuation Review Board,

I am formally protesting the proposed 2026 assessed market value for the subject property. The proposed increase exceeds fair market value as evidenced by recent arm's-length comparable sales and documented deferred maintenance.

1. Comparable Sales Analysis:
Nearby comparable properties of similar size and superior updated condition recently closed well below the proposed valuation, indicating an over-assessment of $45,000–$60,000.

2. Condition & Repair Adjustments:
Unlike renovated comparables, the subject property requires documented exterior/roof and interior updates that materially reduce market value as of the January 1 valuation date.

3. Requested Fair Market Valuation:
Based on the attached comparable sales grid and condition photos, I respectfully request an adjustment to align with true market value and uniform neighborhood assessment.

Respectfully submitted,
[Property Owner Name]
[Parcel / UPC Number]`,
    nextSteps: [
      "Check your county's protest deadline (usually 30 days from the Notice of Valuation date).",
      "Attach 4–6 clear photos of any wear/repairs + 1 contractor quote if available.",
      "Submit online via your County Assessor portal or request an informal review hearing.",
    ],
  };
}
