"use client";

import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle2,
  Download,
  CreditCard,
  Sparkles,
  FileText,
  Filter,
  ArrowUpDown,
} from "lucide-react";
import {
  SUBSCRIPTION_PLANS,
  INITIAL_INVOICES,
  loadCorporatePlan,
  saveCorporatePlan,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";

export default function CorporateSubscriptionsPage() {
  const { showToast } = useToast();
  const [currentPlanId, setCurrentPlanId] = useState("professional");
  const [extraCredits, setExtraCredits] = useState(0);

  useEffect(() => {
    setCurrentPlanId(loadCorporatePlan());
  }, []);

  const currentPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId) || SUBSCRIPTION_PLANS[1];

  const handleSelectPlan = (planId: string, planName: string) => {
    if (planId === currentPlanId) return;
    if (planId === "enterprise") {
      showToast("Enterprise inquiry sent! Our account team will contact you within 24h.");
      return;
    }
    setCurrentPlanId(planId);
    saveCorporatePlan(planId);
    showToast(`Subscription successfully updated to ${planName} Plan!`);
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
          onClick={() => showToast("Downloading latest statement INV-2026-1014.pdf...")}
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
                  {currentPlan.name} Plan
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Billed monthly. Next renewal on Nov 14, 2026.
                </p>
              </div>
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
            </div>
          </div>

          <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0055F6] border border-blue-200 text-[11px] font-bold uppercase tracking-wider self-start sm:self-end">
              Current Plan
            </span>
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
        <div className="rounded-3xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] p-6 text-white shadow-xl shadow-blue-600/20 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">Usage Credits</h3>
            <Sparkles className="w-4 h-4 text-blue-200" />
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
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all ${
                  isActive
                    ? "bg-white border-2 border-[#0055F6] shadow-xl shadow-blue-500/10"
                    : "bg-white border border-slate-200/80 shadow-xs hover:border-slate-300"
                }`}
              >
                {isActive && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0055F6] text-white text-[10px] font-black uppercase tracking-wider shadow-sm whitespace-nowrap">
                    Currently Active
                  </span>
                )}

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
                    <div className="w-full py-2.5 rounded-2xl bg-slate-100 text-slate-600 text-xs font-bold text-center">
                      Current Selection
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSelectPlan(plan.id, plan.name)}
                      className={`w-full py-2.5 rounded-2xl text-xs font-bold transition-all ${
                        plan.id === "business"
                          ? "bg-[#0055F6] hover:bg-[#0047D4] text-white shadow-md shadow-blue-500/20"
                          : "border border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6] text-slate-700 bg-white"
                      }`}
                    >
                      {plan.id === "starter"
                        ? "Downgrade"
                        : plan.id === "enterprise"
                        ? "Contact Sales"
                        : "Upgrade Now"}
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
                      onClick={() => showToast(`Downloading ${inv.id}.pdf...`)}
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
    </div>
  );
}
