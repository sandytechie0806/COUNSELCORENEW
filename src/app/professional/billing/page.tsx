"use client";

import React, { useState, useMemo, useEffect } from "react";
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
  Search,
  Printer,
  X,
  ArrowRight,
  Download,
  Building2,
  FileText,
  DollarSign,
  Send,
} from "@/components/ui/Icons";
import { Transaction } from "@/data/mock";
import Button from "@/components/ui/Button";
import {
  getTransactions,
  getBillingSummary,
  getBankDetails,
  saveBankDetails,
  requestPayout,
  getUserProfile,
  getSession,
} from "@/lib/mockStore";
import { calcSettlement } from "@/lib/settlement";
import { formatDateDDMMMYYYY } from "@/lib/dateUtils";
import { useToast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import { Logo } from "@/components/ui/Logo";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { FILTER_LOAD_MS, MODAL_LOAD_MS } from "@/lib/loading";
import {
  ProfessionalBillingSkeleton,
  TransactionRowSkeleton,
  ModalBodySkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function ProfessionalBillingPage() {
  const { showToast } = useToast();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState(getBillingSummary());
  const [bankDetails, setBankDetails] = useState(getBankDetails());

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  // Modals
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState("");

  const [showManageBank, setShowManageBank] = useState(false);
  const [bankForm, setBankForm] = useState({ ...bankDetails });

  // Invoice Modal
  const [selectedTxnForInvoice, setSelectedTxnForInvoice] = useState<Transaction | null>(null);
  const [storeReady, setStoreReady] = useState(false);

  const profile = getUserProfile();
  const session = getSession();
  const professionalName = String(profile?.fullName || session?.user?.fullName || "Adv. Surya V");
  const professionalRole = String(profile?.role || "Advocate & Legal Counsel");
  const professionalEmail = String(profile?.email || session?.user?.email || "counsel@counselcore.com");

  useEffect(() => {
    function refreshData() {
      setTransactions(getTransactions());
      setSummary(getBillingSummary());
      setBankDetails(getBankDetails());
      setStoreReady(true);
    }

    refreshData();
    window.addEventListener("counselcore_store_updated", refreshData);
    return () => window.removeEventListener("counselcore_store_updated", refreshData);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-billing", {
    ready: storeReady,
  });
  const isFilteringTxns = useLoadingOnChange(
    [searchQuery, typeFilter],
    FILTER_LOAD_MS,
    250
  );
  const isInvoiceLoading = useSimulatedLoading(
    selectedTxnForInvoice?.id || "none",
    { ms: MODAL_LOAD_MS, ready: Boolean(selectedTxnForInvoice) }
  );
  const { run: runPayoutSubmit, pending: isSubmittingPayout } = useAsyncAction(
    async (num: number) => {
      const ok = requestPayout(num);
      setShowPayoutModal(false);
      if (ok) {
        showToast(
          `Payout request of ₹${num.toLocaleString("en-IN")} submitted to ${bankDetails.bankName}!`,
          "success"
        );
      }
    }
  );

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== "All") {
        if (typeFilter === "Milestone" && t.status !== "Paid") return false;
        if (typeFilter === "Escrow" && t.status !== "In Escrow") return false;
        if (typeFilter === "Payout" && t.projectId !== "PAYOUT") return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = t.projectTitle.toLowerCase().includes(q);
        const matchCorp = t.clientCompany.toLowerCase().includes(q);
        const matchId = t.id.toLowerCase().includes(q);
        const matchDesc = t.description?.toLowerCase().includes(q) || false;
        if (!matchTitle && !matchCorp && !matchId && !matchDesc) return false;
      }
      return true;
    });
  }, [transactions, typeFilter, searchQuery]);

  const handleOpenPayout = () => {
    if (summary.availableForPayoutNet <= 0) {
      showToast("No cleared funds available for payout at this time.", "info");
      return;
    }
    setPayoutAmount(summary.availableForPayoutNet.toString());
    setShowPayoutModal(true);
  };

  const handleConfirmPayout = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(payoutAmount, 10);
    if (isNaN(num) || num <= 0) {
      showToast("Please enter a valid payout amount.", "error");
      return;
    }
    if (num > summary.availableForPayoutNet) {
      showToast("Requested amount exceeds available cleared balance.", "error");
      return;
    }

    void runPayoutSubmit(num);
  };

  const handleSaveBank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bankForm.bankName.trim() || !bankForm.accountNumber.trim() || !bankForm.ifsc.trim()) {
      showToast("Please fill in all mandatory bank fields.", "error");
      return;
    }
    saveBankDetails({
      ...bankForm,
      accountHolder: professionalName,
    });
    setBankDetails({
      ...bankForm,
      accountHolder: professionalName,
    });
    setShowManageBank(false);
    showToast("Bank payout account updated successfully!", "success");
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  if (isPageLoading) {
    return <ProfessionalBillingSkeleton />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Settlement & Financial Escrow"
        description="Milestone disbursements, 3% platform settlement, and withdrawals."
      />

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">Total Earned (Net)</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight truncate">
              {summary.formattedTotalEarnedNet}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0055F6] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">In Escrow (Net)</p>
            <p className="text-xl sm:text-2xl font-black text-[#0055F6] tracking-tight truncate">
              {summary.formattedInEscrowNet}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">Pending Clearance</p>
            <p className="text-xl sm:text-2xl font-black text-amber-600 tracking-tight truncate">
              {summary.formattedPendingClearanceNet}
            </p>
          </div>
        </div>

        <div className="bg-blue-50/60 rounded-2xl p-4 sm:p-5 border border-blue-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white text-[#0055F6] border border-blue-100 flex items-center justify-center shrink-0">
            <CreditCard className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#0055F6] uppercase tracking-wider truncate">Available for Payout</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight truncate">
              {summary.formattedAvailableForPayoutNet}
            </p>
          </div>
        </div>
      </div>

      {/* Connected Bank Account Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] shrink-0">
            <Landmark className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {bankDetails.bankName} • {bankDetails.accountNumber}
              </h3>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Verified Wire Payout
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Beneficiary: <strong className="text-slate-800">{professionalName}</strong> • IFSC:{" "}
              <strong className="text-slate-800 font-mono">{bankDetails.ifsc}</strong> • Account Type:{" "}
              <span className="text-slate-700 font-semibold">{bankDetails.accountType || "Current Account"}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setBankForm({ ...bankDetails, accountHolder: professionalName });
            setShowManageBank(true);
          }}
          className="px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors flex items-center gap-1.5 shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5 text-[#0055F6]" />
          <span>Manage Account</span>
        </button>
      </div>

      {/* Transactions & Settlements Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-slate-900">Transactions & Settlement Invoices</h3>
            <p className="text-xs text-slate-500 font-medium">
              3% statutory CounselCore platform fee deducted at milestone release
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions..."
                className="pl-8 pr-3 py-1.5 bg-slate-50 rounded-full border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#0055F6]"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
            >
              <option value="All">All Types</option>
              <option value="Milestone">Milestone Releases</option>
              <option value="Escrow">In Escrow</option>
              <option value="Payout">Payout Withdrawals</option>
            </select>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-3 px-2.5 sm:px-3">Date &amp; ID</th>
                <th className="py-3 px-2.5 sm:px-3">Project / Corporate</th>
                <th className="py-3 px-2.5 sm:px-3 text-right whitespace-nowrap">Gross Amount</th>
                <th className="py-3 px-2.5 sm:px-3 text-right whitespace-nowrap">Platform Fee (3%)</th>
                <th className="py-3 px-2.5 sm:px-3 text-right whitespace-nowrap">Net Payout</th>
                <th className="py-3 px-2.5 sm:px-3 text-center">Status</th>
                <th className="py-3 px-2.5 sm:px-3 text-center whitespace-nowrap">Payment Date</th>
                <th className="py-3 px-2.5 sm:px-3 text-right">Invoice</th>
              </tr>
            </thead>
            {isFilteringTxns ? (
              <TransactionRowSkeleton rows={4} />
            ) : (
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No transactions match your query.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => {
                  const isPaid = txn.status === "Paid";
                  const paymentDateText = formatDateDDMMMYYYY(txn.date);
                  return (
                  <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 px-2.5 sm:px-3 whitespace-nowrap">
                      <p className="font-bold text-slate-900">{txn.date}</p>
                      <p className="font-mono text-[11px] text-slate-400">{txn.id}</p>
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 min-w-[160px] max-w-[240px]">
                      <p className="font-bold text-slate-900 line-clamp-1">{txn.projectTitle}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{txn.clientCompany}</span>
                      </p>
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-right font-mono font-bold text-slate-800 whitespace-nowrap">
                      {txn.formattedGross}
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-right font-mono text-red-600 whitespace-nowrap">
                      -{txn.formattedPlatformFee}
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                      {txn.formattedNet}
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-center whitespace-nowrap">
                      <StatusBadge status={txn.status} />
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-block font-mono text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          isPaid
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-blue-50 text-[#0055F6] border-blue-200"
                        }`}
                      >
                        {paymentDateText}
                      </span>
                    </td>

                    <td className="py-3 px-2.5 sm:px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedTxnForInvoice(txn)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-slate-200 hover:border-[#0055F6] text-slate-700 hover:text-[#0055F6] text-xs font-semibold hover:bg-blue-50/50 transition-colors"
                      >
                        <ArrowDownToLine className="w-3.5 h-3.5" />
                        <span>Invoice</span>
                      </button>
                    </td>
                  </tr>
                  );
                })
              )}
            </tbody>
            )}
          </table>
        </div>
      </div>

      {/* Manage Bank Account Modal */}
      <Modal
        isOpen={showManageBank}
        onClose={() => setShowManageBank(false)}
        title="Manage Bank Settlement Account"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSaveBank} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Account Holder Name
            </label>
            <input
              type="text"
              value={professionalName}
              disabled
              className="w-full px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-not-allowed"
            />
            <p className="text-[11px] text-slate-400 mt-0.5">Synced automatically with verified professional profile.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Bank Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={bankForm.bankName}
              onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
              placeholder="e.g. HDFC Bank / ICICI Bank / State Bank of India"
              required
              className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Account Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={bankForm.rawAccountNumber || bankForm.accountNumber}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setBankForm({
                  ...bankForm,
                  rawAccountNumber: val,
                  accountNumber: `•••• ${val.slice(-4)}`,
                });
              }}
              placeholder="Enter full bank account number"
              required
              className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                IFSC Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={bankForm.ifsc}
                onChange={(e) => setBankForm({ ...bankForm, ifsc: e.target.value.toUpperCase() })}
                placeholder="e.g. HDFC0001234"
                required
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm uppercase font-mono focus:outline-none focus:border-[#0055F6]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Account Type</label>
              <select
                value={bankForm.accountType || "Current Account"}
                onChange={(e) => setBankForm({ ...bankForm, accountType: e.target.value })}
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              >
                <option value="Current Account">Current Account</option>
                <option value="Savings Account">Savings Account</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowManageBank(false)}
              className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs"
            >
              Save Bank Details
            </button>
          </div>
        </form>
      </Modal>

      {/* Request Payout Modal */}
      <Modal
        isOpen={showPayoutModal}
        onClose={() => setShowPayoutModal(false)}
        title="Request Cleared Payout Withdrawal"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleConfirmPayout} className="space-y-4">
          <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-100 space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-semibold">Available for Payout:</span>
              <span className="text-base font-black text-slate-900">{summary.formattedAvailableForPayoutNet}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Funds are transferred via automated NEFT / RTGS to your registered settlement bank account.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Destination Bank Account
            </label>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-0.5">
              <p className="font-bold text-slate-800">{bankDetails.bankName} ({bankDetails.accountNumber})</p>
              <p className="text-slate-500 font-mono">IFSC: {bankDetails.ifsc} • Beneficiary: {professionalName}</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Withdrawal Amount (₹) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="1"
              max={summary.availableForPayoutNet}
              value={payoutAmount}
              onChange={(e) => setPayoutAmount(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-sm font-mono font-bold focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button
              variant="outline"
              size="md"
              shape="rounded"
              onClick={() => setShowPayoutModal(false)}
            >
              Cancel
            </Button>
            <ActionButton
              type="submit"
              variant="primary"
              size="md"
              shape="rounded"
              pending={isSubmittingPayout}
              pendingLabel="Processing Wire..."
            >
              Confirm Payout
            </ActionButton>
          </div>
        </form>
      </Modal>

      {/* Printable Settlement Invoice Modal */}
      <Modal
        isOpen={Boolean(selectedTxnForInvoice)}
        onClose={() => setSelectedTxnForInvoice(null)}
        title="Settlement Invoice & Payout Voucher"
        maxWidth="max-w-2xl"
      >
        {selectedTxnForInvoice &&
          (isInvoiceLoading ? (
            <ModalBodySkeleton rows={3} />
          ) : (
            <div className="space-y-6">
            {/* Printable Document Sheet Container */}
            <div id="settlement-invoice-printable" className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl space-y-4 text-slate-900">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-200">
                <div>
                  <Logo size="md" />
                  <p className="text-[11px] text-slate-500 mt-1">Institutional Legal & Financial Escrow Gateway</p>
                  <p className="text-[11px] text-slate-500">CIN: U74140DL2026PTC398210 • GSTIN: 07AAACC4921E1Z8</p>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100 inline-block">
                    Settlement Voucher
                  </span>
                  <p className="font-mono text-sm font-bold text-slate-900 mt-1">INV-{selectedTxnForInvoice.id}</p>
                  <p className="text-xs text-slate-500">Date: {selectedTxnForInvoice.date}</p>
                </div>
              </div>

              {/* Billed To / Issued By Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Corporate Client</p>
                  <p className="font-bold text-slate-900 text-sm">{selectedTxnForInvoice.clientCompany}</p>
                  <p className="text-slate-500">Enterprise Escrow Account</p>
                  <p className="text-slate-500">Engagement: {selectedTxnForInvoice.projectTitle}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Accredited Professional</p>
                  <p className="font-bold text-slate-900 text-sm">{professionalName}</p>
                  <p className="text-slate-500">{professionalRole}</p>
                  <p className="text-slate-500">{professionalEmail}</p>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700">
                    <tr>
                      <th className="py-2.5 px-3">Description / Milestone Deliverable</th>
                      <th className="py-2.5 px-3 text-right">Gross Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    <tr>
                      <td className="py-3 px-3">
                        <p className="font-bold text-slate-800">{selectedTxnForInvoice.milestoneName || selectedTxnForInvoice.projectTitle}</p>
                        <p className="text-[11px] text-slate-500">Verified institutional deliverable under milestone schedule</p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                        {selectedTxnForInvoice.formattedGross}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Settlement Summary Breakdown */}
              <div className="flex justify-end">
                <div className="w-full sm:w-72 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-600">Milestone Gross Value</span>
                    <span className="font-mono font-bold text-slate-900">{selectedTxnForInvoice.formattedGross}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100 text-red-600">
                    <span>Less: Platform Fee (3%)</span>
                    <span className="font-mono font-bold">-{selectedTxnForInvoice.formattedPlatformFee}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-t border-slate-200 text-sm font-black text-slate-900 bg-slate-50 px-2 rounded-lg">
                    <span>Net Disbursed</span>
                    <span className="font-mono text-emerald-700">{selectedTxnForInvoice.formattedNet}</span>
                  </div>
                </div>
              </div>

              {/* Settlement Footer / Disbursal Details */}
              <div className="pt-4 border-t border-slate-200 text-[11px] text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-700">Disbursal Method: {selectedTxnForInvoice.method}</p>
                  <p>Escrow Settlement Ref: SHA256-CC-{(selectedTxnForInvoice.id).replace(/\D/g, "")}94821</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-semibold text-emerald-700 flex items-center gap-1 sm:justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Escrow Status: {selectedTxnForInvoice.escrowStatus || "Settled"}
                  </p>
                  <p>This is a computer generated statutory settlement voucher.</p>
                </div>
              </div>
            </div>

            {/* Print & Close Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button
                variant="outline"
                size="sm"
                shape="rounded"
                onClick={() => setSelectedTxnForInvoice(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                shape="rounded"
                leftIcon={<Printer />}
                onClick={handlePrintInvoice}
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
