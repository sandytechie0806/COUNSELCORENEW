"use client";

import React, { useState } from "react";
import {
  IndianRupee,
  CheckCircle2,
  Clock,
  Landmark,
  Edit3,
  ArrowDownToLine,
  Calendar,
  X,
  CreditCard,
} from "lucide-react";

export default function ProfessionalBillingPage() {
  const [activeTab, setActiveTab] = useState<"transactions" | "payouts">("transactions");
  const [showManageBank, setShowManageBank] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    bankName: "HDFC Bank",
    accountNumber: "•••• 4321",
    ifsc: "HDFC0001234",
    accountHolder: "Surya V",
  });

  const transactions = [
    {
      id: "TXN-9021",
      project: "Annual Audit & Compliance",
      amount: "₹50,000",
      status: "Paid",
      date: "02 Nov 2026",
      method: "Razorpay Escrow Transfer",
    },
    {
      id: "TXN-8842",
      project: "GST Filing & Advisory",
      amount: "₹25,000",
      status: "Paid",
      date: "28 Oct 2026",
      method: "NEFT Bank Transfer",
    },
    {
      id: "TXN-9114",
      project: "Financial Statement Preparation",
      amount: "₹25,000",
      status: "Pending",
      date: "05 Nov 2026",
      method: "Milestone Release Awaiting Approval",
    },
  ];

  const payouts = [
    {
      id: "PAY-301",
      amount: "₹75,000",
      payoutDate: "03 Nov 2026",
      destination: "HDFC Bank •••• 4321",
      status: "Credited",
    },
    {
      id: "PAY-289",
      amount: "₹25,000",
      payoutDate: "15 Oct 2026",
      destination: "HDFC Bank •••• 4321",
      status: "Credited",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Title & Subtext matching Page 22 */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Earnings & Payments
        </h1>
        <p className="text-slate-500 font-medium text-base mt-1">
          Track your earnings, payments and withdrawal details.
        </p>
      </div>

      {/* 3 Top KPI Cards matching Page 22 (Responsive grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2">
            Total Earnings
          </p>
          <p className="text-2xl sm:text-3xl font-black text-slate-900">₹1,25,000</p>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2">
            Received
          </p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600">₹1,00,000</p>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] text-center">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2">
            Pending
          </p>
          <p className="text-2xl sm:text-3xl font-black text-amber-500">₹25,000</p>
        </div>
      </div>

      {/* Main Content Area: Tabs + Table matching Page 22 */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] space-y-5 sm:space-y-6">
        {/* Sub Tabs: Transactions / Payouts */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === "transactions"
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("payouts")}
            className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === "payouts"
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Payouts
          </button>
        </div>

        {/* Tab 1: Transactions Table */}
        {activeTab === "transactions" && (
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-4 font-bold">Project / Agreement</th>
                  <th className="pb-4 font-bold">Amount</th>
                  <th className="pb-4 font-bold">Status</th>
                  <th className="pb-4 font-bold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <p className="font-bold text-slate-900">{tx.project}</p>
                      <p className="text-xs text-slate-400 font-semibold">{tx.method}</p>
                    </td>
                    <td className="py-4 font-bold text-slate-900">{tx.amount}</td>
                    <td className="py-4">
                      {tx.status === "Paid" ? (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-600 border border-amber-100">
                          <Clock className="w-3.5 h-3.5" /> Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 text-xs font-semibold text-slate-500">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Payouts */}
        {activeTab === "payouts" && (
          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-4 font-bold">Payout Reference</th>
                  <th className="pb-4 font-bold">Amount</th>
                  <th className="pb-4 font-bold">Destination</th>
                  <th className="pb-4 font-bold">Status</th>
                  <th className="pb-4 font-bold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {payouts.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 font-bold text-slate-900">{pay.id}</td>
                    <td className="py-4 font-black text-slate-900">{pay.amount}</td>
                    <td className="py-4 text-slate-600 text-xs font-semibold">{pay.destination}</td>
                    <td className="py-4">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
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

      {/* Payment Method Card matching Page 22 bottom */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <Landmark className="w-7 h-7 text-[#0055F6] shrink-0" strokeWidth={1.8} />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">Payment Method</h3>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 truncate">
              {bankDetails.bankName} • {bankDetails.accountNumber}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowManageBank(true)}
          className="w-full sm:w-auto px-5 sm:px-6 py-2.5 rounded-full border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all flex items-center justify-center gap-2 shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5" /> Manage
        </button>
      </div>

      {/* Manage Bank Modal */}
      {showManageBank && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900">Manage Bank Payout Account</h3>
              <button
                onClick={() => setShowManageBank(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Account Holder Name</label>
                <input
                  type="text"
                  value={bankDetails.accountHolder}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountHolder: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Bank Name</label>
                <input
                  type="text"
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">Account Number</label>
                <input
                  type="text"
                  value={bankDetails.accountNumber}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 mb-1 block">IFSC Code</label>
                <input
                  type="text"
                  value={bankDetails.ifsc}
                  onChange={(e) => setBankDetails({ ...bankDetails, ifsc: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <button
                onClick={() => setShowManageBank(false)}
                className="px-5 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowManageBank(false)}
                className="px-6 py-2 rounded-full bg-[#0055F6] text-white text-xs font-bold shadow-md shadow-blue-500/20"
              >
                Save Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

