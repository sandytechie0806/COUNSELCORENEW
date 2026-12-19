"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/common/Modal";
import {
  BillingCycle,
  EnterpriseCustomConfig,
  SubscriptionPlanTier,
} from "@/lib/corporateData";
import {
  Check,
  X,
  CreditCard,
  ShieldCheck,
  Lock,
  ArrowRight,
  ArrowLeft,
} from "@/components/ui/Icons";
import PaymentSuccessCelebration from "@/components/corporate/PaymentSuccessCelebration";
import { ModalBodySkeleton } from "@/components/ui/skeleton";
import Button from "@/components/ui/Button";
import { ACTION_MS, getLatencyMs } from "@/lib/loading";

interface PlanCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: SubscriptionPlanTier | null;
  billingCycle: BillingCycle;
  onConfirmPayment: (
    plan: SubscriptionPlanTier,
    cycle: BillingCycle,
    totalWithGst: number,
    customConfig?: EnterpriseCustomConfig
  ) => void;
}

export default function PlanCheckoutModal({
  isOpen,
  onClose,
  plan,
  billingCycle,
  onConfirmPayment,
}: PlanCheckoutModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<"protocols" | "payment" | "processing" | "success">("protocols");
  const [cardName, setCardName] = useState("Kiruthika R");
  const [cardNumber, setCardNumber] = useState("4532 •••• •••• 8821");
  const [expiry, setExpiry] = useState("09/29");
  const [cvv, setCvv] = useState("428");

  // Enterprise Custom Plan Builder state
  const [entCycle, setEntCycle] = useState<BillingCycle>(billingCycle);
  const [entActivePosts, setEntActivePosts] = useState(30);
  const [entApps, setEntApps] = useState(2000);
  const [entCredits, setEntCredits] = useState(300);
  const [entApi, setEntApi] = useState(false);
  const [entSupport, setEntSupport] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setStep("protocols");
      setEntCycle(billingCycle);
    }
  }, [isOpen, plan?.id, billingCycle]);

  if (!plan) return null;

  const isEnterprise = plan.id === "enterprise";
  const isFree = plan.id === "basic";
  const basePrice =
    billingCycle === "annual" ? plan.annualPrice ?? 0 : plan.monthlyPrice ?? 0;
  const gstAmount = Math.round(basePrice * 0.18);
  const totalAmount = basePrice + gstAmount;

  const protocols: { label: string; value: string | boolean }[] = [
    {
      label: "Monthly Price",
      value: plan.monthlyPrice === null ? "Custom" : plan.monthlyPrice === 0 ? "Free" : `₹${plan.monthlyPrice.toLocaleString("en-IN")}`,
    },
    {
      label: "Yearly Price (2 Months Free)",
      value: plan.annualPrice === null ? "Custom" : plan.annualPrice === 0 ? "Free" : `₹${plan.annualPrice.toLocaleString("en-IN")}`,
    },
    { label: "Active Job & Project Limit (Combined)", value: `${plan.activePostLimit}` },
    { label: "Project Posting", value: plan.projectPostingAllowed },
    { label: "Applications / Month", value: `${plan.applicationsPerMonth.toLocaleString("en-IN")}` },
    { label: "Contact Credits / Month", value: `${plan.contactCreditsPerMonth}` },
    { label: "Company Users", value: plan.companyUsers },
    { label: "Candidate Profile Viewing", value: plan.candidateProfileViewing },
    { label: "Candidate Search", value: plan.candidateSearch },
    { label: "Applicant Filtering", value: plan.applicantFiltering },
    { label: "Candidate Shortlisting", value: plan.candidateShortlisting },
    { label: "Hiring Analytics", value: plan.hiringAnalytics },
    { label: "Downloadable Reports", value: plan.downloadableReports === "None" ? false : plan.downloadableReports === "Full" ? true : plan.downloadableReports },
    { label: "Featured Listings", value: plan.featuredListings === "None" ? false : plan.featuredListings },
    { label: "API Integration", value: plan.apiIntegration === "None" ? false : plan.apiIntegration },
    { label: "Customer Support", value: plan.customerSupport },
  ];

  const handleCompleteActivation = () => {
    setStep("processing");
    const customConfig: EnterpriseCustomConfig | undefined = isEnterprise
      ? {
          activePostLimit: Math.max(10, Number(entActivePosts) || 30),
          applicationsPerMonth: Math.max(500, Number(entApps) || 2000),
          contactCreditsPerMonth: Math.max(50, Number(entCredits) || 300),
          companyUsers: 1,
          apiIntegration: entApi,
          dedicatedSupport: entSupport,
        }
      : undefined;

    setTimeout(() => {
      onConfirmPayment(
        plan,
        isEnterprise ? entCycle : billingCycle,
        totalAmount,
        customConfig
      );
      setStep("success");
    }, getLatencyMs(ACTION_MS));
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCompleteActivation();
  };

  return (
    <>
      {step === "success" ? (
        <PaymentSuccessCelebration
          isOpen={isOpen}
          onContinue={() => {
            onClose();
            router.push("/corporate/subscriptions");
          }}
          planName={plan.name}
          heading={isEnterprise ? "Custom Request Successfully Forwarded!" : undefined}
          description={
            isEnterprise
              ? "Your custom enterprise requirements have been sent. Please wait for the quotation from our team."
              : undefined
          }
        />
      ) : (
        <Modal
          isOpen={isOpen}
          onClose={step === "processing" ? () => {} : onClose}
          title={
            isEnterprise
              ? "Enterprise - Customize Your Plan"
              : step === "payment"
              ? `Complete Payment - ${plan.name} Plan`
              : `${plan.name} Plan - Protocol Details`
          }
          maxWidth="max-w-2xl"
        >
      {/* STEP 1A: Enterprise Custom Plan Builder (in CounselCore UI style) */}
      {step === "protocols" && isEnterprise && (
        <div className="space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900">
              Build Your Enterprise Plan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize your subscription limits and enterprise features based on your organization&apos;s hiring scale.
            </p>
          </div>

          {/* 4 Numeric Quota Inputs */}
          <div className="rounded-2xl border border-slate-200/80 divide-y divide-slate-100 bg-white">
            {[
              {
                label: "Active Job & Project Listings",
                hint: "Combined live openings",
                value: entActivePosts,
                min: 10,
                onChange: setEntActivePosts,
              },
              {
                label: "Monthly Applications",
                hint: "Applicant intake capacity",
                value: entApps,
                min: 500,
                onChange: setEntApps,
              },
              {
                label: "Monthly Contact Credits",
                hint: "Direct practitioner unlocks",
                value: entCredits,
                min: 50,
                onChange: setEntCredits,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800">{row.label}</p>
                  <p className="text-[11px] text-slate-400">{row.hint}</p>
                </div>
                <input
                  type="number"
                  min={row.min}
                  value={row.value}
                  onChange={(e) => row.onChange(Number(e.target.value))}
                  className="w-24 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-center text-xs sm:text-sm font-extrabold text-slate-900 focus:outline-none focus:border-[#0055F6] focus:bg-white"
                />
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-800">Company Users</p>
                <p className="text-[11px] text-slate-400">Single-user account allowance</p>
              </div>
              <span className="w-24 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-100 text-center text-xs sm:text-sm font-extrabold text-slate-700">
                1
              </span>
            </div>
          </div>

          {/* Add-on Toggles + Billing Cycle */}
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200/80 cursor-pointer hover:border-[#0055F6]/50 transition-all">
                <span className="text-xs font-bold text-slate-800">API Integration</span>
                <input
                  type="checkbox"
                  checked={entApi}
                  onChange={(e) => setEntApi(e.target.checked)}
                  className="w-4 h-4 accent-[#0055F6] rounded"
                />
              </label>

              <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200/80 cursor-pointer hover:border-[#0055F6]/50 transition-all">
                <span className="text-xs font-bold text-slate-800">Dedicated Support</span>
                <input
                  type="checkbox"
                  checked={entSupport}
                  onChange={(e) => setEntSupport(e.target.checked)}
                  className="w-4 h-4 accent-[#0055F6] rounded"
                />
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs font-bold text-slate-600">Billing Cycle</span>
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-slate-200">
                <button
                  type="button"
                  onClick={() => setEntCycle("monthly")}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                    entCycle === "monthly"
                      ? "bg-[#0055F6] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setEntCycle("annual")}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                    entCycle === "annual"
                      ? "bg-[#0055F6] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Annually
                </button>
              </div>
            </div>
          </div>

          {/* Pending Quotation Footer */}
          <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/40 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-700">Subscription Price</p>
              <p className="text-[11px] text-slate-500">
                Custom enterprise pricing tailored by our team
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white border border-blue-200 text-xs font-extrabold text-[#0055F6]">
              Pending Quotation
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCompleteActivation}
              className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-blue-500/25 transition-all"
            >
              <span>Submit Quotation Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 1B: Standard / Business / Basic 16-Condition Plan Details */}
      {step === "protocols" && !isEnterprise && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6]">
                Selected Model Protocols
              </p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                CounselCore {plan.name} ({billingCycle === "annual" ? "Annual" : "Monthly"})
              </p>
            </div>
            {billingCycle === "annual" && !isFree && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                2 Months Free Included
              </span>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto pr-1 rounded-2xl border border-slate-200/80 divide-y divide-slate-100">
            {protocols.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs bg-white hover:bg-slate-50/70"
              >
                <span className="text-slate-600 font-semibold">{item.label}</span>
                <span className="font-extrabold text-slate-900 shrink-0 flex items-center">
                  {item.value === true ? (
                    <Check className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                  ) : item.value === false ? (
                    <X className="w-4 h-4 text-rose-500" strokeWidth={2.5} />
                  ) : (
                    item.value
                  )}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-800">Company Users</p>
                <p className="text-[11px] text-slate-400">Single-user account allowance</p>
              </div>
              <span className="w-24 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-100 text-center text-xs sm:text-sm font-extrabold text-slate-700">
                1
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/40 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600 font-medium">
              <span>
                {plan.name} Plan ({billingCycle === "annual" ? "Annual" : "Monthly"})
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
            <div className="flex justify-between pt-1.5 border-t border-blue-200/70 text-sm font-black text-slate-900">
              <span>Total Payable</span>
              <span className="text-[#0055F6]">₹{totalAmount.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <Button
              variant="outline"
              size="md"
              shape="rounded"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              shape="rounded"
              rightIcon={<ArrowRight />}
              onClick={() => {
                if (isFree) {
                  handleCompleteActivation();
                } else {
                  setStep("payment");
                }
              }}
            >
              {isFree ? "Confirm & Activate Free Plan" : "Confirm & Continue to Pay"}
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: Dummy Payment Card Checkout */}
      {step === "payment" && (
        <form onSubmit={handlePaySubmit} className="space-y-5">
          <div className="p-4 rounded-2xl border border-blue-100 bg-blue-50/40 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-slate-800">
                CounselCore {plan.name} ({billingCycle === "annual" ? "Annual" : "Monthly"})
              </p>
              <p className="text-slate-500 mt-0.5">Includes 18% GST</p>
            </div>
            <p className="text-lg font-black text-[#0055F6]">
              ₹{totalAmount.toLocaleString("en-IN")}
            </p>
          </div>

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

          <div className="flex items-center justify-between gap-2.5 pt-1">
            <Button
              variant="outline"
              size="md"
              shape="rounded"
              leftIcon={<ArrowLeft />}
              onClick={() => setStep("protocols")}
            >
              Back to Details
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              shape="rounded"
              leftIcon={<ShieldCheck />}
            >
              Pay ₹{totalAmount.toLocaleString("en-IN")} &amp; Continue
            </Button>
          </div>
        </form>
      )}

      {/* STEP 3: Processing */}
      {step === "processing" && (
        <div className="py-6 space-y-5">
          <ModalBodySkeleton rows={2} />
          <div className="text-center">
            <p className="text-base font-extrabold text-slate-900">
              {isEnterprise
                ? "Submitting Custom Quotation & Provisioning Enterprise..."
                : "Verifying Payment & Provisioning Protocols..."}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Applying {plan.name} plan limits to your Corporate Portal
            </p>
          </div>
        </div>
      )}
        </Modal>
      )}
    </>
  );
}
