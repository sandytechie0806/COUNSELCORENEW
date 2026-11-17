"use client";

import React, { useState } from "react";
import {
  IndianRupee,
  CheckCircle2,
  Clock,
  Landmark,
  Edit3,
  Calendar,
  CreditCard,
  ArrowDownToLine,
  ShieldCheck,
} from "lucide-react";
import { MOCK_BILLING } from "@/lib/mockData";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";

export default function ProfessionalBillingPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"transactions" | "payouts">("transactions");
  const [showManageBank, setShowManageBank] = useState(false);

  const [bankDetails, setBankDetails] = useState({
    bankName: MOCK_BILLING.bankDetails.bankName,
    accountNumber: MOCK_BILLING.bankDetails.accountNumber,
    ifsc: MOCK_BILLING.bankDetails.ifsc,
    accountHolder: MOCK_BILLING.bankDetails.accountHolder,
  });

  const [editForm, setEditForm] = useState({ ...bankDetails });

  const handleOpenBankModal = () => {
    setEditForm({ ...bankDetails });
    setShowManageBank(true);
  };

  const handleSaveBank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.accountHolder || !editForm.bankName || !editForm.accountNumber || !editForm.ifsc) {
      showToast("Please fill in all bank account fields", "error");
      return;
    }
    setBankDetails({ ...editForm });
    setShowManageBank(false);
    showToast("Bank payout account updated successfully!");
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Title & Subtext */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Earnings & Payments
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
          Review your institutional retainer earnings, milestone escrow releases, and bank payouts.
        </p>
      </div>

      {/* 3 Top KPI Cards (Reconciled with Mock Data) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Total Earnings
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {MOCK_BILLING.totalEarnings}
          </p>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Across 3 enterprise engagements
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Received Payouts
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 tracking-tight">
            {MOCK_BILLING.received}
          </p>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Transferred directly to bank
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            In Milestone Escrow
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0055F6] tracking-tight">
            {MOCK_BILLING.pending}
          </p>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Awaiting final client milestone signoff
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
        {/* Toggle Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("transactions")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "transactions"
                  ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Transactions ({MOCK_BILLING.transactions.length})
            </button>
            <button
              onClick={() => setActiveTab("payouts")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === "payouts"
                  ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Bank Payouts ({MOCK_BILLING.payouts.length})
            </button>
          </div>

          <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0055F6]" />
            <span>Escrow Protected by Razorpay Institutional</span>
          </div>
        </div>

        {/* Tab 1: Transactions Table */}
        {activeTab === "transactions" && (
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="pb-3.5">Invoice ID</th>
                  <th className="pb-3.5">Engagement Project</th>
                  <th className="pb-3.5">Amount</th>
                  <th className="pb-3.5">Status</th>
                  <th className="pb-3.5">Release Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {MOCK_BILLING.transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 font-bold text-slate-900 font-mono text-xs">
                      {txn.id}
                    </td>
                    <td className="py-4">
                      <p className="font-bold text-slate-900 truncate max-w-xs">{txn.project}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{txn.method}</p>
                    </td>
                    <td className="py-4 font-extrabold text-slate-900">{txn.amount}</td>
                    <td className="py-4">
                      {txn.status === "Paid" ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0055F6] border border-blue-100">
                          <Clock className="w-3.5 h-3.5" /> In Escrow
                        </span>
                      )}
                    </td>
                    <td className="py-4 text-xs font-semibold text-slate-500">{txn.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Payouts Table */}
        {activeTab === "payouts" && (
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="pb-3.5">Payout Reference</th>
                  <th className="pb-3.5">Amount</th>
                  <th className="pb-3.5">Destination</th>
                  <th className="pb-3.5">Status</th>
                  <th className="pb-3.5">Transfer Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {MOCK_BILLING.payouts.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 font-bold text-slate-900 font-mono text-xs">{pay.id}</td>
                    <td className="py-4 font-extrabold text-slate-900">{pay.amount}</td>
                    <td className="py-4 text-slate-600 text-xs font-semibold">
                      {pay.destination}
                    </td>
                    <td className="py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {pay.status}
                      </span>
                    </td>
                    <td className="py-4 text-xs font-semibold text-slate-500">{pay.payoutDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Method / Connected Bank Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] shrink-0">
            <Landmark className="w-6 h-6" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Direct Payout Account
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 truncate">
              {bankDetails.bankName} • {bankDetails.accountNumber} ({bankDetails.accountHolder})
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenBankModal}
          className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-slate-200 hover:border-[#0055F6] text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all flex items-center justify-center gap-2 shrink-0 hover:bg-blue-50/40"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Manage Account</span>
        </button>
      </div>

      {/* Manage Bank Modal with Accessible Modal Component */}
      <Modal
        isOpen={showManageBank}
        onClose={() => setShowManageBank(false)}
        title="Manage Bank Payout Account"
        subtitle="Funds from approved milestones are automatically credited here."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSaveBank} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">
              Account Holder Name
            </label>
            <input
              type="text"
              required
              value={editForm.accountHolder}
              onChange={(e) => setEditForm({ ...editForm, accountHolder: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#0055F6] outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Bank Name</label>
            <input
              type="text"
              required
              value={editForm.bankName}
              onChange={(e) => setEditForm({ ...editForm, bankName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#0055F6] outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">Account Number</label>
            <input
              type="text"
              required
              value={editForm.accountNumber}
              onChange={(e) => setEditForm({ ...editForm, accountNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#0055F6] outline-none font-mono"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 mb-1.5 block">IFSC Code</label>
            <input
              type="text"
              required
              value={editForm.ifsc}
              onChange={(e) => setEditForm({ ...editForm, ifsc: e.target.value.toUpperCase() })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#0055F6] outline-none font-mono uppercase"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowManageBank(false)}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4] transition-all shadow-md shadow-blue-500/20 active:scale-95"
            >
              Save Account
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
