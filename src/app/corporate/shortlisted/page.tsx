"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  Download,
  Search,
  Trash2,
  LayoutGrid,
  List,
  ArrowRight,
} from "@/components/ui/Icons";
import {
  CorporateProfessional,
  ShortlistStatus,
  loadCorporateProfessionals,
  saveCorporateProfessionals,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import CandidateProfileModal from "@/components/corporate/CandidateProfileModal";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { FILTER_LOAD_MS } from "@/lib/loading";
import {
  CorporateShortlistedSkeleton,
  ProfessionalCardSkeleton,
} from "@/components/ui/skeleton";

const STATUS_BADGE_MAP: Record<ShortlistStatus, string> = {
  Shortlisted: "bg-[#0055F6] text-white",
  "Interview Scheduled": "bg-indigo-600 text-white",
  "Interview Completed": "bg-sky-500 text-white",
  Offered: "bg-emerald-600 text-white",
  Rejected: "bg-rose-500 text-white",
};

export default function ShortlistedCandidatesPage() {
  const { showToast } = useToast();
  const [professionals, setProfessionals] = useState<CorporateProfessional[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [professionFilter, setProfessionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"All" | ShortlistStatus>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCandidate, setSelectedCandidate] = useState<CorporateProfessional | null>(null);
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    setProfessionals(loadCorporateProfessionals());
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-shortlisted", { ready: storeReady });
  const isFiltering = useLoadingOnChange(
    [searchTerm, professionFilter, statusFilter],
    FILTER_LOAD_MS,
    250
  );

  const shortlisted = useMemo(() => {
    return professionals
      .filter((p) => p.shortlisted)
      .filter((p) => {
        if (professionFilter !== "All" && p.profession !== professionFilter) return false;
        if (statusFilter !== "All" && p.shortlistStatus !== statusFilter) return false;
        if (searchTerm.trim()) {
          const q = searchTerm.trim().toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.title.toLowerCase().includes(q) ||
            p.skills.some((s) => s.toLowerCase().includes(q))
          );
        }
        return true;
      });
  }, [professionals, professionFilter, statusFilter, searchTerm]);

  const handleRemoveFromShortlist = (id: string) => {
    const target = professionals.find((p) => p.id === id);
    const updated = professionals.map((p) =>
      p.id === id ? { ...p, shortlisted: false } : p
    );
    setProfessionals(updated);
    saveCorporateProfessionals(updated);
    showToast(`${target?.name || "Candidate"} removed from shortlist`);
  };

  const handleStatusChange = (id: string, newStatus: ShortlistStatus) => {
    const updated = professionals.map((p) =>
      p.id === id ? { ...p, shortlistStatus: newStatus } : p
    );
    setProfessionals(updated);
    saveCorporateProfessionals(updated);
    showToast(`Status updated to "${newStatus}"`);
  };

  const handleExportCsv = () => {
    const headers = ["Name", "Profession", "Title", "Experience", "Location", "Status", "Score"];
    const rows = shortlisted.map((c) => [
      c.name,
      c.profession,
      c.title,
      `${c.experienceYears} yrs`,
      c.location,
      c.shortlistStatus,
      c.score.toString(),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "counselcore-shortlisted-candidates.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Shortlisted candidates exported as CSV!");
  };

  const handleToggleShortlistFromModal = (id: string) => {
    handleRemoveFromShortlist(id);
    setSelectedCandidate(null);
  };

  if (isPageLoading) {
    return <CorporateShortlistedSkeleton />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Shortlisted Candidates
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1 font-medium">
            You have {shortlisted.length} legal &amp; finance professionals bookmarked for current openings.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:border-[#0055F6] hover:text-[#0055F6] text-slate-700 text-xs sm:text-sm font-bold flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export List</span>
          </button>
          <Link
            href="/corporate/search"
            className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Find Talent</span>
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search within shortlist..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#0055F6]"
            />
          </div>

          <select
            value={professionFilter}
            onChange={(e) => setProfessionFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
          >
            <option value="All">Profession: All</option>
            <option value="Advocate">Advocate</option>
            <option value="Chartered Accountant (CA)">Chartered Accountant (CA)</option>
            <option value="Company Secretary (CS)">Company Secretary (CS)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
          >
            <option value="All">Status: All</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Interview Completed">Interview Completed</option>
            <option value="Offered">Offered</option>
            <option value="Rejected">Rejected</option>
          </select>

          {(searchTerm || professionFilter !== "All" || statusFilter !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setProfessionFilter("All");
                setStatusFilter("All");
              }}
              className="text-xs font-bold text-[#0055F6] hover:underline px-2"
            >
              Clear All
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200/80 self-end lg:self-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === "grid" ? "bg-white text-[#0055F6] shadow-2xs" : "text-slate-400"
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === "list" ? "bg-white text-[#0055F6] shadow-2xs" : "text-slate-400"
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cards Grid / List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            : "space-y-4"
        }
      >
        {isFiltering ? (
          <>
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
            <ProfessionalCardSkeleton compact={viewMode === "grid"} />
          </>
        ) : shortlisted.map((cand) => {
          const initials = cand.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2);

          return (
            <div
              key={cand.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs hover:shadow-lg hover:border-[#0055F6]/30 transition-all flex flex-col justify-between gap-4 relative"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div
                    onClick={() => setSelectedCandidate(cand)}
                    className="flex items-center gap-3.5 cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white font-black text-sm flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-extrabold text-slate-900 group-hover:text-[#0055F6] transition-colors">
                          {cand.name}
                        </h3>
                      </div>
                      <p className="text-xs font-medium text-slate-500">{cand.title}</p>
                    </div>
                  </div>

                  <Bookmark className="w-5 h-5 text-[#0055F6] fill-[#0055F6] shrink-0" />
                </div>

                <div className="flex items-center">
                  <span className="text-xs font-bold text-slate-500">
                    {cand.experienceYears}Y EXP • {cand.location}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cand.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-[11px] font-bold text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Selector + Delete */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <select
                  value={cand.shortlistStatus}
                  onChange={(e) =>
                    handleStatusChange(cand.id, e.target.value as ShortlistStatus)
                  }
                  className={`flex-1 px-3 py-2.5 rounded-2xl text-xs font-bold text-center cursor-pointer focus:outline-none transition-all ${
                    STATUS_BADGE_MAP[cand.shortlistStatus]
                  }`}
                >
                  <option value="Shortlisted" className="bg-white text-slate-900">
                    Shortlisted
                  </option>
                  <option value="Interview Scheduled" className="bg-white text-slate-900">
                    Interview Scheduled
                  </option>
                  <option value="Interview Completed" className="bg-white text-slate-900">
                    Interview Completed
                  </option>
                  <option value="Offered" className="bg-white text-slate-900">
                    Offered
                  </option>
                  <option value="Rejected" className="bg-white text-slate-900">
                    Rejected
                  </option>
                </select>

                <button
                  type="button"
                  onClick={() => handleRemoveFromShortlist(cand.id)}
                  title="Remove from shortlist"
                  className="w-10 h-10 rounded-2xl border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-slate-400 flex items-center justify-center transition-all shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Find More Talent Card */}
        <Link
          href="/corporate/search"
          className="rounded-3xl p-6 border-2 border-dashed border-slate-200 bg-slate-50/60 hover:bg-blue-50/40 hover:border-[#0055F6]/50 transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[220px] group"
        >
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#0055F6] shadow-xs group-hover:scale-110 transition-transform">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900">Find More Talent</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-[200px]">
              Discover verified advocates, CAs, and compliance specialists.
            </p>
          </div>
          <span className="text-xs font-bold text-[#0055F6] flex items-center gap-1">
            <span>Go to Search</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>

      <CandidateProfileModal
        professional={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        onToggleShortlist={handleToggleShortlistFromModal}
        onScheduleInterview={(cand) => {
          handleStatusChange(cand.id, "Interview Scheduled");
        }}
      />
    </div>
  );
}
