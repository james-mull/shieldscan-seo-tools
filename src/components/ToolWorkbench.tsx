"use client";

import React, { useState } from "react";
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  FileText,
  Lock,
  Upload,
  Loader2,
  ShieldAlert,
  Printer,
  Download,
} from "lucide-react";
import { AnalysisResult, SAMPLE_INPUTS, ToolType } from "@/lib/analyzer";

interface ToolWorkbenchProps {
  tool: ToolType;
  placeholder: string;
  ctaLabel: string;
  unlockPrice: string;
  stripeEnvUrl?: string;
  defaultState?: string;
  showStateField?: boolean;
}

export function ToolWorkbench({
  tool,
  placeholder,
  ctaLabel,
  unlockPrice,
  stripeEnvUrl,
  defaultState = "",
  showStateField = false,
}: ToolWorkbenchProps) {
  const [text, setText] = useState("");
  const [stateName, setStateName] = useState(defaultState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  const sample = SAMPLE_INPUTS[tool];

  async function handleAnalyze(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!text.trim()) {
      setError("Paste your document text below or click 'Load Sample' to test it.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool,
          text,
          meta: stateName ? { state: stateName } : {},
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Analysis failed. Please try again.");
      } else {
        setResult(data as AnalysisResult);
      }
    } catch {
      setError("Network error while analyzing. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setText(reader.result);
        setError(null);
      }
    };
    reader.readAsText(file);
  }

  async function handleCopyLetter() {
    if (!result?.disputeDocument) return;
    await navigator.clipboard.writeText(result.disputeDocument);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePrintLetter() {
    if (!result?.disputeDocument) return;
    const win = window.open("", "_blank", "width=760,height=920");
    if (!win) return;
    const safeTitle = (result.lockedPreviewTitle || "Formal Dispute Letter").replace(/</g, "&lt;");
    const safeBody = result.disputeDocument.replace(/</g, "&lt;");
    win.document.write(`<!doctype html><html><head><title>${safeTitle}</title>
      <style>
        body{font-family:Georgia, 'Times New Roman', serif;color:#111;max-width:700px;margin:48px auto;padding:0 28px;line-height:1.65;font-size:14px;}
        pre{font-family:Georgia, 'Times New Roman', serif;white-space:pre-wrap;margin:0;}
        @media print{body{margin:24px auto;}}
      </style></head><body><pre>${safeBody}</pre>
      <script>window.onload=()=>{setTimeout(()=>window.print(),250);}</script></body></html>`);
    win.document.close();
  }

  function handleDownloadTxt() {
    if (!result?.disputeDocument) return;
    const blob = new Blob([result.disputeDocument], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shieldscan-${tool}-letter.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAnalyze}
        className="rounded-3xl bg-zinc-900 border border-zinc-800 p-5 sm:p-7 space-y-4 shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="w-4 h-4" />
            Free Instant AI Scan • No Account Required
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setText(sample.text);
                setError(null);
              }}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-300 transition cursor-pointer"
            >
              Load {sample.label}
            </button>
            <label className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition cursor-pointer inline-flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              Upload .txt
              <input
                type="file"
                accept=".txt,.csv,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {showStateField && (
          <input
            type="text"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            placeholder="State or County (e.g., Texas, New Mexico / Bernalillo County, California)"
            className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        )}

        <textarea
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 placeholder:text-zinc-500 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-semibold">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-zinc-500">
            Privacy first: documents are analyzed on-demand and never sold. Informational audit only, not legal/medical advice.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-zinc-950 font-extrabold text-sm transition cursor-pointer shrink-0 shadow-lg shadow-emerald-500/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Scanning Document...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {ctaLabel}
              </>
            )}
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* Top Metrics */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                {result.scoreLabel}
              </div>
              <div className="text-2xl font-black text-amber-400 mt-1">
                {result.scoreValue}
              </div>
            </div>
            <div className="rounded-2xl bg-zinc-900 border border-emerald-500/30 p-5 sm:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Estimated Financial Impact
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                  {result.mode === "gemini-live" ? "Gemini 2.5 Live" : "Instant Preview"}
                </span>
              </div>
              <div className="text-2xl font-black text-white mt-1">
                {result.estimatedImpact}
              </div>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                {result.summary}
              </p>
            </div>
          </div>

          {/* Findings */}
          <div className="space-y-3">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              Issues &amp; Savings Opportunities Found ({result.findings.length})
            </h3>
            <div className="grid gap-3">
              {result.findings.map((f, idx) => (
                <div
                  key={`${f.title}-${idx}`}
                  className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                          f.severity === "high"
                            ? "bg-red-500/20 text-red-300 border border-red-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {f.severity} priority
                      </span>
                      <h4 className="font-bold text-sm sm:text-base text-white">
                        {f.title}
                      </h4>
                    </div>
                    {f.estimatedSavings && (
                      <span className="text-xs font-extrabold text-emerald-400">
                        {f.estimatedSavings}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {f.explanation}
                  </p>
                  <div className="pt-2 border-t border-zinc-800/80 text-xs text-zinc-200 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Recommended Action:</strong> {f.action}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Generated Action Letter / Unlock Box */}
          <div className="rounded-3xl bg-zinc-900 border border-emerald-500/30 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  {result.lockedPreviewTitle}
                </h3>
              </div>
              {!stripeEnvUrl && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLetter}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Letter
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintLetter}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .TXT
                  </button>
                </div>
              )}
            </div>

            {stripeEnvUrl ? (
              <div className="relative rounded-2xl bg-zinc-950 border border-zinc-800 p-5 overflow-hidden">
                <pre className="text-xs text-zinc-300 font-mono whitespace-pre-wrap blur-[3px] select-none max-h-48 overflow-hidden">
                  {result.disputeDocument}
                </pre>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-transparent flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <Lock className="w-6 h-6 text-amber-400" />
                  <div className="font-extrabold text-white text-base">
                    Unlock Full Custom Dispute Packet &amp; Script ({unlockPrice})
                  </div>
                  <p className="text-xs text-zinc-400 max-w-md">
                    Get the complete, personalized dispute letter, line-by-line talking points, and printable PDF checklist—one-time payment, no subscription.
                  </p>
                  <a
                    href={stripeEnvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-sm transition shadow-lg"
                  >
                    Unlock Full Packet — {unlockPrice}
                  </a>
                </div>
              </div>
            ) : (
              <pre className="rounded-2xl bg-zinc-950 border border-zinc-800 p-5 text-xs sm:text-sm text-zinc-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {result.disputeDocument}
              </pre>
            )}

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Your 3-Step Action Plan
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-200">
                {result.nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
