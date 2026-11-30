"use client";

import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
import {
  BillingCycle,
  SubscriptionPlanTier,
} from "@/lib/corporateData";
import {
  Check,
  CreditCard,
  ShieldCheck,
  Loader2,
  Lock,
} from "@/components/ui/Icons";

interface PlanCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: SubscriptionPlanTier | null;
  billingCycle: BillingCycle;
  onConfirmPayment: (plan: SubscriptionPlanTier, cycle: BillingCycle, totalWithGst: number) => void;
}

export default function PlanCheckoutModal({
  isOpen,
  onClose,
  plan,
  billingCycle,
  onConfirmPayment,
}: PlanCheckoutModalProps) {
  const [step, setStep] = useState<"review" | "processing" | "success">("review");
  const [cardName, setCardName] = useState("Kiruthika R");
  const [cardNumber, setCardNumber] = useState("4532 •••• •••• 8821");
  const [expiry, setExpiry] = useState("09/29");
  const [cvv, setCvv] = useState("428");

  useEffect(() => {
    if (isOpen) {
      setStep("review");
    }
  }, [isOpen, plan?.id, billingCycle]);

  if (!plan) return null;

  const isEnterprise = plan.id === "enterprise";
  const isFree = plan.id === "basic";
  const basePrice =
    billingCycle === "annual" ? plan.annualPrice ?? 0 : plan.monthlyPrice ?? 0;
  const gstAmount = Math.round(basePrice * 0.18);
  const totalAmount = basePrice + gstAmount;

  const protocols = [
    { label: "Active Job & Project Limit (Combined)", value: `${plan.activePostLimit}` },
    { label: "Project Posting", value: plan.projectPostingAllowed ? "Allowed" : "Not Included" },
    { label: "Applications / Month", value: `${plan.applicationsPerMonth.toLocaleString("en-IN")}` },
    { label: "Contact Credits / Month", value: `${plan.contactCreditsPerMonth}` },
    { label: "Candidate Profile Viewing", value: plan.candidateProfileViewing },
    { label: "Candidate Search & Filtering", value: `${plan.candidateSearch} / ${plan.applicantFiltering}` },
    { label: "Hiring Analytics & Reports", value: `${plan.hiringAnalytics} • Reports: ${plan.downloadableReports}` },
    { label: "Customer Support", value: plan.customerSupport },
  ];

  const handlePayAndActivate = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => {
      onConfirmPayment(plan, billingCycle, totalAmount);
      setStep("success");
    }, 900);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={step === "processing" ? () => {} : onClose}
      title={
        step === "success"
          ? "Plan Activated"
          : `${plan.name} Plan — Protocols & Checkout`
      }
      maxWidth="max-w-2xl"
    >
      {step === "review" && (
        <form onSubmit={handlePayAndActivate} className="space-y-5">
          {/* Plan Protocols Summary */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6]">
                  Plan Protocols &amp; Quotas
                </p>
                <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                  CounselCore {plan.name} ({billingCycle === "annual" ? "Annual" : "Monthly"})
                </p>
              </div>
              {billingCycle === "annual" && !isFree && !isEnterprise && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                  2 Months Free Included
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {protocols.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-100 text-xs"
                >
                  <span className="text-slate-500 font-medium">{item.label}</span>
                  <span className="font-extrabold text-slate-900 shrink-0">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Breakdown */}
          {!isEnterprise && (
            <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/40 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 font-medium">
                <span>
                  {plan.name} Plan ({billingCycle === "annual" ? "12 Months" : "1 Month"})
                </span>
                <span className="font-bold text-slate-900">
                  ₹{basePrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 font-medium">
                <span>GST (18% Additional)</span>
                <span className="font-bold text-slate-900">
                  ₹{gstAmount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-blue-200/70 text-sm font-black text-slate-900">
                <span>Total Payable</span>
                <span className="text-[#0055F6]">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>
          )}

          {/* Dummy Payment Card Form (for paid plans) */}
          {!isFree && !isEnterprise && (
            <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                  <CreditCard className="w-4 h-4 text-[#0055F6]" />
                  <span>Payment Card Details (Demo Checkout)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <Lock className="w-3 h-3" /> 256-bit Encrypted
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0055F6]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#0055F6]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#0055F6]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#0055F6]"
                  />
                </div>
              </div>
            </div>
          )}

          {isEnterprise && (
            <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/50 text-xs text-slate-700 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0055F6] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Enterprise Custom Provisioning</p>
                <p className="mt-0.5 leading-relaxed">
                  Custom pricing &amp; multi-user SSO are tailored for your organization. Click below to activate Enterprise Demo Mode &amp; test all 30-post / 300-credit limits immediately.
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 transition-all"
            >
              {isFree
                ? "Switch to Basic (Free)"
                : isEnterprise
                ? "Activate Enterprise Demo"
                : `Pay ₹${totalAmount.toLocaleString("en-IN")} & Activate`}
            </button>
          </div>
        </form>
      )}

      {step === "processing" && (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
          <Loader2 className="w-10 h-10 text-[#0055F6] animate-spin" />
          <div>
            <p className="text-base font-extrabold text-slate-900">
              Processing Payment &amp; Provisioning Protocols...
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Applying {plan.name} plan limits to your Corporate Portal
            </p>
          </div>
        </div>
      )}

      {step === "success" && (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-5 animate-in zoom-in-95 duration-300">
          {/* Blue Tick Animation */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 rounded-full bg-blue-500/15 animate-ping" />
            <div className="relative w-20 h-20 rounded-full bg-[#0055F6] flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-black text-slate-900">
              {plan.name} Plan Activated!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Your organization is now running on the <strong>{plan.name}</strong> model.{" "}
              {!isFree && !isEnterprise && "Your Tax Invoice has been added to Billing History."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-8 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition-all"
          >
            Continue to Portal
          </button>
        </div>
      )}
    </Modal>
  );
}
