import { ToolType } from "@/lib/analyzer";

export interface SeoGuide {
  slug: string;
  tool: ToolType;
  basePath: string;
  keywordTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  defaultState?: string;
  commonTraps: string[];
  faqs: { q: string; a: string }[];
}

export const SEO_GUIDES: SeoGuide[] = [
  // Medical Bill Programmatic SEO Pages
  {
    slug: "er-visit-upcoding",
    tool: "medical",
    basePath: "/medical-bill-auditor",
    keywordTitle: "ER Visit Upcoding Checker (CPT 99285) — Dispute High ER Bills",
    metaDescription:
      "Charged $2,000+ for an ER visit? Paste your itemized bill to check for CPT 99285 upcoding, duplicate X-rays, and generate a hospital dispute letter.",
    h1: "Check Your ER Bill for CPT 99285 Upcoding & Overcharges",
    intro:
      "Emergency departments routinely bill Level 5 severity (CPT 99285) for routine visits involving basic X-rays or IV fluids. Paste your itemized bill below to flag upcoding and generate a coding audit request.",
    commonTraps: [
      "CPT 99285 billed for non-life-threatening ER visits instead of 99283/99284",
      "Separate facility fee + physician fee billed on the same visit",
      "Duplicate radiology or lab CPT codes without repeat modifiers",
      "Unbundled OTC pain relievers ($95+ Tylenol/ibuprofen)",
    ],
    faqs: [
      {
        q: "How do I know if my ER visit was upcoded to CPT 99285?",
        a: "Request an itemized statement with CPT codes. Level 5 (99285) requires high-complexity medical decision-making or life-threatening stabilization—not a routine sprain, stitches, or basic imaging.",
      },
      {
        q: "Will disputing a hospital bill hurt my credit?",
        a: "Ask billing to place a formal 'dispute hold' while your coding audit is pending. Under current credit reporting rules, unpaid medical debt under $500 or under 1 year old is restricted from credit reports.",
      },
    ],
  },
  {
    slug: "out-of-network-surprise-bill",
    tool: "medical",
    basePath: "/medical-bill-auditor",
    keywordTitle: "No Surprises Act Bill Checker — Dispute Out-of-Network Medical Bills",
    metaDescription:
      "Got hit with an out-of-network ER, anesthesiologist, or radiologist bill? Audit your statement for federal No Surprises Act violations instantly.",
    h1: "Out-of-Network & Surprise Medical Bill Auditor",
    intro:
      "Under the federal No Surprises Act, you generally cannot be balance-billed by out-of-network ER providers or out-of-network specialists (like anesthesiologists) at an in-network hospital.",
    commonTraps: [
      "Out-of-network anesthesiologist or radiologist at an in-network facility",
      "Emergency stabilization billed at out-of-network rates",
      "Missing Good Faith Estimate for uninsured/self-pay patients ($400+ variance)",
    ],
    faqs: [
      {
        q: "What does the federal No Surprises Act cover?",
        a: "It protects patients from surprise balance bills for most emergency services and non-emergency care from out-of-network providers at in-network hospitals or surgical centers.",
      },
      {
        q: "What if I'm uninsured and my bill is way higher than quoted?",
        a: "If your final bill is at least $400 higher than your Good Faith Estimate, you can initiate the federal Patient-Provider Dispute Resolution (PPDR) process.",
      },
    ],
  },
  {
    slug: "mri-ct-scan-overcharge",
    tool: "medical",
    basePath: "/medical-bill-auditor",
    keywordTitle: "MRI & CT Scan Bill Overcharge Auditor — Compare Fair Cash Prices",
    metaDescription:
      "Hospital charged $3,500+ for an MRI or CT scan? Audit your imaging bill for duplicate contrast codes, facility markups, and generate a reduction letter.",
    h1: "MRI, CT Scan & Imaging Bill Overcharge Checker",
    intro:
      "Hospital-owned imaging centers often charge 5x–10x the cash rate of independent imaging centers—and frequently double-bill contrast dye or radiologist reading fees.",
    commonTraps: [
      "Duplicate CPT 70553/72148 imaging lines or improper contrast billing",
      "Hospital outpatient facility fees added to routine diagnostic scans",
      "Missing prompt-pay or cash-rate adjustment options",
    ],
    faqs: [
      {
        q: "Can I negotiate a hospital MRI bill after the scan?",
        a: "Yes. Request the CPT codes, compare against Medicare/fair market cash rates ($400–$750 typical), and request a prompt-pay settlement or financial assistance adjustment.",
      },
    ],
  },
  {
    slug: "ambulance-bill-dispute",
    tool: "medical",
    basePath: "/medical-bill-auditor",
    keywordTitle: "Ambulance Bill Dispute Generator — Check ALS vs BLS Overcharges",
    metaDescription:
      "Hit with a $1,800+ ground or air ambulance bill? Check for ALS/BLS upcoding, inflated mileage charges, and generate a dispute letter.",
    h1: "Ambulance Bill Overcharge & Mileage Auditor",
    intro:
      "Ground and air ambulance bills are among the most frequently overcharged medical statements—especially when basic transport (BLS) is coded as Advanced Life Support (ALS).",
    commonTraps: [
      "ALS Emergency (A0427) billed when only basic transport/vitals were provided (BLS A0429)",
      "Inflated loaded-mileage calculations (A0425)",
      "Unbundled oxygen or basic disposable supplies",
    ],
    faqs: [
      {
        q: "How can I lower a ground ambulance bill?",
        a: "Verify the exact mileage from pickup to hospital, request the run sheet to confirm whether ALS interventions actually occurred, and ask your insurer to reprocess under emergency benefits.",
      },
    ],
  },

  // Lease & Contract Programmatic SEO Pages
  {
    slug: "texas-residential-lease",
    tool: "lease",
    basePath: "/lease-red-flag-scanner",
    defaultState: "Texas",
    keywordTitle: "Texas Lease Agreement Red-Flag Checker — Free AI Lease Review",
    metaDescription:
      "Signing a Texas apartment or house lease? Scan your lease for illegal repair shifting, 30-day deposit rule violations, and auto-renewal traps.",
    h1: "Texas Residential Lease Red-Flag Scanner",
    intro:
      "Before signing a Texas residential lease, scan it for unlawful repair-shifting clauses, excessive late fees, and security deposit deductions that conflict with Texas Property Code Chapter 92.",
    commonTraps: [
      "Security deposit return windows exceeding Texas's 30-day statutory deadline",
      "Clauses attempting to waive landlord duty to repair health/safety conditions",
      "Automatic 12-month renewals buried with 60–90 day notice windows",
    ],
    faqs: [
      {
        q: "How long does a Texas landlord have to return a security deposit?",
        a: "Under Texas Property Code § 92.103, landlords generally have 30 days after surrender of the premises (once you provide a forwarding address) to refund the deposit or provide an itemized list of deductions.",
      },
    ],
  },
  {
    slug: "california-residential-lease",
    tool: "lease",
    basePath: "/lease-red-flag-scanner",
    defaultState: "California",
    keywordTitle: "California Lease Red-Flag Scanner — Check Illegal Clauses Free",
    metaDescription:
      "Scan your California rental agreement for AB 12 security deposit violations, illegal entry clauses, and rent-cap (AB 1482) red flags.",
    h1: "California Lease Agreement Red-Flag Scanner",
    intro:
      "California has strict tenant protections—including the 1-month security deposit cap (AB 12), 21-day deposit return rule, and 24-hour entry notice. Paste your lease to flag unenforceable terms.",
    commonTraps: [
      "Security deposits exceeding California's 1-month rent cap (AB 12)",
      "Non-refundable cleaning or pet fees disguised as deposits",
      "Landlord entry without 24-hour written notice",
    ],
    faqs: [
      {
        q: "Are non-refundable security deposits legal in California?",
        a: "No. Under California Civil Code § 1950.5, security deposits cannot be labeled non-refundable—landlords may only deduct documented, reasonable costs for unpaid rent, cleaning, or damage beyond normal wear.",
      },
    ],
  },
  {
    slug: "new-mexico-residential-lease",
    tool: "lease",
    basePath: "/lease-red-flag-scanner",
    defaultState: "New Mexico",
    keywordTitle: "New Mexico Lease Red-Flag Checker (Albuquerque & Santa Fe)",
    metaDescription:
      "Renting in Albuquerque, Rio Rancho, or Santa Fe? Check your New Mexico lease against the NM Uniform Owner-Resident Relations Act.",
    h1: "New Mexico Lease Agreement Red-Flag Scanner",
    intro:
      "Check your Albuquerque, Santa Fe, or Las Cruces lease for clauses that conflict with the New Mexico Uniform Owner-Resident Relations Act—including deposit caps and 24-hour entry notice.",
    commonTraps: [
      "Security deposits over 1 month's rent on leases under 1 year",
      "Deposit return timelines exceeding New Mexico's 30-day rule",
      "Late fees exceeding 10% of the monthly rent",
    ],
    faqs: [
      {
        q: "What is the maximum late fee allowed in New Mexico?",
        a: "Under New Mexico law (NMSA § 47-8-15), late fees generally cannot exceed 10% of the total rent payment for each rental period the resident is in default.",
      },
    ],
  },
  {
    slug: "florida-hoa-ccr-review",
    tool: "lease",
    basePath: "/lease-red-flag-scanner",
    defaultState: "Florida",
    keywordTitle: "Florida HOA & Condo CC&R Red-Flag Scanner — Check Rules Before Buying",
    metaDescription:
      "Buying in a Florida HOA or condo? Paste HOA rules, CC&Rs, or rental restrictions to catch special assessment traps, leasing bans, and fine clauses.",
    h1: "Florida HOA & Condo CC&R Red-Flag Scanner",
    intro:
      "HOA bylaws and CC&Rs often hide strict rental bans, pet weight limits, architectural approval fees, and uncapped special assessments. Paste key sections to uncover deal-breakers before closing.",
    commonTraps: [
      "Minimum lease terms or 1–2 year ownership wait periods before renting",
      "Uncapped special assessment or reserve-funding exposure",
      "Strict vehicle, work-truck, boat, or exterior modification bans",
    ],
    faqs: [
      {
        q: "What should I check first in HOA CC&Rs before buying?",
        a: "Focus on rental/Airbnb restrictions, special assessment history, reserve funding, pet/vehicle rules, and architectural review fees.",
      },
    ],
  },
  {
    slug: "commercial-lease-red-flags",
    tool: "lease",
    basePath: "/lease-red-flag-scanner",
    keywordTitle: "Commercial Lease Red-Flag Scanner (NNN, CAM & Personal Guarantee)",
    metaDescription:
      "Signing a retail, office, or warehouse lease? Scan for uncapped CAM charges, HVAC replacement liability, and personal guarantee traps.",
    h1: "Commercial & NNN Lease Red-Flag Scanner",
    intro:
      "Small-business commercial leases frequently hide uncapped CAM (Common Area Maintenance) pass-throughs, full HVAC replacement liability, and unlimited personal guarantees.",
    commonTraps: [
      "Uncapped annual CAM & property tax escalations",
      "Tenant responsible for full roof or HVAC unit replacement (not just routine maintenance)",
      "Unlimited personal guarantee with no 'good guy' or burn-off clause",
    ],
    faqs: [
      {
        q: "What is the biggest hidden cost in a NNN commercial lease?",
        a: "Uncapped CAM charges and capital expenditure pass-throughs (like parking lot repaving or roof replacement). Always negotiate an annual CAM cap (e.g., 3%–5% on controllable expenses).",
      },
    ],
  },

  // Property Tax Appeal Programmatic SEO Pages
  {
    slug: "texas-property-tax-protest",
    tool: "tax",
    basePath: "/property-tax-appeal",
    defaultState: "Texas",
    keywordTitle: "Texas Property Tax Protest Letter Generator (2026 Appraisal Appeal)",
    metaDescription:
      "County appraisal district hiked your Texas home value? Paste your Notice of Appraised Value & comps to build a ready-to-file ARB protest packet.",
    h1: "Texas Property Tax Protest & ARB Appeal Generator",
    intro:
      "Texas homeowners can protest both Market Value and Unequal Appraisal before May 15 (or 30 days after notice). Paste your appraisal notice and nearby comps to generate a ready-to-submit protest argument.",
    commonTraps: [
      "Appraisal District ignoring deferred maintenance (roof, foundation, older interior)",
      "Comparing your unrenovated home against flipped comps",
      "Missing the 10% Texas Homestead Assessment Cap",
    ],
    faqs: [
      {
        q: "When is the Texas property tax protest deadline?",
        a: "Typically May 15 or 30 days after the Appraisal District mails your Notice of Appraised Value—whichever is later.",
      },
    ],
  },
  {
    slug: "new-mexico-bernalillo-county",
    tool: "tax",
    basePath: "/property-tax-appeal",
    defaultState: "New Mexico (Bernalillo County)",
    keywordTitle: "New Mexico & Bernalillo County Property Tax Protest Generator",
    metaDescription:
      "Protesting your Albuquerque / Bernalillo County Notice of Value? Generate a clean valuation protest letter with comparable sales & condition deductions.",
    h1: "New Mexico & Bernalillo County Property Tax Protest Tool",
    intro:
      "New Mexico caps annual residential valuation increases at 3% unless ownership changed or major improvements were added. Check your Notice of Value and build a formal protest letter within the 30-day window.",
    commonTraps: [
      "Valuation jumped more than 3% without a sale or permitted remodel",
      "Incorrect square footage or bedroom/bath count on county records",
      "Stucco, roof, or evaporative-cooler wear not factored into market value",
    ],
    faqs: [
      {
        q: "How long do I have to protest my Bernalillo County property valuation?",
        a: "You generally have 30 days from the mailing date on your Notice of Value (typically mailed in early April) to file a protest with the County Assessor.",
      },
    ],
  },
  {
    slug: "california-prop-8-appeal",
    tool: "tax",
    basePath: "/property-tax-appeal",
    defaultState: "California",
    keywordTitle: "California Prop 8 Decline-in-Value Property Tax Appeal Generator",
    metaDescription:
      "Bought near the peak and your home's market value dipped below your assessed value? Generate a California Prop 8 Decline-in-Value appeal letter.",
    h1: "California Prop 8 Property Tax Appeal Generator",
    intro:
      "Under California Proposition 8, if your property's January 1 market value is lower than your factored Prop 13 base-year value, you can request a temporary property tax reduction.",
    commonTraps: [
      "Recent neighborhood sales closing below your assessed Prop 13 value",
      "Unaccounted deferred maintenance or insurance/fire-zone value impact",
    ],
    faqs: [
      {
        q: "What is a California Prop 8 appeal?",
        a: "Prop 8 allows county assessors to temporarily lower your assessed value to current market value when prices dip below your Prop 13 factored value.",
      },
    ],
  },
  {
    slug: "florida-property-tax-appeal",
    tool: "tax",
    basePath: "/property-tax-appeal",
    defaultState: "Florida",
    keywordTitle: "Florida TRIM Notice & Property Tax Appeal Generator",
    metaDescription:
      "Got your Florida TRIM notice in August? Check your Just Value against recent comps and generate a Value Adjustment Board (VAB) appeal packet.",
    h1: "Florida TRIM Notice & Property Tax Appeal Generator",
    intro:
      "Florida homeowners have 25 days after the August TRIM notice to petition the Value Adjustment Board (VAB). Paste your TRIM figures and comps to generate your appeal packet.",
    commonTraps: [
      "Save Our Homes (3% homestead cap) not properly applied",
      "Assessor Just Value ignoring hurricane/roof/insurance impact on local sales",
    ],
    faqs: [
      {
        q: "When is the deadline to appeal a Florida TRIM notice?",
        a: "Petitions to the Value Adjustment Board (VAB) are generally due 25 days after the mailing of the TRIM (Truth in Millage) notice.",
      },
    ],
  },
  {
    slug: "illinois-cook-county-appeal",
    tool: "tax",
    basePath: "/property-tax-appeal",
    defaultState: "Illinois (Cook County)",
    keywordTitle: "Cook County & Illinois Property Tax Appeal Letter Generator",
    metaDescription:
      "Appealing your Cook County reassessment? Paste your notice and neighborhood comps to build a uniformity & market-value appeal packet.",
    h1: "Cook County & Illinois Property Tax Appeal Generator",
    intro:
      "Cook County reassesses townships on a 3-year triennial cycle, often causing sudden 20%–40% jumps. Use comparable assessments and condition evidence to appeal during your township's 30-day window.",
    commonTraps: [
      "Lack of uniformity—similar homes on your block assessed at lower $/sq ft",
      "Incorrect building class, square footage, or basement finish data",
    ],
    faqs: [
      {
        q: "Can I appeal my Cook County property taxes myself?",
        a: "Yes. Homeowners can file directly online with the Cook County Assessor's Office and Board of Review without paying a contingency law firm 25%–33% of their savings.",
      },
    ],
  },

  // DIY Credit Repair Programmatic SEO Pages
  {
    slug: "collections-debt-validation-letter",
    tool: "credit",
    basePath: "/credit-repair-diy",
    keywordTitle: "Free FDCPA Debt Validation & Collections Dispute Letter Generator",
    metaDescription:
      "Got a collection on your credit report? Paste the account details to check for reporting errors and generate a compliant FDCPA § 809 debt validation letter.",
    h1: "DIY Collections & Debt Validation Letter Generator",
    intro:
      "Third-party debt collectors frequently report inaccurate balances, duplicate accounts, or re-aged dates. Paste your collection details below to generate an FDCPA § 809 validation + FCRA dispute letter.",
    commonTraps: [
      "Same collection reported twice by original creditor and debt buyer",
      "Re-aged Date of First Delinquency extending past the 7-year reporting limit",
      "Missing proof of chain-of-title or original signed agreement",
    ],
    faqs: [
      {
        q: "What is an FDCPA debt validation letter?",
        a: "Under FDCPA § 809(b), you can demand that a debt collector provide written verification of the debt, original creditor, and itemized balance before continuing collection activity.",
      },
    ],
  },
  {
    slug: "late-payment-goodwill-letter",
    tool: "credit",
    basePath: "/credit-repair-diy",
    keywordTitle: "Free Late Payment Goodwill Removal Letter Generator (AI DIY)",
    metaDescription:
      "Have a single 30-day late payment hurting your credit score? Generate a polite, persuasive Goodwill Adjustment letter tailored to your lender in 30 seconds.",
    h1: "Late Payment Goodwill Adjustment Letter Generator",
    intro:
      "If you have an otherwise strong payment history and missed one payment due to an autopay hiccup or hardship, a well-written Goodwill Adjustment letter to the lender can often get the late mark removed.",
    commonTraps: [
      "Reporting a 30-day late mark when payment was made within the grace period",
      "Isolated late mark dragging down an otherwise 99% on-time history",
      "Sending generic templates instead of a polite, specific goodwill request",
    ],
    faqs: [
      {
        q: "Do goodwill letters actually work for late payments?",
        a: "Lenders aren't legally required to grant them, but many card issuers and auto lenders remove isolated 30-day late marks as a customer-retention gesture when asked politely.",
      },
    ],
  },
  {
    slug: "medical-collections-dispute",
    tool: "credit",
    basePath: "/credit-repair-diy",
    keywordTitle: "Medical Collections Credit Dispute Generator (Under $500 & Paid Rule)",
    metaDescription:
      "Paid medical debt or medical collections under $500 still showing on your credit report? Generate an instant FCRA deletion dispute letter.",
    h1: "Medical Collections Credit Report Dispute Generator",
    intro:
      "Experian, Equifax, and TransUnion removed paid medical collections and unpaid medical collections under $500 from credit reporting—yet thousands still show up by mistake. Scan and dispute them in 30 seconds.",
    commonTraps: [
      "Unpaid medical collections under $500 still appearing on your file",
      "Paid-in-full medical collections not deleted after settlement",
      "Medical bills reported before the 1-year waiting period expired",
    ],
    faqs: [
      {
        q: "Can medical collections under $500 appear on my credit report?",
        a: "Under current nationwide bureau policies (Experian, Equifax, TransUnion), unpaid medical collections under $500 and all paid medical collections are excluded from credit reports.",
      },
    ],
  },
  {
    slug: "hard-inquiry-removal-letter",
    tool: "credit",
    basePath: "/credit-repair-diy",
    keywordTitle: "Unauthorized Hard Inquiry Dispute Letter Generator (FCRA § 604)",
    metaDescription:
      "Spot an unrecognized hard credit pull from a car dealer or lender? Generate an FCRA § 604 permissible-purpose dispute letter in seconds.",
    h1: "Unauthorized Hard Inquiry Dispute Letter Generator",
    intro:
      "Dealerships and lenders sometimes shotgun your credit across 8+ banks without clear authorization. Challenge unrecognized hard inquiries under FCRA § 604 permissible-purpose rules.",
    commonTraps: [
      "Unrecognized auto-dealer or third-party lender pulls you never authorized",
      "Duplicate inquiries pulled outside the 14–45 day rate-shopping window",
    ],
    faqs: [
      {
        q: "Can I remove a hard inquiry I didn't authorize?",
        a: "Yes. Under FCRA § 604, any creditor pulling a hard inquiry must have permissible purpose. You can dispute unauthorized pulls directly with the bureau reporting them.",
      },
    ],
  },
  {
    slug: "experian-equifax-transunion-dispute",
    tool: "credit",
    basePath: "/credit-repair-diy",
    keywordTitle: "DIY Experian, Equifax & TransUnion Dispute Letter Generator (FCRA § 611)",
    metaDescription:
      "Skip $129/month credit repair agencies. Generate custom FCRA § 611 dispute letters for Experian, Equifax & TransUnion free—or add 1-on-1 guided assistance.",
    h1: "DIY 3-Bureau Credit Report Dispute Generator (FCRA § 611)",
    intro:
      "You have the legal right under the Fair Credit Reporting Act to dispute any inaccurate, incomplete, or unverifiable item yourself—without paying $129/month to a credit repair agency.",
    commonTraps: [
      "Mismatched balances, account statuses, or open dates across the 3 bureaus",
      "Closed accounts still reporting an active balance or late status",
      "Outdated personal info, wrong addresses, or mixed-file accounts",
    ],
    faqs: [
      {
        q: "How long do Experian, Equifax, and TransUnion have to respond?",
        a: "Under FCRA § 611, credit bureaus generally have 30 days (up to 45 days if you submit additional info) to investigate your dispute and respond in writing.",
      },
    ],
  },
];

export function getGuidesByTool(tool: ToolType) {
  return SEO_GUIDES.filter((g) => g.tool === tool);
}

export function getGuide(tool: ToolType, slug: string) {
  return SEO_GUIDES.find((g) => g.tool === tool && g.slug === slug);
}
