"use client";

import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle2,
  Download,
  CreditCard,
  FileText,
  Filter,
  ArrowUpDown,
  Info,
  Printer,
  Mail,
  ShieldCheck,
  Check,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import {
  CorporateInvoice,
  loadCorporatePlan,
  saveCorporatePlan,
  loadCorporateInvoices,
  saveCorporateInvoices,
} from "@/lib/corporateData";
import { PLANS, GST_RATE, PlanConfig } from "@/lib/plansConfig";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";
import { formatDateDDMMMYYYY } from "@/lib/dateUtils";

export default function CorporateSubscriptionsPage() {
  const { showToast } = useToast();
  const [currentPlanId, setCurrentPlanId] = useState<string>("");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [extraCredits, setExtraCredits] = useState(0);
  const [invoices, setInvoices] = useState<CorporateInvoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<CorporateInvoice | null>(null);

  // Checkout modal state
  const [pendingPlan, setPendingPlan] = useState<PlanConfig | null>(null);

  const [corpDetails, setCorpDetails] = useState({
    companyName: "Acme Corp Legal",
    authName: "Sarah Chen",
    email: "billing@acmecorp.com",
    address: "-",
    gstNumber: "-",
  });

  useEffect(() => {
    setCurrentPlanId(loadCorporatePlan());
    setInvoices(loadCorporateInvoices());

    const profile = loadCorporateProfileLocally();
    if (profile) {
      setCorpDetails({
        companyName: profile.companyName || "Acme Corp Legal",
        authName: profile.authFullName || "Sarah Chen",
        email: profile.authEmail || profile.officialEmail || "billing@acmecorp.com",
        address: profile.billingAddress || profile.registeredOfficeAddress || profile.address || "-",
        gstNumber: profile.gstNumber || "-",
      });
    }
  }, []);

  const currentPlan: PlanConfig | null = PLANS[currentPlanId] || null;

  const handleOpenCheckout = (plan: PlanConfig) => {
    setPendingPlan(plan);
  };

  const handlePayAndActivate = () => {
    if (!pendingPlan) return;

    const baseAmount = billingCycle === "annual" ? pendingPlan.annualPrice : pendingPlan.monthlyPrice;
    const gstAmount = Math.round(baseAmount * GST_RATE);
    const totalAmount = baseAmount + gstAmount;

    // Generate sequential invoice number INV-YYYY-MM-NNN
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const seq = String(invoices.length + 1).padStart(3, "0");
    const invoiceId = `INV-${yyyy}-${mm}-${seq}`;

    const renewalDate = new Date();
    if (billingCycle === "annual") {
      renewalDate.setFullYear(renewalDate.getFullYear() + 1);
    } else {
      renewalDate.setMonth(renewalDate.getMonth() + 1);
    }

    const billingPeriod = `${formatDateDDMMMYYYY(now)} to ${formatDateDDMMMYYYY(renewalDate)}`;

    const newInvoice: CorporateInvoice = {
      id: invoiceId,
      number: invoiceId,
      date: formatDateDDMMMYYYY(now),
      issueDate: formatDateDDMMMYYYY(now),
      billingPeriod,
      planName: `${pendingPlan.name} Plan`,
      plan: pendingPlan.name,
      cycle: billingCycle === "annual" ? "Annual" : "Monthly",
      billToName: corpDetails.companyName,
      billToAddress: corpDetails.address,
      billToGstin: corpDetails.gstNumber,
      amount: `₹${totalAmount.toLocaleString("en-IN")}`,
      baseAmount,
      gstAmount,
      totalAmount,
      status: "Paid",
      emailedTo: corpDetails.email,
      emailedAt: formatDateDDMMMYYYY(now),
    };

    const updatedInvoices = [newInvoice, ...invoices];
    setInvoices(updatedInvoices);
    saveCorporateInvoices(updatedInvoices);

    setCurrentPlanId(pendingPlan.id);
    saveCorporatePlan(pendingPlan.id);

    // Note: In real production, this email dispatch will be handled asynchronously by backend service
    showToast(`Invoice sent to ${corpDetails.email}`);
    showToast(`${pendingPlan.name} Plan activated successfully!`);

    setPendingPlan(null);
  };

  const handleResendInvoiceEmail = (inv: CorporateInvoice) => {
    // Note: Real email dispatch will be handled by backend API in future
    const updated = invoices.map((i) =>
      i.id === inv.id ? { ...i, emailedAt: formatDateDDMMMYYYY() } : i
    );
    setInvoices(updated);
    saveCorporateInvoices(updated);
    showToast(`Invoice ${inv.id} re-sent to ${corpDetails.email}!`);
  };

  const handlePurchaseCredits = () => {
    setExtraCredits((prev) => prev + 10);
    showToast("10 Extra Expert Interview credits added to your account!");
  };

  const planCredits = currentPlan?.credits || { expertInterviews: 0, documentDownloads: 0 };
  const totalInterviews = planCredits.expertInterviews + extraCredits;
  const remainingInterviews = Math.max(0, Math.round(totalInterviews * 0.7));

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Subscriptions &amp; Billing
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1 font-medium">
            Manage your enterprise plan, monitor resource usage, and review billing history.
          </p>
        </div>

        {invoices.length > 0 && (
          <button
            onClick={() => setSelectedInvoice(invoices[0])}
            className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Last Statement</span>
          </button>
        )}
      </div>

      {/* Top Row: Current Plan + Usage Credits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Plan Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0055F6] text-white flex items-center justify-center shadow-md shadow-blue-500/25 shrink-0">
              <Star className="w-7 h-7 fill-white" />
            </div>

            <div className="space-y-2">
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  {currentPlan ? `${currentPlan.name} Plan` : "No Plan Selected"}
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {!currentPlan
                    ? "Select a subscription plan below to activate your workspace."
                    : currentPlan.monthlyPrice === 0
                    ? "Free forever — upgrade anytime as your legal team grows."
                    : "Active enterprise plan with automated recurring billing."}
                </p>
              </div>

              {/* Show feature list ONLY when a plan is active */}
              {currentPlan && (
                <ul className="space-y-1.5 pt-1">
                  {currentPlan.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Show Modify Features ONLY when a plan is active */}
          {currentPlan && (
            <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0">
              <button
                onClick={() =>
                  document.getElementById("pricing-tiers")?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
              >
                Modify Features
              </button>
            </div>
          )}
        </div>

        {/* Usage Credits Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#003EA8] via-[#004CDA] to-[#0055F6] p-6 text-white shadow-xl shadow-blue-600/20 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Usage Credits</h3>
          </div>

          {!currentPlan ? (
            <div className="py-6 text-center space-y-2">
              <Info className="w-8 h-8 text-blue-200 mx-auto" />
              <p className="text-sm font-bold text-white">No active credits</p>
              <p className="text-xs text-blue-200">Select a subscription plan below to unlock expert credits.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-blue-100">Expert Interviews</span>
                  <span>
                    {remainingInterviews} / {totalInterviews} Remaining
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-300"
                    style={{
                      width: totalInterviews > 0 ? `${Math.min(100, (remainingInterviews / totalInterviews) * 100)}%` : "0%",
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-blue-100">Document Downloads</span>
                  <span>{planCredits.documentDownloads} / {planCredits.documentDownloads} Available</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <button
                onClick={handlePurchaseCredits}
                className="w-full py-2.5 rounded-2xl bg-white text-[#0055F6] hover:bg-blue-50 active:scale-95 font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                Purchase Extra Credits
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pricing Tiers Section */}
      <div id="pricing-tiers" className="space-y-5 pt-2">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Enterprise Subscription Plans
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Switch plans anytime. Upgrades are applied immediately to your enterprise workspace.
          </p>

          {/* Monthly / Annual Segmented Toggle */}
          <div className="inline-flex flex-col items-center pt-1">
            <div className="flex items-center p-1 bg-slate-100 rounded-full border border-slate-200/80 shadow-2xs">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  billingCycle === "monthly"
                    ? "bg-white text-[#0055F6] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  billingCycle === "annual"
                    ? "bg-white text-[#0055F6] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Annual
              </button>
            </div>
            <p className="text-[11px] font-bold text-emerald-600 mt-1.5">
              Annual: 2 months free
            </p>
          </div>
        </div>

        {/* 4 Plan Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {Object.values(PLANS).map((plan) => {
            const isActive = plan.id === currentPlanId;
            const priceDisplay =
              plan.id === "enterprise"
                ? "Custom"
                : billingCycle === "annual"
                ? plan.annualPrice === 0
                  ? "₹0"
                  : `₹${plan.annualPrice.toLocaleString("en-IN")}`
                : plan.monthlyPrice === 0
                ? "₹0"
                : `₹${plan.monthlyPrice.toLocaleString("en-IN")}`;

            const periodDisplay =
              plan.id === "enterprise"
                ? ""
                : billingCycle === "annual"
                ? "/yr"
                : "/mo";

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-200 select-none ${
                  isActive
                    ? "bg-white border-2 border-[#0055F6] shadow-xl shadow-blue-500/10"
                    : "bg-white border border-slate-200/80 shadow-xs hover:border-[#0055F6] hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5"
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span
                        className={`text-3xl font-black ${
                          isActive ? "text-[#0055F6]" : "text-slate-900"
                        }`}
                      >
                        {priceDisplay}
                      </span>
                      {periodDisplay && (
                        <span className="text-xs font-semibold text-slate-400">
                          {periodDisplay}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  {isActive ? (
                    <div className="w-full py-2.5 rounded-2xl bg-blue-50 text-[#0055F6] border border-blue-200 text-xs font-bold text-center">
                      Current Plan
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenCheckout(plan)}
                      className="w-full py-2.5 rounded-2xl text-xs font-bold transition-all border border-slate-200 hover:bg-[#0055F6] hover:border-[#0055F6] hover:text-white text-slate-700 bg-white cursor-pointer"
                    >
                      {plan.id === "enterprise"
                        ? "Contact Sales"
                        : plan.monthlyPrice === 0
                        ? "Select Free Plan"
                        : "Select Plan"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#0055F6]" />
            <h2 className="text-lg font-extrabold text-slate-900">Billing History</h2>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <span className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0055F6]">
              <Filter className="w-3.5 h-3.5" /> Filter
            </span>
            <span className="inline-flex items-center gap-1 cursor-pointer hover:text-[#0055F6]">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          {invoices.length === 0 ? (
            <div className="py-10 text-center text-xs font-semibold text-slate-400">
              No invoices yet. Select a subscription plan to generate your first invoice.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-4">Invoice ID</th>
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
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0055F6] hover:underline cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Simulated Checkout & Activation Dialog */}
      {pendingPlan && (
        <Modal
          isOpen={Boolean(pendingPlan)}
          onClose={() => setPendingPlan(null)}
          title="Confirm Subscription"
          maxWidth="max-w-md"
        >
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="font-semibold text-slate-600">Selected Plan</span>
                <span className="font-extrabold text-slate-900 text-sm">{pendingPlan.name} Plan</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Billing Cycle</span>
                <span className="font-bold text-slate-800 capitalize">{billingCycle}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Base Fee</span>
                <span className="font-bold text-slate-900">
                  ₹
                  {(billingCycle === "annual"
                    ? pendingPlan.annualPrice
                    : pendingPlan.monthlyPrice
                  ).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Applicable GST (18%)</span>
                <span className="font-bold text-slate-900">
                  ₹
                  {Math.round(
                    (billingCycle === "annual" ? pendingPlan.annualPrice : pendingPlan.monthlyPrice) * GST_RATE
                  ).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-sm font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-[#0055F6]">
                  ₹
                  {Math.round(
                    (billingCycle === "annual" ? pendingPlan.annualPrice : pendingPlan.monthlyPrice) * (1 + GST_RATE)
                  ).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingPlan(null)}
                className="w-1/2 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePayAndActivate}
                className="w-1/2 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all"
              >
                Pay &amp; Activate
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Printable Settlement-style Tax Invoice Modal */}
      {selectedInvoice && (
        <Modal
          isOpen={Boolean(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
          title="Subscription Tax Invoice"
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl space-y-6 text-slate-900">
              {/* Header */}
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

              {/* Billed To / Issued By */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Billed To (Customer)
                  </p>
                  <p className="font-bold text-slate-900 text-sm">{corpDetails.companyName}</p>
                  <p className="text-slate-500">Attn: {corpDetails.authName}</p>
                  <p className="text-slate-500">{corpDetails.email}</p>
                  <p className="text-slate-500">Address: {corpDetails.address}</p>
                  <p className="text-slate-500">GSTIN: {corpDetails.gstNumber}</p>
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

              {/* Line Items Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    <tr>
                      <th className="py-2.5 px-3">Subscription Plan / Description</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    <tr>
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-800">
                          CounselCore {selectedInvoice.planName} ({selectedInvoice.cycle || "Monthly"})
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Period: {selectedInvoice.billingPeriod || "Current Active Cycle"}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                        {selectedInvoice.baseAmount
                          ? `₹${selectedInvoice.baseAmount.toLocaleString("en-IN")}`
                          : selectedInvoice.amount}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary with GST Calculation */}
              <div className="flex justify-end">
                <div className="w-full sm:w-72 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">Base Subscription Fee</span>
                    <span className="font-mono font-bold text-slate-900">
                      {selectedInvoice.baseAmount
                        ? `₹${selectedInvoice.baseAmount.toLocaleString("en-IN")}`
                        : selectedInvoice.amount}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">Integrated GST (18%)</span>
                    <span className="font-mono font-bold text-slate-700">
                      {selectedInvoice.gstAmount
                        ? `₹${selectedInvoice.gstAmount.toLocaleString("en-IN")}`
                        : "Included"}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-t border-slate-200 text-sm font-black text-slate-900 bg-slate-50 px-2 rounded-lg">
                    <span>Total Paid</span>
                    <span className="font-mono text-emerald-700">{selectedInvoice.amount}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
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
                  <p>This is a system-generated invoice.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleResendInvoiceEmail(selectedInvoice)}
                className="px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-[#0055F6] hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Invoice</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
