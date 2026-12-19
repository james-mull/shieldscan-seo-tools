"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles, UserCheck, ShieldCheck, Send, Mail } from "lucide-react";

const BUREAUS = [
  {
    name: "Experian Dispute Dept.",
    address: "P.O. Box 4500, Allen, TX 75013",
  },
  {
    name: "Equifax Information Services",
    address: "P.O. Box 740256, Atlanta, GA 30374-0256",
  },
  {
    name: "TransUnion Consumer Solutions",
    address: "P.O. Box 2000, Chester, PA 19016",
  },
];

const DIY_CHECKLIST = [
  "Pull all 3 official free reports at AnnualCreditReport.com",
  "Highlight inaccurate balances, duplicate collections, or medical debt under $500",
  "Print & sign your custom FCRA § 611 letter (attach Photo ID + Utility Bill)",
  "Mail via USPS Certified Mail (keep receipt to track the 30-day legal deadline)",
  "Review bureau results on Day 35 — escalate any unverified items in Round 2",
];

export function CreditAssistUpsell() {
  const diyCheckout = process.env.NEXT_PUBLIC_STRIPE_CREDIT_DIY_URL || "";
  const assistCheckout = process.env.NEXT_PUBLIC_STRIPE_CREDIT_ASSIST_URL || "";

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [goal, setGoal] = useState("Collections / Medical Debt Removal");
  const [sent, setSent] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  function toggleStep(idx: number) {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  }

  async function handleAssistRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    try {
      await fetch("https://formsubmit.co/ajax/jamesmullinaux89@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Guided Credit Repair Assistance Lead: ${name}`,
          _template: "table",
          Name: name,
          PhoneOrEmail: contact,
          PrimaryGoal: goal,
          Package: "Guided 1-on-1 Credit Assistance ($149 Upgrade)",
        }),
      });
    } catch {
      // ignore network errors
    }
    setSent(true);
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
          <Sparkles className="w-3.5 h-3.5" />
          DIY Software — Or Add 1-on-1 Guided Assistance
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Do It Yourself For Free, Or Upgrade When You Want Extra Help
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400">
          Skip \$129/month credit repair subscriptions. Start DIY right above—or add our 1-on-1 Guided Review &amp; Sequencing upgrade anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {/* Tier 1: Free DIY */}
        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase text-zinc-400">Self-Serve</div>
              <h3 className="text-xl font-extrabold text-white mt-1">Free DIY Scanner</h3>
              <div className="text-3xl font-black text-white mt-2">$0</div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
              {[
                "Instant AI scan of negative credit items",
                "Flags medical under-$500, duplicates & inquiry errors",
                "Basic FCRA § 611 bureau dispute letter",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#top"
            className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition"
          >
            Use Free Tool Above ↑
          </a>
        </div>

        {/* Tier 2: DIY Pro Kit */}
        <div className="rounded-3xl bg-zinc-900 border border-emerald-500/40 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase text-emerald-400">Most Popular DIY</div>
              <h3 className="text-xl font-extrabold text-white mt-1">DIY 3-Bureau Dispute Kit</h3>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-3xl font-black text-white">$29</span>
                <span className="text-xs text-zinc-400">one-time</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-200">
              {[
                "Custom letters for Experian, Equifax & TransUnion",
                "FDCPA § 809 debt validation + Goodwill templates",
                "Round 2 & Round 3 escalation letters (if unverified)",
                "Certified Mail checklist & 30-day response tracker",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          {diyCheckout ? (
            <a
              href={diyCheckout}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs transition"
            >
              Get DIY 3-Bureau Kit ($29)
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setGoal("DIY 3-Bureau Dispute Kit ($29)");
                setShowForm(true);
              }}
              className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs transition cursor-pointer"
            >
              Get DIY 3-Bureau Kit ($29)
            </button>
          )}
        </div>

        {/* Tier 3: Guided 1-on-1 Assistance */}
        <div className="rounded-3xl bg-zinc-900 border-2 border-amber-400 p-6 flex flex-col justify-between gap-6 relative shadow-2xl shadow-amber-400/10">
          <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-amber-400 text-zinc-950 text-[10px] font-black uppercase">
            Hands-On Upgrade
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase text-amber-400 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5" />
                Guided 1-on-1 Assistance
              </div>
              <h3 className="text-xl font-extrabold text-white mt-1">
                Expert Review &amp; Dispute Strategy
              </h3>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-3xl font-black text-white">+$149</span>
                <span className="text-xs text-zinc-400">one-time upgrade</span>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-100">
              {[
                "Everything in the DIY 3-Bureau Kit",
                "Human line-by-line review of your 3-bureau report",
                "Custom Round 1 → Round 3 dispute order & priority plan",
                "Personalized bureau + collector letters prepared for you to mail",
                "Direct email/text Q&A during your 30-day review window",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {assistCheckout ? (
            <a
              href={assistCheckout}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs transition"
            >
              Add Guided Assistance ($149)
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setGoal("Guided 1-on-1 Credit Assistance ($149)");
                setShowForm(true);
              }}
              className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs transition cursor-pointer"
            >
              Request Guided Assistance ($149)
            </button>
          )}
        </div>
      </div>

      {/* Inline Assistance Request Form */}
      {showForm && (
        <div className="max-w-lg mx-auto rounded-3xl bg-zinc-900 border border-amber-400/40 p-6 space-y-4">
          {sent ? (
            <div className="text-center py-4 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="font-extrabold text-white text-base">
                Request received!
              </div>
              <p className="text-xs text-zinc-400">
                We&apos;ll reach out to {contact} shortly with your next steps and secure onboarding link.
              </p>
            </div>
          ) : (
            <form onSubmit={handleAssistRequest} className="space-y-3">
              <div className="font-extrabold text-white text-base">
                Request {goal}
              </div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
              />
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Best Email or Cell Phone"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Request
              </button>
            </form>
          )}
        </div>
      )}

      {/* Official 3-Bureau Mailing Addresses & Interactive 30-Day Checklist */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Mail className="w-4 h-4" />
            Official 3-Bureau Certified Mail Addresses
          </div>
          <div className="space-y-2.5">
            {BUREAUS.map((b) => (
              <div
                key={b.name}
                className="rounded-xl bg-zinc-950 border border-zinc-800 p-3.5"
              >
                <div className="font-bold text-xs sm:text-sm text-white">{b.name}</div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">{b.address}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Interactive DIY 30-Day Dispute Tracker
            </span>
            <span className="text-xs font-bold text-zinc-400">
              {checkedSteps.length}/{DIY_CHECKLIST.length} Done
            </span>
          </div>
          <div className="space-y-2">
            {DIY_CHECKLIST.map((step, idx) => {
              const done = checkedSteps.includes(idx);
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className={`w-full text-left flex items-start gap-2.5 p-3 rounded-xl border text-xs transition cursor-pointer ${
                    done
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200 line-through"
                      : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      done ? "text-emerald-400" : "text-zinc-600"
                    }`}
                  />
                  <span>{step}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Consumer Rights & Compliance Notice */}
      <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-4 text-[11px] text-zinc-400 flex items-start gap-2.5 leading-relaxed">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          <strong className="text-zinc-200">Consumer Rights Disclosure:</strong> ShieldScan AI provides self-help DIY software and educational dispute guidance—not legal advice. You have the right to obtain free credit reports at AnnualCreditReport.com and dispute inaccurate information directly with Experian, Equifax, and TransUnion at no cost. Accurate, verifiable negative items cannot be legally removed, and no specific credit score increase is guaranteed.
        </span>
      </div>
    </section>
  );
}
