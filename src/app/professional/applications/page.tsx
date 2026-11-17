"use client";

import React, { useState, useMemo } from "react";
import {
  Calendar,
  Search,
  ArrowUpDown,
  Building2,
  CheckCircle2,
  Clock,
  XCircle,
  FileText,
  IndianRupee,
  Briefcase,
} from "lucide-react";
import { MOCK_APPLICATIONS, MockApplication } from "@/lib/mockData";
import Modal from "@/components/common/Modal";
import EmptyState from "@/components/common/EmptyState";

export default function ProfessionalApplicationsPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "highest_rate" | "lowest_rate">("newest");
  const [selectedApp, setSelectedApp] = useState<MockApplication | null>(null);

  const applications = MOCK_APPLICATIONS;

  // Filter and sort computation
  const filteredApps = useMemo(() => {
    return applications
      .filter((app) => {
        if (filter !== "all" && app.status.toLowerCase() !== filter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            app.title.toLowerCase().includes(q) ||
            app.company.toLowerCase().includes(q) ||
            app.id.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "highest_rate") return b.numericRate - a.numericRate;
        if (sortBy === "lowest_rate") return a.numericRate - b.numericRate;
        // Default newest
        return b.id.localeCompare(a.id);
      });
  }, [applications, filter, searchQuery, sortBy]);

  const allCount = applications.length;
  const pendingCount = applications.filter((a) => a.status === "Pending").length;
  const acceptedCount = applications.filter((a) => a.status === "Accepted").length;
  const rejectedCount = applications.filter((a) => a.status === "Rejected").length;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Applications & Proposals
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
          Review, track, and manage all your submitted enterprise proposals in one place.
        </p>
      </div>

      {/* Search Bar & Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search proposals by title, client, or ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0055F6] shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0055F6] shadow-2xs"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="highest_rate">Sort: Highest Rate</option>
            <option value="lowest_rate">Sort: Lowest Rate</option>
          </select>
        </div>
      </div>

      {/* Tabs Filter Bar (Counts match mock data exactly) */}
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {[
          { key: "all", label: `All (${allCount})` },
          { key: "pending", label: `Pending (${pendingCount})` },
          { key: "accepted", label: `Accepted (${acceptedCount})` },
          { key: "rejected", label: `Rejected (${rejectedCount})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              filter === tab.key
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Applications List Card */}
      {filteredApps.length === 0 ? (
        <EmptyState
          title="No Applications Found"
          description={
            searchQuery
              ? `No proposals match "${searchQuery}". Try adjusting your keywords.`
              : "No proposals found in this category tab."
          }
          actionText="Reset Filters"
          onAction={() => {
            setSearchQuery("");
            setFilter("all");
          }}
        />
      ) : (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="divide-y divide-slate-100">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 first:pt-1 last:pb-1 hover:bg-slate-50/70 p-3 rounded-2xl transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {app.id}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                      {app.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                    {app.company}
                  </p>
                  <div className="flex items-center gap-2 sm:gap-4 mt-2 text-xs font-semibold text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {app.appliedDate}
                    </span>
                    <span>•</span>
                    <span className="text-slate-800 font-bold">
                      Proposed: {app.proposedRate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${app.statusColor}`}
                  >
                    {app.displayStatus}
                  </span>

                  <button
                    onClick={() => setSelectedApp(app)}
                    className="px-5 py-2 rounded-full border border-slate-200 hover:border-[#0055F6] hover:bg-blue-50/40 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all"
                  >
                    View Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Details & Status Stepper Modal */}
      {selectedApp && (
        <Modal
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
          title={selectedApp.title}
          subtitle={`Application ID: ${selectedApp.id} • ${selectedApp.company}`}
        >
          <div className="space-y-6">
            {/* Status Stepper (Applied -> Shortlisted -> Under Review -> Accepted) */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                Proposal Lifecycle
              </p>
              {selectedApp.status === "Rejected" ? (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-red-900">Application Closed</h4>
                    <p className="text-xs text-red-700 font-medium mt-0.5">
                      {selectedApp.notes}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div className="grid grid-cols-4 gap-2 text-center relative z-10">
                    {[
                      { step: 1, label: "Applied" },
                      { step: 2, label: "Shortlisted" },
                      { step: 3, label: "Under Review" },
                      { step: 4, label: "Accepted" },
                    ].map((s) => {
                      const isDone = selectedApp.step >= s.step;
                      const isCurrent = selectedApp.step === s.step;
                      return (
                        <div key={s.step} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                              isDone
                                ? "bg-[#0055F6] text-white shadow-sm shadow-blue-500/25"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : s.step}
                          </div>
                          <span
                            className={`text-xs mt-1.5 font-bold ${
                              isCurrent
                                ? "text-[#0055F6]"
                                : isDone
                                ? "text-slate-800"
                                : "text-slate-400"
                            }`}
                          >
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Proposal Details Table */}
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Corporate Entity</span>
                <span className="font-bold text-slate-900">{selectedApp.company}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Submission Date</span>
                <span className="font-bold text-slate-900">{selectedApp.appliedDate}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Proposed Compensation</span>
                <span className="font-bold text-slate-900">{selectedApp.proposedRate}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Current Status</span>
                <span className="font-bold text-[#0055F6]">{selectedApp.displayStatus}</span>
              </div>
            </div>

            {/* Status Notes */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-900">Enterprise Review Notes:</p>
              <p className="leading-relaxed font-medium">{selectedApp.notes}</p>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4] transition-all shadow-sm shadow-blue-500/20"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
