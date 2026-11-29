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
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import {
  SUBSCRIPTION_PLANS,
  INITIAL_INVOICES,
  CorporateInvoice,
  loadCorporatePlan,
  saveCorporatePlan,
} from "@/lib/corporateData";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";

export default function CorporateSubscriptionsPage() {
  const { showToast } = useToast();
  const [currentPlanId, setCurrentPlanId] = useState<string>("");
  const [extraCredits, setExtraCredits] = useState(0);
  const [isBackendPopupOpen, setIsBackendPopupOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<CorporateInvoice | null>(null);
  const [corpDetails, setCorpDetails] = useState({
    companyName: "Waydart Private Limited",
    authName: "Kiruthika R",
    email: "billing@company.com",
    gstNumber: "",
  });

  useEffect(() => {
    setCurrentPlanId(loadCorporatePlan());
    const profile = loadCorporateProfileLocally();
    if (profile) {
      setCorpDetails({
        companyName: profile.companyName || "Waydart Private Limited",
        authName: profile.authFullName || "Kiruthika R",
        email: profile.authEmail || profile.officialEmail || "billing@company.com",
        gstNumber: profile.gstNumber || "",
      });
    }
  }, []);

  const currentPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId) || null;

  const handleSelectPlan = (planId: string) => {
    setCurrentPlanId(planId);
    saveCorporatePlan(planId);
    setIsBackendPopupOpen(true);
  };

  const handlePurchaseCredits = () => {
    setExtraCredits((prev) => prev + 10);
    showToast("10 Extra Expert Interview credits added to your account!");
  };

  const totalInterviews = 20 + extraCredits;
  const remainingInterviews = 14 + extraCredits;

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

        <button
          onClick={() => setSelectedInvoice(INITIAL_INVOICES[0])}
          className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download Last Statement</span>
        </button>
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
                    : currentPlan.price === "₹0"
                    ? "Free forever — upgrade anytime as your legal team grows."
                    : "Billed monthly. Next renewal on Nov 14, 2026."}
                </p>
              </div>
              <ul className="space-y-1.5 pt-1">
                {(currentPlan ? currentPlan.features : SUBSCRIPTION_PLANS[0].features)
                  .slice(0, 3)
                  .map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0">
            <button
              onClick={() =>
                document.getElementById("pricing-tiers")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
            >
              Modify Features
            </button>
          </div>
        </div>

        {/* Usage Credits Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#003EA8] via-[#004CDA] to-[#0055F6] p-6 text-white shadow-xl shadow-blue-600/20 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Usage Credits</h3>
          </div>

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
                    width: `${Math.min(100, (remainingInterviews / totalInterviews) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-blue-100">Document Downloads</span>
                <span>852 / 1000 Remaining</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: "85%" }} />
              </div>
            </div>
          </div>

          <button
            onClick={handlePurchaseCredits}
            className="w-full py-2.5 rounded-2xl bg-white text-[#0055F6] hover:bg-blue-50 active:scale-95 font-bold text-xs shadow-sm transition-all"
          >
            Purchase Extra Credits
          </button>
        </div>
      </div>

      {/* Pricing Tiers */}
      <div id="pricing-tiers" className="space-y-5 pt-2">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Ready to scale your legal operations?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Switch plans anytime. Upgrades are applied immediately to your enterprise workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isActive = plan.id === currentPlanId;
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
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-xs font-semibold text-slate-400">
                          {plan.period}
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
                      Selected Plan
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan.id)}
                      className="w-full py-2.5 rounded-2xl text-xs font-bold transition-all border border-slate-200 hover:bg-[#0055F6] hover:border-[#0055F6] hover:text-white text-slate-700 bg-white cursor-pointer"
                    >
                      {plan.id === "enterprise"
                        ? "Contact Sales"
                        : plan.price === "₹0"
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
              {INITIAL_INVOICES.map((inv) => (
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

      {/* Popup Modal on Select Plan click */}
      <Modal
        isOpen={isBackendPopupOpen}
        onClose={() => setIsBackendPopupOpen(false)}
        title="Subscription Notice"
        maxWidth="max-w-sm"
      >
        <div className="flex flex-col items-center text-center space-y-4 py-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0055F6] flex items-center justify-center">
            <Info className="w-6 h-6" />
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-800">
            Still working on backend
          </p>
          <button
            type="button"
            onClick={() => setIsBackendPopupOpen(false)}
            className="w-full py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs sm:text-sm font-bold transition-all"
          >
            OK
          </button>
        </div>
      </Modal>

      {/* Printable Subscription Invoice Modal */}
      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title="Subscription Tax Invoice"
        maxWidth="max-w-2xl"
      >
        {selectedInvoice && (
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

              {/* Line Items Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    <tr>
                      <th className="py-2.5 px-3">Subscription Plan / Description</th>
                      <th className="py-2.5 px-3 text-right">Amount Paid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    <tr>
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-800">
                          CounselCore {selectedInvoice.planName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Recurring Enterprise Subscription (Monthly / Annual Billing)
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                        {selectedInvoice.amount}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Summary */}
              <div className="flex justify-end">
                <div className="w-full sm:w-72 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">Subscription Fee</span>
                    <span className="font-mono font-bold text-slate-900">
                      {selectedInvoice.amount}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">Taxes (GST Included)</span>
                    <span className="font-mono font-bold text-slate-700">Included</span>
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
                  <p>Computer-generated tax invoice. Automatically dispatched via email.</p>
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
                onClick={() =>
                  showToast(`Invoice ${selectedInvoice.id} sent to ${corpDetails.email}!`)
                }
                className="px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-[#0055F6] hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send to Email</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 active:scale-95"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
