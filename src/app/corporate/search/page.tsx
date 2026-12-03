"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  MapPin,
  Calendar,
  IndianRupee,
  Bookmark,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "@/components/ui/Icons";
import {
  CorporateProfessional,
  ProfessionType,
  AvailabilityType,
  loadCorporateProfessionals,
  saveCorporateProfessionals,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";
import CandidateProfileModal from "@/components/corporate/CandidateProfileModal";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { FILTER_LOAD_MS } from "@/lib/loading";
import {
  CorporateSearchSkeleton,
  ProfessionalCardSkeleton,
  Skeleton,
} from "@/components/ui/skeleton";

function SearchProfessionalsContent() {
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [professionals, setProfessionals] = useState<CorporateProfessional[]>([]);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [professionFilter, setProfessionFilter] = useState<"All" | ProfessionType>("All");
  const [practiceArea, setPracticeArea] = useState("All");
  const [minExp, setMinExp] = useState("");
  const [maxExp, setMaxExp] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState<"All" | AvailabilityType>("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"relevance" | "experience">("relevance");
  const [selectedCandidate, setSelectedCandidate] = useState<CorporateProfessional | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [storeReady, setStoreReady] = useState(false);

  const activeFilterCount =
    (professionFilter !== "All" ? 1 : 0) +
    (practiceArea !== "All" ? 1 : 0) +
    (minExp ? 1 : 0) +
    (maxExp ? 1 : 0) +
    (locationQuery.trim() ? 1 : 0) +
    (availabilityFilter !== "All" ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  useEffect(() => {
    setProfessionals(loadCorporateProfessionals());
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-search", { ready: storeReady });
  const isFiltering = useLoadingOnChange(
    [
      query,
      sortBy,
      professionFilter,
      practiceArea,
      availabilityFilter,
      minExp,
      maxExp,
      locationQuery,
      verifiedOnly,
    ],
    FILTER_LOAD_MS,
    250
  );

  useEffect(() => {
    const qParam = searchParams.get("q");
    if (qParam) setQuery(qParam);
  }, [searchParams]);

  const handleResetFilters = () => {
    setQuery("");
    setProfessionFilter("All");
    setPracticeArea("All");
    setMinExp("");
    setMaxExp("");
    setLocationQuery("");
    setAvailabilityFilter("All");
    setVerifiedOnly(false);
    setSortBy("relevance");
  };

  const handleToggleShortlist = (id: string) => {
    const updated = professionals.map((p) =>
      p.id === id ? { ...p, shortlisted: !p.shortlisted } : p
    );
    setProfessionals(updated);
    saveCorporateProfessionals(updated);
    if (selectedCandidate?.id === id) {
      setSelectedCandidate({ ...selectedCandidate, shortlisted: !selectedCandidate.shortlisted });
    }
    const target = updated.find((p) => p.id === id);
    showToast(
      target?.shortlisted
        ? `${target.name} added to Shortlisted Candidates`
        : `${target?.name} removed from Shortlist`
    );
  };

  const filteredProfessionals = useMemo(() => {
    return professionals
      .filter((p) => {
        if (verifiedOnly && !p.verified) return false;
        if (professionFilter !== "All" && p.profession !== professionFilter) return false;
        if (practiceArea !== "All" && p.practiceArea !== practiceArea) return false;
        if (availabilityFilter !== "All" && p.availability !== availabilityFilter) return false;
        if (minExp && p.experienceYears < Number(minExp)) return false;
        if (maxExp && p.experienceYears > Number(maxExp)) return false;
        if (
          locationQuery.trim() &&
          !p.location.toLowerCase().includes(locationQuery.trim().toLowerCase())
        ) {
          return false;
        }
        if (query.trim()) {
          const q = query.trim().toLowerCase();
          const haystack = `${p.name} ${p.title} ${p.profession} ${p.practiceArea} ${p.location} ${p.skills.join(" ")} ${p.bio}`.toLowerCase();
          const tokens = q.split(/\s+/).filter((t) => t.length > 2);
          if (tokens.length > 0 && !tokens.some((tok) => haystack.includes(tok))) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "experience") return b.experienceYears - a.experienceYears;
        return b.aiMatch - a.aiMatch;
      });
  }, [
    professionals,
    verifiedOnly,
    professionFilter,
    practiceArea,
    availabilityFilter,
    minExp,
    maxExp,
    locationQuery,
    query,
    sortBy,
  ]);

  const practiceAreas = [
    "All",
    "Indirect Tax",
    "Corporate Law",
    "FEMA & Regulatory",
    "Intellectual Property",
    "Litigation & Arbitration",
  ];

  if (isPageLoading) {
    return <CorporateSearchSkeleton />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Search Bar + Filter Icon Button */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#0055F6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: 'Find me a CA with 10 years experience in Indirect Tax in Mumbai'..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0055F6] transition-all"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            title="Open Filters"
            className={`px-4 sm:px-5 py-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shrink-0 ${
              activeFilterCount > 0
                ? "bg-[#0055F6] text-white border-[#0055F6] shadow-md shadow-blue-500/20"
                : "bg-white text-slate-700 border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="ml-0.5 text-[11px] font-black">({activeFilterCount})</span>
            )}
          </button>
        </div>
      </div>

      {/* Full-Width Results Column */}
      <div className="space-y-4">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              {isFiltering ? (
                <Skeleton variant="text" className="h-7 w-40 rounded-lg mb-1" />
              ) : (
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {filteredProfessionals.length} Results
                  {query.trim() ? ` for "${query.trim()}"` : ""}
                </h1>
              )}
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Found accredited experts matching your enterprise criteria
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0055F6]"
              >
                <option value="relevance">Best Match</option>
                <option value="experience">Highest Experience</option>
              </select>
            </div>
          </div>

          {/* Candidate Cards */}
          {isFiltering ? (
            <div role="status" aria-busy="true" className="space-y-4">
              <span className="sr-only">Loading</span>
              <ProfessionalCardSkeleton />
              <ProfessionalCardSkeleton />
              <ProfessionalCardSkeleton />
              <ProfessionalCardSkeleton />
            </div>
          ) : filteredProfessionals.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 border border-slate-100 text-center space-y-3">
              <Search className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-lg font-extrabold text-slate-900">No Matching Experts Found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Try clearing some filters or broadening your semantic search query.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-full bg-[#0055F6] text-white text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProfessionals.map((pro) => {
                const initials = pro.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2);

                return (
                  <div
                    key={pro.id}
                    className="relative bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs hover:shadow-lg hover:border-[#0055F6]/30 transition-all"
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      {/* Left Avatar */}
                      <div className="flex md:flex-col items-center md:items-center gap-3 shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white font-black text-lg flex items-center justify-center shadow-md shadow-blue-500/20">
                          {initials}
                        </div>
                      </div>

                      {/* Middle Info */}
                      <div className="flex-1 space-y-2.5 min-w-0 md:pr-28">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-extrabold text-slate-900">{pro.name}</h3>
                          </div>
                          <p className="text-xs font-bold text-[#0055F6] mt-0.5">
                            {pro.profession} • {pro.experienceYears} Years Exp.
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {pro.bio}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {pro.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] font-bold text-slate-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {pro.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {pro.availability}
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-800 font-bold">
                            <IndianRupee className="w-3.5 h-3.5 text-[#0055F6]" />
                            {pro.compensation}
                          </span>
                        </div>
                      </div>

                      {/* Right Actions */}
                      <div className="flex flex-row md:flex-col justify-end gap-2.5 shrink-0 md:pt-8">
                        <button
                          type="button"
                          onClick={() => handleToggleShortlist(pro.id)}
                          className={`flex-1 md:flex-none px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                            pro.shortlisted
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                              : "bg-[#0055F6] hover:bg-[#0047D4] text-white shadow-sm shadow-blue-500/20"
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${pro.shortlisted ? "fill-emerald-600" : ""}`}
                          />
                          <span>{pro.shortlisted ? "Shortlisted" : "Shortlist"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedCandidate(pro)}
                          className="flex-1 md:flex-none px-5 py-2.5 rounded-2xl border border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6] bg-white text-slate-700 text-xs font-bold transition-all"
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Pagination Indicator */}
              <div className="pt-2 flex items-center justify-center gap-2">
                <button
                  disabled
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-400"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="w-9 h-9 rounded-xl bg-[#0055F6] text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  1
                </span>
                <button
                  disabled
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-400"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
      </div>

      {/* Filter Modal inside Filter Icon */}
      <Modal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        title="Filter Professionals"
        maxWidth="max-w-lg"
      >
        <div className="space-y-5">
          {/* Profession */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Profession
            </label>
            <select
              value={professionFilter}
              onChange={(e) => setProfessionFilter(e.target.value as "All" | ProfessionType)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-[#0055F6]"
            >
              {(
                [
                  "All",
                  "Advocate",
                  "Chartered Accountant (CA)",
                  "Company Secretary (CS)",
                ] as const
              ).map((prof) => (
                <option key={prof} value={prof}>
                  {prof === "All" ? "All Professions" : prof}
                </option>
              ))}
            </select>
          </div>

          {/* Practice Area */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Practice Area
            </label>
            <select
              value={practiceArea}
              onChange={(e) => setPracticeArea(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-[#0055F6]"
            >
              {practiceAreas.map((area) => (
                <option key={area} value={area}>
                  {area === "All" ? "All Practice Areas" : area}
                </option>
              ))}
            </select>
          </div>

          {/* Years of Experience & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Years of Experience
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={minExp}
                  onChange={(e) => setMinExp(e.target.value)}
                  placeholder="Min"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
                <input
                  type="number"
                  min={0}
                  value={maxExp}
                  onChange={(e) => setMaxExp(e.target.value)}
                  placeholder="Max"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Location (State / City)
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="e.g., Mumbai, Bengaluru"
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Availability
            </label>
            <div className="flex flex-wrap gap-2">
              {(["All", "Remote", "Hybrid", "Onsite"] as const).map((avail) => (
                <button
                  key={avail}
                  type="button"
                  onClick={() => setAvailabilityFilter(avail)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    availabilityFilter === avail
                      ? "bg-[#0055F6] text-white border-[#0055F6]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {avail}
                </button>
              ))}
            </div>
          </div>

          {/* Verification */}
          <div>
            <button
              type="button"
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-xs font-bold transition-all ${
                verifiedOnly
                  ? "bg-blue-50 text-[#0055F6] border-blue-200"
                  : "bg-slate-50 text-slate-600 border-slate-200"
              }`}
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Professionals Only</span>
              </span>
              <span>{verifiedOnly ? "ON" : "OFF"}</span>
            </button>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFilterOpen(false)}
              className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all"
            >
              {isFiltering ? (
                <span className="inline-flex items-center gap-1.5">
                  Show <Skeleton variant="text" onDark className="h-3.5 w-6 inline-block" /> Results
                </span>
              ) : (
                `Show ${filteredProfessionals.length} Results`
              )}
            </button>
          </div>
        </div>
      </Modal>

      <CandidateProfileModal
        professional={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        onToggleShortlist={handleToggleShortlist}
        onScheduleInterview={(cand) => showToast(`Interview scheduled with ${cand.name}!`)}
      />
    </div>
  );
}

export default function SearchProfessionalsPage() {
  return (
    <Suspense fallback={<CorporateSearchSkeleton />}>
      <SearchProfessionalsContent />
    </Suspense>
  );
}
