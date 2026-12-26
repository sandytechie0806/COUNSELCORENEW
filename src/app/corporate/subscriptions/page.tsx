"use client";

import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle2,
  Download,
  CreditCard,
  FileText,
  Printer,
  Mail,
  AlertCircle,
  ChevronDown,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import {
  AddonDemoPurchase,
  ADDITIONAL_PAID_ADDONS,
  BillingCycle,
  CREDIT_PACK_OPTIONS,
  CorporateInvoice,
  CorporateJob,
  CorporateProfessional,
  CorporateProject,
  CorporateSubscriptionState,
  CreditLedgerEntry,
  CreditPackOption,
  CreditSummary,
  DEFAULT_SUBSCRIPTION_STATE,
  EnterpriseCustomConfig,
  PaidAddonOption,
  PurchasedCreditPack,
  SUBSCRIPTION_PLANS,
  SubscriptionPlanTier,
  addCorporateInvoice,
  formatCredits,
  getCombinedActivePostCount,
  getCreditSummary,
  getPlanSpec,
  loadAddonPurchases,
  loadCorporateInvoices,
  loadCorporateJobs,
  loadCorporateProfessionals,
  loadCorporateProjects,
  loadCreditLedger,
  loadPurchasedCreditPacks,
  loadSubscriptionState,
  purchaseAddonDemo,
  purchaseCreditPackDemo,
  saveSubscriptionState,
} from "@/lib/corporateData";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";
import PlanCheckoutModal from "@/components/corporate/PlanCheckoutModal";
import { useSimulatedLoading, useAsyncAction } from "@/hooks/useLoading";
import { MODAL_LOAD_MS } from "@/lib/loading";
import {
  CorporateSubscriptionsSkeleton,
  ModalBodySkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

function formatInvoiceDate(date = new Date()): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${String(date.getDate()).padStart(2, "0")}-${months[date.getMonth()]}-${date.getFullYear()}`;
}

export default function CorporateSubscriptionsPage() {
  const { showToast } = useToast();
  const [subState, setSubState] = useState<CorporateSubscriptionState>(DEFAULT_SUBSCRIPTION_STATE);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [invoices, setInvoices] = useState<CorporateInvoice[]>([]);
  const [combinedActivePosts, setCombinedActivePosts] = useState(0);
  const [creditSummary, setCreditSummary] = useState<CreditSummary | null>(null);
  const [purchasedPacks, setPurchasedPacks] = useState<PurchasedCreditPack[]>([]);
  const [creditLedger, setCreditLedger] = useState<CreditLedgerEntry[]>([]);
  const [addonPurchases, setAddonPurchases] = useState<AddonDemoPurchase[]>([]);
  const [corpJobs, setCorpJobs] = useState<CorporateJob[]>([]);
  const [corpProjects, setCorpProjects] = useState<CorporateProject[]>([]);
  const [corpPros, setCorpPros] = useState<CorporateProfessional[]>([]);
  const [confirmPack, setConfirmPack] = useState<CreditPackOption | null>(null);
  const [confirmAddon, setConfirmAddon] = useState<PaidAddonOption | null>(null);
  const [addonTargetId, setAddonTargetId] = useState("");
  const [checkoutPlan, setCheckoutPlan] = useState<SubscriptionPlanTier | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<CorporateInvoice | null>(null);
  const [showPlanDetails, setShowPlanDetails] = useState(false);
  const [corpDetails, setCorpDetails] = useState({
    companyName: "Waydart Private Limited",
    authName: "Kiruthika R",
    email: "billing@company.com",
    gstNumber: "",
  });
  const [storeReady, setStoreReady] = useState(false);

  const syncAll = () => {
    const loaded = loadSubscriptionState();
    setSubState(loaded);
    setBillingCycle(loaded.billingCycle);
    setInvoices(loadCorporateInvoices());
    setCombinedActivePosts(getCombinedActivePostCount());
    setCreditSummary(getCreditSummary());
    setPurchasedPacks(loadPurchasedCreditPacks());
    setCreditLedger(loadCreditLedger());
    setAddonPurchases(loadAddonPurchases());
    setCorpJobs(loadCorporateJobs());
    setCorpProjects(loadCorporateProjects());
    setCorpPros(loadCorporateProfessionals());
    setStoreReady(true);
  };

  useEffect(() => {
    syncAll();
    const profile = loadCorporateProfileLocally();
    if (profile) {
      setCorpDetails({
        companyName: profile.companyName || "Waydart Private Limited",
        authName: profile.authFullName || "Kiruthika R",
        email: profile.authEmail || profile.officialEmail || "billing@company.com",
        gstNumber: profile.gstNumber || "",
      });
    }
    window.addEventListener("counselcore_corporate_updated", syncAll);
    return () => window.removeEventListener("counselcore_corporate_updated", syncAll);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-subscriptions", {
    ready: storeReady,
  });
  const isInvoiceLoading = useSimulatedLoading(selectedInvoice?.id || "none", {
    ms: MODAL_LOAD_MS,
    ready: Boolean(selectedInvoice),
  });
  const { run: handleSendEmailInvoice, pending: isSendingEmail } = useAsyncAction(
    async (invoiceId: string) => {
      showToast(`Invoice ${invoiceId} sent to ${corpDetails.email}!`);
    }
  );

  const currentPlan = getPlanSpec(subState.planId);

  const baseActivePostLimit =
    subState.planId === "enterprise" && subState.customConfig
      ? subState.customConfig.activePostLimit
      : currentPlan.activePostLimit;
  const effectiveActivePostLimit = baseActivePostLimit + (subState.extraListingSlots || 0);
  const effectiveContactCredits =
    subState.planId === "enterprise" && subState.customConfig
      ? subState.customConfig.contactCreditsPerMonth
      : currentPlan.contactCreditsPerMonth;
  const effectiveAppsLimit =
    subState.planId === "enterprise" && subState.customConfig
      ? subState.customConfig.applicationsPerMonth
      : currentPlan.applicationsPerMonth;

  const monthlyRemainingTenths =
    creditSummary?.monthlyRemainingTenths ?? effectiveContactCredits * 10;
  const monthlyTotalTenths =
    creditSummary?.monthlyTotalTenths ?? effectiveContactCredits * 10;
  const purchasedRemainingTenths = creditSummary?.purchasedRemainingTenths ?? 0;
  const totalAvailableTenths =
    creditSummary?.totalAvailableTenths ?? monthlyRemainingTenths + purchasedRemainingTenths;
  const totalCapacityTenths =
    monthlyTotalTenths + (creditSummary?.purchasedTotalTenths ?? 0);

  const contactPct = Math.round(
    (totalAvailableTenths / Math.max(totalCapacityTenths, 1)) * 100
  );
  const needsUpgradeReminder =
    (totalAvailableTenths > 0 && contactPct <= 15) ||
    (subState.usedApplications > 0 && subState.usedApplications >= effectiveAppsLimit);

  const handleConfirmPayment = (
    plan: SubscriptionPlanTier,
    cycle: BillingCycle,
    totalWithGst: number,
    customConfig?: EnterpriseCustomConfig
  ) => {
    const nextState: CorporateSubscriptionState = {
      planId: plan.id,
      billingCycle: cycle,
      activatedAt: new Date().toISOString(),
      extraContactCredits: 0,
      usedContactCredits: 0,
      usedApplications: 0,
      customConfig,
    };
    saveSubscriptionState(nextState);
    setSubState(nextState);

    if (plan.id !== "basic" && plan.id !== "enterprise") {
      const newInv: CorporateInvoice = {
        id: `INV-2026-${Math.floor(1100 + Math.random() * 8900)}`,
        date: formatInvoiceDate(),
        amount: `₹${totalWithGst.toLocaleString("en-IN")}`,
        status: "Paid",
        planName: `${plan.name} Plan (${cycle === "annual" ? "Annual" : "Monthly"} + 18% GST)`,
      };
      addCorporateInvoice(newInv);
      setInvoices(loadCorporateInvoices());
    }
    showToast(`${plan.name} plan activated!`);
  };

  const handleConfirmDemoPackPurchase = () => {
    if (!confirmPack) return;
    const res = purchaseCreditPackDemo(confirmPack.id);
    if (res.success) {
      showToast(res.message, "success");
      syncAll();
    } else {
      showToast(res.message, "error");
    }
    setConfirmPack(null);
  };

  const handleOpenAddonConfirm = (addon: PaidAddonOption) => {
    setConfirmAddon(addon);
    if (addon.targetType === "job") {
      setAddonTargetId(corpJobs[0]?.id || "");
    } else if (addon.targetType === "project") {
      setAddonTargetId(corpProjects[0]?.id || "");
    } else if (addon.targetType === "candidate") {
      setAddonTargetId(corpPros[0]?.id || "");
    } else if (addon.targetType === "requirement") {
      setAddonTargetId(corpJobs[0]?.id || corpProjects[0]?.id || "");
    } else {
      setAddonTargetId("");
    }
  };

  const handleConfirmDemoAddonPurchase = () => {
    if (!confirmAddon) return;
    let targetLabel = "";
    if (confirmAddon.targetType === "job") {
      targetLabel = corpJobs.find((j) => j.id === addonTargetId)?.title || addonTargetId;
    } else if (confirmAddon.targetType === "project") {
      targetLabel = corpProjects.find((p) => p.id === addonTargetId)?.title || addonTargetId;
    } else if (confirmAddon.targetType === "candidate") {
      targetLabel = corpPros.find((p) => p.id === addonTargetId)?.name || addonTargetId;
    } else if (confirmAddon.targetType === "requirement") {
      targetLabel =
        corpJobs.find((j) => j.id === addonTargetId)?.title ||
        corpProjects.find((p) => p.id === addonTargetId)?.title ||
        addonTargetId;
    }

    const res = purchaseAddonDemo(
      confirmAddon.id,
      addonTargetId
        ? {
            targetType: confirmAddon.targetType,
            targetId: addonTargetId,
            targetLabel,
          }
        : undefined
    );
    if (res.success) {
      showToast(res.message, "success");
      syncAll();
    } else {
      showToast(res.message, "error");
    }
    setConfirmAddon(null);
    setAddonTargetId("");
  };

  if (isPageLoading) {
    return <CorporateSubscriptionsSkeleton />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Subscriptions &amp; Billing
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            Manage your corporate plan, quotas, and GST invoices.
          </p>
        </div>

        {invoices[0] && (
          <button
            onClick={() => setSelectedInvoice(invoices[0])}
            className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Last Statement</span>
          </button>
        )}
      </div>

      {/* Low / Exhausted Quota Reminder Banner */}
      {needsUpgradeReminder && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-extrabold text-rose-800">
                Plan Quota Running Low / Exhausted
              </p>
              <p className="text-xs text-rose-700 mt-0.5">
                Your {currentPlan.name} plan battery is low. Upgrade your plan or add extra credits to avoid interruptions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutPlan(SUBSCRIPTION_PLANS[1])}
            className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0"
          >
            Upgrade Now
          </button>
        </div>
      )}

      {/* Top Row: Active Plan + Battery Usage UI & Quick Credits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Active Plan Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#0055F6] text-white flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {currentPlan.name} Plan
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0055F6] border border-blue-200 text-[11px] font-bold uppercase">
                      Active • {subState.billingCycle}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                    {currentPlan.tagline}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <p className="text-2xl font-black text-slate-900">
                  {currentPlan.monthlyPrice === null
                    ? "Custom"
                    : currentPlan.monthlyPrice === 0
                    ? "Free"
                    : subState.billingCycle === "annual"
                    ? `₹${currentPlan.annualPrice?.toLocaleString("en-IN")}/yr`
                    : `₹${currentPlan.monthlyPrice.toLocaleString("en-IN")}/mo`}
                </p>
                <p className="text-[11px] font-semibold text-slate-400">
                  {currentPlan.monthlyPrice && currentPlan.monthlyPrice > 0
                    ? "+ 18% GST additional"
                    : "Default starter tier"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-slate-600 font-semibold">
              <span className="px-3 py-1 rounded-full bg-slate-100">
                Project Posting: {currentPlan.projectPostingAllowed ? "Enabled" : "Locked"}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100">
                Profile View: {currentPlan.candidateProfileViewing}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100">
                Apps Limit: {effectiveAppsLimit.toLocaleString("en-IN")}/mo
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100">
                Support: {currentPlan.customerSupport}
              </span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
            <button
              type="button"
              onClick={() => setShowPlanDetails((prev) => !prev)}
              aria-expanded={showPlanDetails}
              className="w-full flex items-center justify-between gap-3 text-left group"
            >
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0055F6] transition-colors">
                  Complete Plan Details
                </p>
                <p className="text-[11px] text-slate-500 font-medium">
                  {showPlanDetails
                    ? "Hide full quotas and capabilities breakdown"
                    : "Click the dropdown icon to view full quotas & capabilities"}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 shadow-2xs group-hover:border-[#0055F6]/40 transition-colors">
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showPlanDetails ? "rotate-180 text-[#0055F6]" : ""
                  }`}
                />
              </span>
            </button>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700 pt-2 border-t border-slate-200/70">
              {currentPlan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {showPlanDetails && (
              <div className="pt-3 border-t border-slate-200/70">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Plan Quotas &amp; Capabilities
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {[
                    {
                      label: "Active Job & Project Slots",
                      value: `${effectiveActivePostLimit} Combined`,
                    },
                    {
                      label: "Monthly Contact Credits",
                      value: `${effectiveContactCredits} / mo`,
                    },
                    {
                      label: "Monthly Applications Cap",
                      value: `${effectiveAppsLimit.toLocaleString("en-IN")} / mo`,
                    },
                    {
                      label: "Company Users",
                      value: currentPlan.companyUsers,
                    },
                    {
                      label: "Project Posting",
                      value: currentPlan.projectPostingAllowed ? "Enabled" : "Locked",
                    },
                    {
                      label: "Profile Viewing",
                      value: currentPlan.candidateProfileViewing,
                    },
                    {
                      label: "Candidate Search",
                      value: currentPlan.candidateSearch,
                    },
                    {
                      label: "Applicant Filtering",
                      value: currentPlan.applicantFiltering,
                    },
                    {
                      label: "Candidate Shortlisting",
                      value: currentPlan.candidateShortlisting ? "Included" : "Not Included",
                    },
                    {
                      label: "Hiring Analytics",
                      value: currentPlan.hiringAnalytics,
                    },
                    {
                      label: "Downloadable Reports",
                      value: currentPlan.downloadableReports,
                    },
                    {
                      label: "Featured Listings",
                      value: currentPlan.featuredListings,
                    },
                    {
                      label: "API Integration",
                      value: currentPlan.apiIntegration,
                    },
                    {
                      label: "Customer Support",
                      value: currentPlan.customerSupport,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200/70 flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-500 font-medium">{item.label}</span>
                      <span className="font-bold text-slate-900 text-right shrink-0">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Usage Credits Top-up Card */}
        <div className="rounded-3xl bg-[#0055F6] p-5 sm:p-6 text-white flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold">Plan Quotas &amp; Top-up</h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-white/15">
                <span className="text-blue-100">Combined Job &amp; Project Slots</span>
                <span className="font-black">
                  {combinedActivePosts} / {effectiveActivePostLimit} Used
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/15">
                <span className="text-blue-100">Monthly Plan Credits</span>
                <span className="font-black">
                  {formatCredits(monthlyRemainingTenths)} / {formatCredits(monthlyTotalTenths)}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/15">
                <span className="text-blue-100">Purchased Add-on Credits</span>
                <span className="font-black">
                  {formatCredits(purchasedRemainingTenths)} Available
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/15">
                <span className="text-blue-100">Monthly Applications Cap</span>
                <span className="font-black">
                  {effectiveAppsLimit.toLocaleString("en-IN")} / mo
                </span>
              </div>
            </div>
          </div>

          <a
            href="#additional-credit-packs"
            className="w-full py-2.5 px-4 rounded-full bg-white text-[#0055F6] hover:bg-blue-50 text-xs font-extrabold transition-colors text-center"
          >
            + Buy Credit Packs (Demo)
          </a>
        </div>
      </div>

      {/* Pricing Cards Header + Monthly / Annual Toggle */}
      <div className="space-y-5 pt-2">
        <div className="flex flex-col items-center text-center space-y-3">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Choose Your Corporate Plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Switch plans anytime. Annual billing includes <strong>2 months free</strong>. GST additional.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-slate-200 shadow-2xs">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#0055F6] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                billingCycle === "annual"
                  ? "bg-[#0055F6] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Annual Billing</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  billingCycle === "annual"
                    ? "bg-white/20 text-white"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                2 Months Free
              </span>
            </button>
          </div>
        </div>

        {/* 4 Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isCurrent = subState.planId === plan.id && subState.billingCycle === billingCycle;
            const isPaid = plan.monthlyPrice !== null && plan.monthlyPrice > 0;
            const displayPrice =
              plan.monthlyPrice === null
                ? "Custom Price"
                : plan.monthlyPrice === 0
                ? "₹0"
                : billingCycle === "annual"
                ? `₹${plan.annualPrice?.toLocaleString("en-IN")}`
                : `₹${plan.monthlyPrice.toLocaleString("en-IN")}`;

            const batteryFillClass =
              contactPct >= 50
                ? "bg-emerald-500/15"
                : contactPct >= 20
                ? "bg-amber-400/20"
                : "bg-rose-500/20";

            return (
              <div
                key={plan.id}
                className={`relative overflow-hidden rounded-3xl p-5 flex flex-col gap-4 border transition-all ${
                  isCurrent
                    ? "bg-white border-[#0055F6] ring-2 ring-[#0055F6]/20 shadow-xs"
                    : plan.highlighted
                    ? "bg-white border-blue-200 shadow-sm hover:border-[#0055F6]"
                    : "bg-white border-slate-100 shadow-xs hover:border-[#0055F6]/40"
                }`}
              >
                {isCurrent && (
                  <div
                    className={`absolute bottom-0 left-0 right-0 transition-all duration-700 pointer-events-none ${batteryFillClass}`}
                    style={{ height: `${contactPct}%` }}
                  />
                )}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                    {isCurrent ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0055F6] text-[10px] font-extrabold uppercase">
                        Active
                      </span>
                    ) : plan.highlighted ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold uppercase">
                        Popular
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900">
                        {displayPrice}
                      </span>
                      {isPaid && (
                        <span className="text-xs font-semibold text-slate-400">
                          /{billingCycle === "annual" ? "yr" : "mo"}
                        </span>
                      )}
                    </div>
                    {isPaid && billingCycle === "annual" && plan.annualEffectiveMonthly && (
                      <p className="text-[11px] font-bold text-emerald-600 mt-1">
                        ₹{plan.annualEffectiveMonthly.toLocaleString("en-IN")}/mo effective • 2 months free
                      </p>
                    )}
                    {isPaid && (
                      <p className="text-[10px] font-medium text-slate-400 mt-0.5">
                        + GST additional
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5 text-xs font-medium text-slate-600 pt-2">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={isCurrent ? "secondary" : "primary"}
                  size="md"
                  shape="pill"
                  fullWidth
                  onClick={() => setCheckoutPlan(plan)}
                  disabled={isCurrent}
                  className="relative z-10 mt-auto"
                >
                  {isCurrent
                    ? "Selected Plan"
                    : plan.id === "enterprise"
                    ? "Customize Plan"
                    : "Select Plan"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* A1. Additional Credit Packs */}
      <div
        id="additional-credit-packs"
        className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900">Additional Credit Packs</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-extrabold uppercase">
                Demo Purchase
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Top up contact &amp; resume unlock credits anytime. Purchased credits remain valid for <strong>12 months</strong> from purchase and do not alter your subscription plan.
            </p>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-blue-50/70 border border-blue-100 text-right shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
              Purchased Balance
            </p>
            <p className="text-lg font-black text-[#0055F6]">
              {formatCredits(purchasedRemainingTenths)} Credits
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CREDIT_PACK_OPTIONS.map((pack) => (
            <div
              key={pack.id}
              className="rounded-2xl p-4 border border-slate-200 bg-slate-50/60 flex flex-col justify-between gap-3 hover:border-[#0055F6]/50 transition-colors"
            >
              <div>
                <p className="text-sm font-black text-slate-900">{pack.label}</p>
                <p className="text-2xl font-black text-[#0055F6] mt-1">
                  ₹{pack.priceInr.toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-slate-500 font-medium mt-1">
                  Valid 12 months • No real payment
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                shape="pill"
                fullWidth
                onClick={() => setConfirmPack(pack)}
              >
                Buy Pack (Demo)
              </Button>
            </div>
          ))}
        </div>

        {(purchasedPacks.length > 0 || creditLedger.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Purchased Credit Packs ({purchasedPacks.length})
              </h3>
              {purchasedPacks.length === 0 ? (
                <p className="text-xs text-slate-400">No credit packs purchased yet.</p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {purchasedPacks.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-900">
                          {p.credits} Credits (₹{p.priceInr.toLocaleString("en-IN")})
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Expires: {new Date(p.expiresAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-[#0055F6]">
                          {formatCredits(p.remainingUnits)} left
                        </p>
                        <span className="text-[10px] font-bold uppercase text-slate-500">
                          {p.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Demo Credit Ledger ({creditLedger.length})
              </h3>
              {creditLedger.length === 0 ? (
                <p className="text-xs text-slate-400">No credit activity recorded yet.</p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {creditLedger.slice(0, 12).map((entry) => (
                    <div
                      key={entry.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate">
                          {entry.note || entry.actionType}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {entry.id} • {new Date(entry.timestamp).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <span
                        className={`font-black shrink-0 ${
                          entry.creditsDeltaTenths > 0
                            ? "text-emerald-600"
                            : entry.creditsDeltaTenths < 0
                            ? "text-rose-600"
                            : "text-slate-600"
                        }`}
                      >
                        {entry.creditsDisplay}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* A2. Additional Paid Add-ons */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-xs space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">Additional Paid Add-ons</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-extrabold uppercase">
              Demo Catalogue
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Optional per-item upgrades. Demo selections are recorded separately from payment invoices and do not modify your base subscription plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADDITIONAL_PAID_ADDONS.map((addon) => (
            <div
              key={addon.id}
              className="rounded-2xl p-4 border border-slate-200 bg-slate-50/60 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900">{addon.name}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shrink-0">
                    {addon.billingUnit}
                  </span>
                </div>
                <p className="text-xl font-black text-[#0055F6]">
                  ₹{addon.priceInr.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{addon.description}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                shape="pill"
                fullWidth
                onClick={() => handleOpenAddonConfirm(addon)}
              >
                Select Add-on (Demo)
              </Button>
            </div>
          ))}
        </div>

        {addonPurchases.length > 0 && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Demo Add-on Selections ({addonPurchases.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {addonPurchases.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{item.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {item.targetLabel ? `Target: ${item.targetLabel} • ` : ""}
                      ₹{item.priceInr.toLocaleString("en-IN")} ({item.billingUnit})
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#0055F6] border border-blue-100 text-[10px] font-bold shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#0055F6]" />
            <h2 className="text-lg font-extrabold text-slate-900">Billing History</h2>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            Click PDF to download or email Tax Invoice
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[520px]">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 pr-4">Invoice ID</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 pr-4 font-bold text-slate-900">{inv.id}</td>
                  <td className="py-3.5 px-4 text-slate-600 text-xs font-semibold">
                    {inv.planName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{inv.date}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{inv.amount}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold uppercase">
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <button
                      onClick={() => setSelectedInvoice(inv)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0055F6] hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Demo Credit Pack Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmPack)}
        onClose={() => setConfirmPack(null)}
        title="Confirm Demo Credit Pack Purchase"
        maxWidth="max-w-md"
      >
        {confirmPack && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-semibold">
              DEMO PURCHASE: No real payment is collected. This simulates adding purchased credits (valid for 12 months) to your Corporate account.
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Package</span>
                <span className="font-bold text-slate-900">{confirmPack.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Demo Price</span>
                <span className="font-black text-[#0055F6]">
                  ₹{confirmPack.priceInr.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validity</span>
                <span className="font-bold text-slate-900">12 Months from purchase</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="ghost" size="md" shape="rounded" onClick={() => setConfirmPack(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                shape="rounded"
                onClick={handleConfirmDemoPackPurchase}
              >
                Confirm Demo Purchase
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Demo Paid Add-on Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmAddon)}
        onClose={() => setConfirmAddon(null)}
        title="Confirm Demo Add-on Selection"
        maxWidth="max-w-md"
      >
        {confirmAddon && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-semibold">
              DEMO ACTION: No real payment is processed and your subscription plan will not change.
              {(confirmAddon.id === "candidate_verification" ||
                confirmAddon.id === "employer_verification") &&
                " Selecting a verification add-on records a demo request only and does not mark the profile as verified."}
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Add-on</span>
                <span className="font-bold text-slate-900">{confirmAddon.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Price</span>
                <span className="font-black text-[#0055F6]">
                  ₹{confirmAddon.priceInr.toLocaleString("en-IN")} ({confirmAddon.billingUnit})
                </span>
              </div>
            </div>

            {confirmAddon.targetType !== "none" && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Select Target {confirmAddon.targetType}
                </label>
                <select
                  value={addonTargetId}
                  onChange={(e) => setAddonTargetId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                >
                  {confirmAddon.targetType === "job" &&
                    (corpJobs.length > 0 ? (
                      corpJobs.map((j) => (
                        <option key={j.id} value={j.id}>
                          {j.title} ({j.id})
                        </option>
                      ))
                    ) : (
                      <option value="">No job postings available yet</option>
                    ))}
                  {confirmAddon.targetType === "project" &&
                    (corpProjects.length > 0 ? (
                      corpProjects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} ({p.id})
                        </option>
                      ))
                    ) : (
                      <option value="">No projects available yet</option>
                    ))}
                  {confirmAddon.targetType === "candidate" &&
                    corpPros.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.profession})
                      </option>
                    ))}
                  {confirmAddon.targetType === "requirement" &&
                    (corpJobs.length + corpProjects.length > 0 ? (
                      <>
                        {corpJobs.map((j) => (
                          <option key={j.id} value={j.id}>
                            Job: {j.title}
                          </option>
                        ))}
                        {corpProjects.map((p) => (
                          <option key={p.id} value={p.id}>
                            Project: {p.title}
                          </option>
                        ))}
                      </>
                    ) : (
                      <option value="">No active requirements yet</option>
                    ))}
                </select>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="ghost" size="md" shape="rounded" onClick={() => setConfirmAddon(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                shape="rounded"
                onClick={handleConfirmDemoAddonPurchase}
              >
                Record Demo Add-on
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Plan Checkout Modal (Protocols + Dummy Card + Tick Animation) */}
      <PlanCheckoutModal
        isOpen={Boolean(checkoutPlan)}
        onClose={() => setCheckoutPlan(null)}
        plan={checkoutPlan}
        billingCycle={billingCycle}
        onConfirmPayment={handleConfirmPayment}
      />

      {/* Printable Subscription Invoice Modal */}
      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title="Subscription Tax Invoice"
        maxWidth="max-w-2xl"
      >
        {selectedInvoice &&
          (isInvoiceLoading ? (
            <ModalBodySkeleton rows={4} />
          ) : (
            <div className="space-y-4">
            <div className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 text-slate-900">
              <div className="flex items-start justify-between pb-4 border-b border-slate-200">
                <div>
                  <Logo size="md" />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Institutional Legal &amp; Financial Talent Platform
                  </p>
                  <p className="text-[11px] text-slate-500">
                    CIN: U74140DL2026PTC398210 • GSTIN: 07AAACC4921E1Z8
                  </p>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100 inline-block">
                    Subscription Invoice
                  </span>
                  <p className="font-mono text-sm font-bold text-slate-900 mt-1">
                    {selectedInvoice.id}
                  </p>
                  <p className="text-xs text-slate-500">Date: {selectedInvoice.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Billed To (Customer)
                  </p>
                  <p className="font-bold text-slate-900 text-sm">{corpDetails.companyName}</p>
                  <p className="text-slate-500">Attn: {corpDetails.authName}</p>
                  <p className="text-slate-500">{corpDetails.email}</p>
                  {corpDetails.gstNumber && (
                    <p className="text-slate-500">GSTIN: {corpDetails.gstNumber}</p>
                  )}
                </div>

                <div className="sm:text-right">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Issued By
                  </p>
                  <p className="font-bold text-slate-900 text-sm">CounselCore Inc.</p>
                  <p className="text-slate-500">Enterprise Subscriptions Division</p>
                  <p className="text-slate-500">billing@counselcore.in</p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    <tr>
                      <th className="py-2.5 px-3">Subscription Plan / Description</th>
                      <th className="py-2.5 px-3 text-right">Total Paid (incl. GST)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    <tr>
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-800">
                          CounselCore {selectedInvoice.planName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Recurring Enterprise Subscription (GST 18% included)
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                        {selectedInvoice.amount}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-700">
                    Payment Status: {selectedInvoice.status}
                  </p>
                  <p>Receipt Ref: CC-SUB-{selectedInvoice.id.replace(/\D/g, "")}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-semibold text-emerald-700 flex items-center gap-1 sm:justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Payment Verified
                  </p>
                  <p>Computer-generated tax invoice. Dispatched to {corpDetails.email}.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                shape="rounded"
                onClick={() => setSelectedInvoice(null)}
              >
                Close
              </Button>
              <ActionButton
                type="button"
                variant="outline"
                size="sm"
                shape="rounded"
                leftIcon={<Mail />}
                pending={isSendingEmail}
                pendingLabel="Sending..."
                onClick={() => void handleSendEmailInvoice(selectedInvoice.id)}
                className="border-blue-200! bg-blue-50! text-[#0055F6]! hover:bg-blue-100!"
              >
                Send to Email
              </ActionButton>
              <Button
                variant="primary"
                size="sm"
                shape="rounded"
                leftIcon={<Printer />}
                onClick={() => window.print()}
              >
                Print / Save PDF
              </Button>
            </div>
            </div>
          ))}
      </Modal>
    </div>
  );
}
