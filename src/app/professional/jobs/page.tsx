"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Filter,
  SlidersHorizontal,
  X,
  ArrowRight,
  FileText,
  Upload,
  Check,
} from "@/components/ui/Icons";
import { Job } from "@/data/mock";
import {
  getJobs,
  getSavedJobIds,
  toggleSaveJob,
  getApplications,
  addApplication,
  getUserProfile,
  getSession,
} from "@/lib/mockStore";
import { useToast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { FILTER_LOAD_MS } from "@/lib/loading";
import {
  ProfessionalJobsSkeleton,
  JobCardSkeleton,
  Skeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

const PRACTICE_AREAS = [
  "Corporate Law",
  "Commercial Contracts",
  "Direct Taxation",
  "GST & Indirect Taxes",
  "Statutory Audit",
  "Secretarial & Compliance",
  "SEBI Regulations",
  "NCLT & Insolvency",
  "Intellectual Property",
  "Labour & Employment",
  "Banking & Finance",
];

const WORK_MODES = ["Remote", "Hybrid", "On-site"];
const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract", "Retainer"];
const EXPERIENCE_LEVELS = [
  { label: "< 3 years", value: "0-3" },
  { label: "3 - 5 years", value: "3-5" },
  { label: "5 - 8 years", value: "5-8" },
  { label: "8+ years", value: "8+" },
];

export default function JobsPage() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);

  // Search & Filters state
  const [keyword, setKeyword] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedPracticeAreas, setSelectedPracticeAreas] = useState<string[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>([]);
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string>("");
  const [sortBy, setSortBy] = useState<"recent" | "pay" | "exp">("recent");
  const [visibleCount, setVisibleCount] = useState<number>(10);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Apply Modal state
  const [selectedJobForApply, setSelectedJobForApply] = useState<Job | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [expectedPay, setExpectedPay] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [storeReady, setStoreReady] = useState(false);

  // Load jobs and sync with store
  useEffect(() => {
    function loadData() {
      const allJobs = getJobs();
      setJobs(allJobs);
      setSavedJobIds(getSavedJobIds());
      const apps = getApplications().filter((a) => a.type === "job");
      setAppliedJobIds(apps.map((a) => a.listingId));

      const profile = getUserProfile();
      const session = getSession();
      if (profile) {
        setApplicantName(String(profile.fullName || session?.user?.fullName || ""));
        setApplicantEmail(String(profile.email || session?.user?.email || ""));
        setApplicantPhone(String(profile.phone || ""));
        setResumeName(String(profile.resumeName || ""));
      } else if (session?.user) {
        setApplicantName(session.user.fullName || "");
        setApplicantEmail(session.user.email || "");
      }
      setStoreReady(true);
    }

    loadData();
    window.addEventListener("counselcore_store_updated", loadData);
    return () => window.removeEventListener("counselcore_store_updated", loadData);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-jobs", {
    ready: storeReady,
  });
  const isFiltering = useLoadingOnChange(
    [
      keyword,
      locationQuery,
      sortBy,
      selectedPracticeAreas,
      selectedWorkModes,
      selectedEmploymentTypes,
      selectedExperience,
    ],
    FILTER_LOAD_MS,
    250
  );
  const { run: handleLoadMore, pending: isLoadingMore } = useAsyncAction(
    async () => {
      setVisibleCount((prev) => prev + 10);
    },
    FILTER_LOAD_MS
  );
  const { run: runApplySubmit, pending: isSubmittingApply } = useAsyncAction(
    async () => {
      if (!selectedJobForApply) return;
      addApplication({
        type: "job",
        listingId: selectedJobForApply.id,
        title: selectedJobForApply.title,
        company: selectedJobForApply.company || selectedJobForApply.corporateName || "",
        corporateName: selectedJobForApply.corporateName || selectedJobForApply.company,
        practiceArea: selectedJobForApply.practiceArea,
        location: selectedJobForApply.location,
        status: "Applied",
        appliedDate: new Date().toISOString(),
        proposedAmount: expectedPay || selectedJobForApply.salaryRange,
        notes: coverNote ? `Cover Note: ${coverNote}` : undefined,
      });

      setAppliedJobIds((prev) => [...prev, selectedJobForApply.id]);
      setSelectedJobForApply(null);
      showToast("Application submitted successfully to corporate HR!", "success");
    }
  );

  const handleToggleSave = (jobId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const isSaved = toggleSaveJob(jobId);
    setSavedJobIds(getSavedJobIds());
    showToast(isSaved ? "Job bookmarked to saved listings" : "Job removed from saved listings", "info");
  };

  const handleOpenApply = (job: Job, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (appliedJobIds.includes(job.id)) {
      showToast("You have already applied for this opening.", "info");
      return;
    }
    setSelectedJobForApply(job);
    setExpectedPay(job.salaryRange.split("-")[0]?.trim() || "");
    setCoverNote("");
  };

  const handleSubmitApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobForApply) return;
    void runApplySubmit();
  };

  const clearAllFilters = () => {
    setKeyword("");
    setLocationQuery("");
    setSelectedPracticeAreas([]);
    setSelectedWorkModes([]);
    setSelectedEmploymentTypes([]);
    setSelectedExperience("");
    setVisibleCount(10);
  };

  const hasActiveFilters =
    keyword ||
    locationQuery ||
    selectedPracticeAreas.length > 0 ||
    selectedWorkModes.length > 0 ||
    selectedEmploymentTypes.length > 0 ||
    selectedExperience;

  // Filter & sort logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Keyword
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        const matchTitle = job.title.toLowerCase().includes(q);
        const matchCorp = (job.corporateName || job.company).toLowerCase().includes(q);
        const matchArea = job.practiceArea.toLowerCase().includes(q);
        const matchTags = (job.tags || job.practiceAreaTags || []).some((t: string) => t.toLowerCase().includes(q));
        if (!matchTitle && !matchCorp && !matchArea && !matchTags) return false;
      }

      // Location
      if (locationQuery.trim()) {
        const lq = locationQuery.toLowerCase();
        if (!job.location.toLowerCase().includes(lq)) return false;
      }

      // Practice Area
      if (selectedPracticeAreas.length > 0) {
        if (!selectedPracticeAreas.includes(job.practiceArea)) return false;
      }

      // Work Mode
      if (selectedWorkModes.length > 0) {
        if (!selectedWorkModes.includes(job.workMode)) return false;
      }

      // Employment Type
      if (selectedEmploymentTypes.length > 0) {
        if (!selectedEmploymentTypes.includes(job.employmentType)) return false;
      }

      // Experience Level
      if (selectedExperience) {
        const expStr = job.experience.toLowerCase();
        if (selectedExperience === "0-3" && !expStr.includes("1") && !expStr.includes("2") && !expStr.includes("3")) {
          return false;
        }
        if (selectedExperience === "3-5" && !expStr.includes("3") && !expStr.includes("4") && !expStr.includes("5")) {
          return false;
        }
        if (selectedExperience === "5-8" && !expStr.includes("5") && !expStr.includes("6") && !expStr.includes("7") && !expStr.includes("8")) {
          return false;
        }
        if (selectedExperience === "8+" && !expStr.includes("8") && !expStr.includes("9") && !expStr.includes("10") && !expStr.includes("12")) {
          return false;
        }
      }

      return true;
    });
  }, [
    jobs,
    keyword,
    locationQuery,
    selectedPracticeAreas,
    selectedWorkModes,
    selectedEmploymentTypes,
    selectedExperience,
  ]);

  const sortedJobs = useMemo(() => {
    return [...filteredJobs].sort((a, b) => {
      if (sortBy === "pay") {
        const getVal = (s: string) => {
          const m = s.match(/\d+/);
          return m ? parseInt(m[0], 10) : 0;
        };
        return getVal(b.salaryRange) - getVal(a.salaryRange);
      }
      if (sortBy === "exp") {
        const getExp = (s: string) => {
          const m = s.match(/\d+/);
          return m ? parseInt(m[0], 10) : 0;
        };
        return getExp(b.experience) - getExp(a.experience);
      }
      return 0; // default recent order in mock
    });
  }, [filteredJobs, sortBy]);

  const displayedJobs = sortedJobs.slice(0, visibleCount);

  if (isPageLoading) {
    return <ProfessionalJobsSkeleton />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <PageHeader
        title="Verified Corporate Job Openings"
        description="Retainers, in-house counsel appointments, and senior corporate advisory positions from enterprise clients"
      />

      {/* Naukri-Style Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3 sm:p-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
          {/* Keyword Field */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by job title, practice area, or enterprise name..."
              className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] focus:bg-white transition-colors"
            />
          </div>

          {/* Location Field */}
          <div className="md:col-span-4 relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="City, state, or 'Remote'..."
              className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] focus:bg-white transition-colors"
            />
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              title="Open Filters"
              className={`py-2.5 px-4 rounded-full border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all shrink-0 ${
                hasActiveFilters
                  ? "bg-[#0055F6] text-white border-[#0055F6] shadow-sm shadow-blue-500/20"
                  : "bg-white border-slate-200 text-slate-700 hover:border-[#0055F6] hover:text-[#0055F6]"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <button
              type="button"
              onClick={() => {
                // Focus triggers memo filter automatically
                setVisibleCount(10);
              }}
              className="flex-1 py-2.5 px-5 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm shadow-blue-500/20 active:scale-95 transition-all"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Active filters:</span>
            {keyword && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold">
                Keyword: {keyword}
                <button type="button" onClick={() => setKeyword("")} className="hover:text-blue-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {locationQuery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold">
                Location: {locationQuery}
                <button type="button" onClick={() => setLocationQuery("")} className="hover:text-blue-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedPracticeAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold"
              >
                {area}
                <button
                  type="button"
                  onClick={() => setSelectedPracticeAreas((prev) => prev.filter((a) => a !== area))}
                  className="hover:text-blue-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedWorkModes.map((mode) => (
              <span
                key={mode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold"
              >
                {mode}
                <button
                  type="button"
                  onClick={() => setSelectedWorkModes((prev) => prev.filter((m) => m !== mode))}
                  className="hover:text-blue-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedEmploymentTypes.map((type) => (
              <span
                key={type}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold"
              >
                {type}
                <button
                  type="button"
                  onClick={() => setSelectedEmploymentTypes((prev) => prev.filter((t) => t !== type))}
                  className="hover:text-blue-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {selectedExperience && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-semibold">
                Exp: {selectedExperience}
                <button type="button" onClick={() => setSelectedExperience("")} className="hover:text-blue-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-bold text-red-600 hover:underline ml-1"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Full-Width Job Cards Results List */}
      <div className="space-y-4">
          {/* Top Results Bar */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3.5 px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-semibold text-slate-600">
              {isFiltering ? (
                <Skeleton variant="text" className="h-4 w-48" />
              ) : (
                <>
                  Showing <strong className="text-slate-900">{filteredJobs.length}</strong> verified corporate openings
                </>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#0055F6]"
              >
                <option value="recent">Most Recent</option>
                <option value="pay">Highest Compensation</option>
                <option value="exp">Experience Level</option>
              </select>
            </div>
          </div>

          {/* Job Cards */}
          {isFiltering ? (
            <div role="status" aria-busy="true" className="space-y-3.5">
              <span className="sr-only">Loading</span>
              <JobCardSkeleton variant="professional" />
              <JobCardSkeleton variant="professional" />
              <JobCardSkeleton variant="professional" />
            </div>
          ) : displayedJobs.length === 0 ? (
            <EmptyState
              title="No matching job openings found"
              description="Try adjusting your keyword, location query, or filters to discover relevant opportunities."
              actionLabel="Clear all filters"
              onAction={clearAllFilters}
            />
          ) : (
            <div className="space-y-3.5">
              {displayedJobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                const isApplied = appliedJobIds.includes(job.id);

                return (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:border-[#0055F6]/40 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Logo and Titles */}
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center font-black text-[#0055F6] text-base shrink-0 shadow-2xs">
                          {(job.corporateName || job.company).substring(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <Link
                            href={`/professional/jobs/${job.id}`}
                            className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0055F6] transition-colors line-clamp-1"
                          >
                            {job.title}
                          </Link>
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 flex-wrap">
                            <span className="flex items-center gap-1">
                              <Building2 className="w-3.5 h-3.5 text-slate-400" />
                              <span>{job.corporateName || job.company}</span>
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Verified Corporate
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bookmark Icon */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleSave(job.id, e)}
                        className={`p-2 rounded-full border transition-colors shrink-0 ${
                          isSaved
                            ? "bg-blue-50 border-blue-200 text-[#0055F6]"
                            : "border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                        }`}
                        title={isSaved ? "Remove from bookmarks" : "Save job"}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-slate-600 font-medium mt-3 line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>

                    {/* Meta Highlights Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 pt-3.5 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{job.salaryRange}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <Briefcase className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{job.experience}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">Posted {job.postedDate}</span>
                      </div>
                    </div>

                    {/* Tags and CTA */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full">
                          {job.practiceArea}
                        </span>
                        <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {job.workMode}
                        </span>
                        <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {job.employmentType}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          href={`/professional/jobs/${job.id}`}
                          className="px-4 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
                        >
                          View Details
                        </Link>

                        {isApplied ? (
                          <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1 cursor-default">
                            <Check className="w-3.5 h-3.5" /> Applied
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => handleOpenApply(job, e)}
                            className="px-5 py-1.5 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs transition-all active:scale-95 flex items-center gap-1"
                          >
                            <span>Easy Apply</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination / Load More */}
          {!isFiltering && filteredJobs.length > visibleCount && (
            <div className="space-y-3.5 pt-2">
              {isLoadingMore && (
                <div role="status" aria-busy="true" className="space-y-3.5">
                  <span className="sr-only">Loading</span>
                  <JobCardSkeleton variant="professional" />
                  <JobCardSkeleton variant="professional" />
                  <JobCardSkeleton variant="professional" />
                </div>
              )}
              <div className="text-center pt-2">
                <ActionButton
                  type="button"
                  pending={isLoadingMore}
                  pendingLabel="Loading openings..."
                  shimmerVariant="light"
                  onClick={() => void handleLoadMore()}
                  className="px-6 py-2.5 rounded-full border border-slate-300 hover:bg-white text-slate-700 text-xs font-bold shadow-2xs hover:shadow-sm transition-all disabled:opacity-80"
                >
                  Load More Openings ({filteredJobs.length - visibleCount} remaining)
                </ActionButton>
              </div>
            </div>
          )}
      </div>

      {/* Filter Modal inside Filter Icon */}
      <Modal
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filter Job Openings"
        maxWidth="max-w-lg"
      >
        <div className="space-y-5">
          {/* Practice Area */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Practice Area</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-1">
              {PRACTICE_AREAS.map((area) => {
                const checked = selectedPracticeAreas.includes(area);
                const count = jobs.filter((j) => j.practiceArea === area).length;
                return (
                  <label
                    key={area}
                    className="flex items-center justify-between text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer p-2 rounded-xl bg-slate-50/70 border border-slate-100"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedPracticeAreas((prev) => [...prev, area]);
                          } else {
                            setSelectedPracticeAreas((prev) => prev.filter((a) => a !== area));
                          }
                        }}
                        className="rounded text-[#0055F6] focus:ring-[#0055F6] w-3.5 h-3.5 shrink-0"
                      />
                      <span className="truncate">{area}</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono ml-1">({count})</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Work Mode & Employment Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Work Mode</h4>
              <div className="space-y-1.5">
                {WORK_MODES.map((mode) => (
                  <label key={mode} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedWorkModes.includes(mode)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedWorkModes((prev) => [...prev, mode]);
                        } else {
                          setSelectedWorkModes((prev) => prev.filter((m) => m !== mode));
                        }
                      }}
                      className="rounded text-[#0055F6] w-3.5 h-3.5"
                    />
                    <span>{mode}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Employment Type</h4>
              <div className="space-y-1.5">
                {EMPLOYMENT_TYPES.map((type) => (
                  <label key={type} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedEmploymentTypes.includes(type)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedEmploymentTypes((prev) => [...prev, type]);
                        } else {
                          setSelectedEmploymentTypes((prev) => prev.filter((t) => t !== type));
                        }
                      }}
                      className="rounded text-[#0055F6] w-3.5 h-3.5"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Level */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Experience Level</h4>
            <div className="grid grid-cols-2 gap-2">
              {EXPERIENCE_LEVELS.map((exp) => (
                <label key={exp.value} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="expLevelModal"
                    checked={selectedExperience === exp.value}
                    onChange={() => setSelectedExperience(exp.value)}
                    className="text-[#0055F6] w-3.5 h-3.5"
                  />
                  <span>{exp.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-bold text-slate-500 hover:text-red-600"
            >
              Reset All
            </button>
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold shadow-sm"
            >
              Show {filteredJobs.length} Openings
            </button>
          </div>
        </div>
      </Modal>

      {/* Apply Modal */}
      <Modal
        isOpen={Boolean(selectedJobForApply)}
        onClose={() => setSelectedJobForApply(null)}
        title={selectedJobForApply ? `Easy Apply: ${selectedJobForApply.title}` : "Apply for Job"}
        maxWidth="max-w-xl"
      >
        {selectedJobForApply && (
          <form onSubmit={handleSubmitApply} className="space-y-4">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">{selectedJobForApply.corporateName || selectedJobForApply.company}</p>
                <p className="text-slate-500">{selectedJobForApply.location} • {selectedJobForApply.salaryRange}</p>
              </div>
              <span className="font-bold text-[#0055F6] bg-white px-2.5 py-1 rounded-lg border border-blue-200">
                {selectedJobForApply.employmentType}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Full Name</label>
                <input
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Email Address</label>
                <input
                  type="email"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Expected Compensation</label>
                <input
                  type="text"
                  value={expectedPay}
                  onChange={(e) => setExpectedPay(e.target.value)}
                  placeholder="e.g. ₹22,00,000 / year"
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>

            {/* Resume Section */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Attached Resume</label>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-700 font-semibold truncate pr-2">
                  <FileText className="w-4 h-4 text-[#0055F6] shrink-0" />
                  <span className="truncate">{resumeName || "Professional_Profile_Resume.pdf"}</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                  Ready
                </span>
              </div>
            </div>

            {/* Cover Note */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Short Cover Pitch <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={3}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="Summarize your relevant bar admissions, statutory audit track record, or corporate deal experience..."
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedJobForApply(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
              <ActionButton
                type="submit"
                pending={isSubmittingApply}
                pendingLabel="Submitting..."
                className="px-6 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-sm shadow-blue-500/20 disabled:opacity-80"
              >
                Submit Application
              </ActionButton>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
