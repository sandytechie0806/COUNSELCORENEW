"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, XCircle, ArrowUpRight, Building2, Calendar, IndianRupee, FileText } from "lucide-react";

export default function ProfessionalApplicationsPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");
  const [selectedApp, setSelectedApp] = useState<any | null>(null);

  const applications = [
    {
      id: "APP-101",
      title: "Annual Audit & Compliance Support",
      company: "ABC Industries Pvt. Ltd.",
      appliedDate: "02 Nov 2026",
      proposedRate: "₹1,50,000",
      status: "Accepted",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      notes: "Agreement created and sent for digital signature.",
    },
    {
      id: "APP-102",
      title: "GST Filing & Tax Advisory",
      company: "Velan Traders",
      appliedDate: "04 Nov 2026",
      proposedRate: "₹45,000",
      status: "Pending", // Or Shortlisted
      displayStatus: "Shortlisted",
      statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
      notes: "Company shortlisted your profile and requested introductory discussion.",
    },
    {
      id: "APP-103",
      title: "Financial Statement Preparation",
      company: "GreenLeaf Exports",
      appliedDate: "06 Nov 2026",
      proposedRate: "₹60,000",
      status: "Pending",
      displayStatus: "Pending",
      statusColor: "bg-amber-50 text-amber-600 border-amber-100",
      notes: "Application under corporate review committee.",
    },
    {
      id: "APP-104",
      title: "Company ROC Compliance",
      company: "Sri Lakshmi Enterprises",
      appliedDate: "30 Oct 2026",
      proposedRate: "₹35,000",
      status: "Rejected",
      statusColor: "bg-red-50 text-red-600 border-red-100",
      notes: "Project requirements changed by corporate client.",
    },
    {
      id: "APP-105",
      title: "Statutory Tax Filing FY 25-26",
      company: "TechNova Solutions",
      appliedDate: "08 Nov 2026",
      proposedRate: "₹80,000",
      status: "Accepted",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      notes: "Proposal accepted. Work to commence next week.",
    },
    {
      id: "APP-106",
      title: "Internal Audit & Risk Assessment",
      company: "Kaveri Logistics",
      appliedDate: "09 Nov 2026",
      proposedRate: "₹1,20,000",
      status: "Pending",
      displayStatus: "Pending",
      statusColor: "bg-amber-50 text-amber-600 border-amber-100",
      notes: "Proposal viewed by client.",
    },
  ];

  const filteredApps = applications.filter((app) => {
    if (filter === "all") return true;
    return app.status.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Applications & Proposals
        </h1>
        <p className="text-slate-500 font-medium text-base mt-1">
          Track all your applications and proposals in one place.
        </p>
      </div>

      {/* Tabs Filter Bar matching Page 17 */}
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {[
          { key: "all", label: "All (12)" },
          { key: "pending", label: "Pending (4)" },
          { key: "accepted", label: "Accepted (2)" },
          { key: "rejected", label: "Rejected (3)" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              filter === tab.key
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Applications List Card matching Page 17 */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
        <div className="divide-y divide-slate-100">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 first:pt-2 last:pb-2 hover:bg-slate-50/70 p-3 rounded-2xl transition-colors"
            >
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{app.title}</h3>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">{app.company}</p>
                <div className="flex items-center gap-2 sm:gap-4 mt-2 text-xs font-semibold text-slate-400 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {app.appliedDate}
                  </span>
                  <span>•</span>
                  <span className="text-slate-700">Proposal: {app.proposedRate}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                <span
                  className={`px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-bold border ${app.statusColor}`}
                >
                  {app.displayStatus || app.status}
                </span>

                <button
                  onClick={() => setSelectedApp(app)}
                  className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {selectedApp.id}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{selectedApp.title}</h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Company</span>
                <span className="font-bold text-slate-800">{selectedApp.company}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Proposed Amount</span>
                <span className="font-bold text-slate-800">{selectedApp.proposedRate}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Application Status</span>
                <span className="font-bold text-[#0055F6]">{selectedApp.displayStatus || selectedApp.status}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl text-xs text-slate-600">
                <p className="font-semibold text-slate-800 mb-1">Status Notes:</p>
                {selectedApp.notes}
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold shadow-md shadow-blue-500/20"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

