import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { runFallbackAnalysis, ToolType, AnalysisResult } from "@/lib/analyzer";

const SYSTEM_PROMPTS: Record<ToolType, string> = {
  medical: `You are an expert medical billing advocate and certified professional coder (CPC). Analyze the provided medical bill or EOB text (or image). Identify duplicate charges, upcoding (e.g. ER level 99285), unbundled supplies, extreme OTC markups, No Surprises Act protections, and charity care / prompt-pay opportunities. Draft a clear, firm, polite formal billing dispute letter. Note: provide informational guidance, not legal or medical advice.`,
  lease: `You are a consumer-protective real estate and contract reviewer. Analyze the provided lease, HOA CC&Rs, or contract text. Flag predatory auto-renewals, illegal repair cost-shifting, improper landlord entry clauses, excessive fees, and one-sided liability waivers. Draft a polite, practical counter-offer email requesting fair redlines. Note: provide informational guidance, not legal advice.`,
  tax: `You are an experienced property tax protest consultant. Analyze the provided valuation notice, comparable sales, and property condition notes. Calculate over-assessment arguments, condition deductions, and homestead cap checks, and draft a concise, professional county property tax protest letter. Note: provide informational guidance, not legal/tax advice.`,
  credit: `You are a knowledgeable DIY consumer credit-dispute specialist familiar with the Fair Credit Reporting Act (FCRA 15 U.S.C. § 1681i), FDCPA § 809 debt validation, medical-debt reporting rules, goodwill letters, and unauthorized hard inquiries. Analyze the provided credit report excerpt, flag inaccurate/unverified/non-compliant items, and draft a clear, firm, legally compliant DIY bureau dispute letter. Never promise guaranteed score increases or advise disputing accurate information fraudulently; state that this is informational DIY guidance, not legal advice.`,
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const tool = body.tool as ToolType;
    const text = String(body.text || "").trim();
    const contextMeta = (body.meta || {}) as Record<string, string>;

    if (!["medical", "lease", "tax", "credit"].includes(tool)) {
      return NextResponse.json({ error: "Invalid tool type" }, { status: 400 });
    }
    if (!text || text.length < 15) {
      return NextResponse.json(
        { error: "Please paste at least a few lines of your document (or load the sample)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      const fallback = runFallbackAnalysis(tool, text, contextMeta);
      return NextResponse.json(fallback);
    }

    const ai = new GoogleGenAI({ apiKey });
    const metaLine = Object.entries(contextMeta)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" | ");

    const prompt = `${SYSTEM_PROMPTS[tool]}

Additional Context: ${metaLine || "None"}

Document to Analyze:
"""
${text.slice(0, 30000)}
"""

Return a strict JSON object with:
- summary (2-sentence executive takeaway)
- scoreLabel (e.g., "Overcharge Risk", "Contract Risk Score", or "Appeal Strength")
- scoreValue (e.g., "High (84/100)")
- estimatedImpact (e.g., "$1,450 – $2,950 potential savings")
- findings (array of 3 to 5 objects, each with severity: "high"|"medium"|"low", title, explanation, estimatedSavings, action)
- lockedPreviewTitle (title of the generated dispute/redline/protest letter)
- disputeDocument (complete, ready-to-send letter/email with bracketed placeholders)
- nextSteps (array of 3 concrete action items)`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            scoreLabel: { type: Type.STRING },
            scoreValue: { type: Type.STRING },
            estimatedImpact: { type: Type.STRING },
            findings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  severity: { type: Type.STRING },
                  title: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  estimatedSavings: { type: Type.STRING },
                  action: { type: Type.STRING },
                },
                required: ["severity", "title", "explanation", "action"],
              },
            },
            lockedPreviewTitle: { type: Type.STRING },
            disputeDocument: { type: Type.STRING },
            nextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            "summary",
            "scoreLabel",
            "scoreValue",
            "estimatedImpact",
            "findings",
            "lockedPreviewTitle",
            "disputeDocument",
            "nextSteps",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}") as Omit<AnalysisResult, "mode">;
    return NextResponse.json({
      ...parsed,
      mode: "gemini-live",
    } satisfies AnalysisResult);
  } catch (err) {
    console.error("Analyze API error:", err);
    return NextResponse.json(
      { error: "Unable to analyze right now. Please try again." },
      { status: 500 }
    );
  }
}
