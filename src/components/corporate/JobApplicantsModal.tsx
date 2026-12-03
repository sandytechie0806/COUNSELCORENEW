"use client";

import React, { useState, useMemo } from "react";
import Modal from "@/components/common/Modal";
import { CorporateJob, CorporateProfessional } from "@/lib/corporateData";
import { matchPercent } from "@/lib/matchUtils";
import {
  MapPin,
  Briefcase,
  Users,
  Search,
  ChevronDown,
} from "@/components/ui/Icons";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { FILTER_LOAD_MS, MODAL_LOAD_MS } from "@/lib/loading";
import { ModalBodySkeleton, ListRowSkeleton } from "@/components/ui/skeleton";

interface JobApplicantsModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: CorporateJob | null;
  applicants: CorporateProfessional[];
  onViewProfile: (professional: CorporateProfessional) => void;
  onToggleShortlist: (id: string) => void;
}

export default function JobApplicantsModal({
  isOpen,
  onClose,
  job,
  applicants,
  onViewProfile,
  onToggleShortlist,
}: JobApplicantsModalProps) {
  const [declinedIds, setDeclinedIds] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"match" | "exp" | "name">("match");
  const [searchFilter, setSearchFilter] = useState("");
  const isModalLoading = useSimulatedLoading(
    isOpen && job ? job.id : "closed",
    { ms: MODAL_LOAD_MS, ready: isOpen && Boolean(job) }
  );
  const isFiltering = useLoadingOnChange(
    [searchFilter, sortBy],
    FILTER_LOAD_MS,
    250
  );

  const handleDecline = (id: string) => {
    setDeclinedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const processedApplicants = useMemo(() => {
    if (!job) return [];
    return applicants
      .map((cand, idx) => {
        const score = matchPercent(job, cand);
        // Deterministic applied dates
        const daysAgo = (idx % 5) + 1;
        const appliedDate = `${28 - daysAgo}-Nov-2026`;
        return {
          ...cand,
          calculatedMatch: score,
          appliedDate,
        };
      })
      .filter((item) => {
        if (!searchFilter.trim()) return true;
        const q = searchFilter.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.profession.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === "exp") return b.experienceYears - a.experienceYears;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return b.calculatedMatch - a.calculatedMatch;
      });
  }, [job, applicants, sortBy, searchFilter]);

  if (!job) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Applicants — ${job.title}`}
      maxWidth="max-w-3xl"
    >
      {isModalLoading ? (
        <ModalBodySkeleton rows={4} />
      ) : (
        <div className="space-y-4">
        {/* Header Controls: Search + Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search by name, profession, or city..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0055F6]"
            >
              <option value="match">Profile Match: High to Low</option>
              <option value="exp">Highest Experience</option>
              <option value="name">Candidate Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Applicants List */}
        {isFiltering ? (
          <div role="status" aria-busy="true">
            <span className="sr-only">Loading</span>
            <ListRowSkeleton rows={4} />
          </div>
        ) : processedApplicants.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <Users className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">No applicants found</p>
            <p className="text-xs text-slate-400">
              {job.applicantsCount === 0
                ? "This job role currently has 0 applicants."
                : "No applicants matched your search filter."}
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {processedApplicants.map((cand) => {
              const initials = cand.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2);
              const isDeclined = declinedIds.includes(cand.id);

              return (
                <div
                  key={cand.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isDeclined
                      ? "bg-slate-50/70 border-slate-200 opacity-60"
                      : "bg-white border-slate-200/80 hover:border-blue-200 hover:shadow-xs"
                  }`}
                >
                  {/* Left: Avatar + Details */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white font-black text-xs flex items-center justify-center shrink-0">
                      {initials}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 text-sm truncate">
                          {cand.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#0055F6] text-[10px] font-extrabold shrink-0">
                          Profile Match {cand.calculatedMatch}%
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mt-0.5">
                        <span className="font-semibold text-slate-700">{cand.profession}</span>
                        <span>•</span>
                        <span>{cand.experienceYears} yrs exp</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {cand.location}
                        </span>
                        <span>•</span>
                        <span className="text-slate-400">Applied {cand.appliedDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    {isDeclined ? (
                      <span className="text-xs font-bold text-rose-500 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-100">
                        Declined
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onViewProfile(cand)}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all"
                        >
                          View Profile
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleShortlist(cand.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            cand.shortlisted
                              ? "bg-blue-50 text-[#0055F6] border border-blue-200"
                              : "bg-[#0055F6] hover:bg-[#0047D4] text-white shadow-xs"
                          }`}
                        >
                          {cand.shortlisted ? "Shortlisted" : "Shortlist"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDecline(cand.id)}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-500 text-xs font-bold transition-all"
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      )}
    </Modal>
  );
}
