"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Search,
  Building2,
  Clock,
  Briefcase,
  Layers,
  ArrowUpDown,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Trash2,
  Eye,
  DollarSign,
  ArrowRight,
  Send,
  Check,
  Filter,
} from "@/components/ui/Icons";
import { Application, Project } from "@/data/mock";
import { getApplications, removeApplication, getProjects } from "@/lib/mockStore";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { FILTER_LOAD_MS, SECTION_LOAD_MS } from "@/lib/loading";
import {
  ProfessionalApplicationsSkeleton,
  ApplicationCardSkeleton,
} from "@/components/ui/skeleton";

export default function ProfessionalApplicationsPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [applications, setApplications] = useState<Application[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState<"job" | "project">("job");
  const [selectedProjectDetails, setSelectedProjectDetails] = useState<{
    project: Project | null;
    app: Application;
  } | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [draftStatus, setDraftStatus] = useState<string>("All");
  const [draftSort, setDraftSort] = useState<"newest" | "oldest">("newest");

  // Status Stepper Modal
  const [selectedAppForStatus, setSelectedAppForStatus] = useState<Application | null>(null);

  // Withdraw Confirmation Modal
  const [appToWithdraw, setAppToWithdraw] = useState<Application | null>(null);
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    function loadData() {
      setApplications(getApplications());
      setProjects(getProjects());
      setStoreReady(true);
    }
    loadData();
    window.addEventListener("counselcore_store_updated", loadData);
    return () => window.removeEventListener("counselcore_store_updated", loadData);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-applications", {
    ready: storeReady,
  });
  const isTabLoading = useLoadingOnChange([activeTab], SECTION_LOAD_MS, 0);
  const isFiltering = useLoadingOnChange(
    [searchQuery, statusFilter, sortBy],
    FILTER_LOAD_MS,
    250
  );

  const jobApplications = useMemo(
    () => applications.filter((a) => a.type === "job"),
    [applications]
  );

  const projectApplications = useMemo(
    () => applications.filter((a) => a.type === "project"),
    [applications]
  );

  const currentTabApps = activeTab === "job" ? jobApplications : projectApplications;

  const filteredApps = useMemo(() => {
    return currentTabApps
      .filter((app) => {
        if (statusFilter === "Review") {
          if (app.status !== "Applied" && app.status !== "Under Review") return false;
        } else if (statusFilter === "Offered / Closed") {
          if (app.status !== "Accepted" && app.status !== "Rejected") {
            return false;
          }
        } else if (statusFilter !== "All" && app.status !== statusFilter) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = app.title.toLowerCase().includes(q);
          const matchCorp = (app.corporateName || app.company || "").toLowerCase().includes(q);
          const matchArea = (app.practiceArea || "").toLowerCase().includes(q);
          if (!matchTitle && !matchCorp && !matchArea) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "oldest") {
          return new Date(a.appliedDate).getTime() - new Date(b.appliedDate).getTime();
        }
        return new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
      });
  }, [currentTabApps, statusFilter, searchQuery, sortBy]);

  const handleConfirmWithdraw = () => {
    if (!appToWithdraw) return;
    removeApplication(appToWithdraw.id);
    showToast(`Application for "${appToWithdraw.title}" has been withdrawn.`, "info");
    setAppToWithdraw(null);
  };

  const getStepState = (appStatus: Application["status"], stepIndex: number) => {
    // 0: Applied, 1: Under Review, 2: Shortlisted / Interview, 3: Accepted (or Rejected)
    const statusMap: Record<Application["status"], number> = {
      Applied: 0,
      "Under Review": 1,
      Shortlisted: 2,
      Accepted: 3,
      Rejected: 3,
    };
    const currentStep = statusMap[appStatus] ?? 0;

    if (appStatus === "Rejected" && stepIndex === 3) return "rejected";
    if (stepIndex < currentStep) return "completed";
    if (stepIndex === currentStep) return "active";
    return "pending";
  };

  if (isPageLoading) {
    return <ProfessionalApplicationsSkeleton />;
  }

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <PageHeader
        title="My Applications & Proposals"
        description="Track review progress, interviews, and decisions."
      />

      {/* Segmented Tab Switcher */}
      <div className="flex border-b border-slate-200">
        <button
          type="button"
          onClick={() => {
            setActiveTab("job");
            setStatusFilter("All");
          }}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "job"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Jobs Applied ({jobApplications.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("project");
            setStatusFilter("All");
          }}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "project"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Projects Applied ({projectApplications.length})</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 sm:p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Box + Mobile Filter Icon */}
          <div className="flex items-center gap-2.5 flex-1 max-w-md">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab === "job" ? "job" : "project"} applications...`}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#0055F6] focus:bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setDraftStatus(statusFilter);
                setDraftSort(sortBy);
                setIsMobileFilterOpen(true);
              }}
              title="Filters"
              aria-label="Filters"
              className={`sm:hidden w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                statusFilter !== "All" || sortBy !== "newest"
                  ? "bg-blue-50 border-[#0055F6] text-[#0055F6]"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0055F6]"
              }`}
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop Status Dropdown Filter + Sort */}
          <div className="hidden sm:flex items-center gap-2.5 self-end sm:self-auto flex-wrap">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 rounded-full border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3.5 py-2 rounded-full border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
            >
              <option value="newest">Sort: Most Recent</option>
              <option value="oldest">Sort: Oldest</option>
            </select>

            {(searchQuery || statusFilter !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("All");
                }}
                className="text-xs font-semibold text-red-600 hover:underline px-1"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Applications List */}
      {isTabLoading || isFiltering ? (
        <div role="status" aria-busy="true" className="space-y-3.5">
          <span className="sr-only">Loading</span>
          <ApplicationCardSkeleton />
          <ApplicationCardSkeleton />
          <ApplicationCardSkeleton />
        </div>
      ) : filteredApps.length === 0 ? (
        <EmptyState
          title={`No ${activeTab === "job" ? "job applications" : "project proposals"} found`}
          description={
            statusFilter !== "All" || searchQuery
              ? "No applications matched your filter criteria."
              : activeTab === "job"
              ? "You haven't applied to any corporate openings yet. Browse verified openings to get hired."
              : "You haven't submitted any project proposals yet. Explore active fixed-scope mandates."
          }
          actionLabel={activeTab === "job" ? "Browse Openings" : "Browse Projects"}
          onAction={() => {
            window.location.href = activeTab === "job" ? "/professional/jobs" : "/professional/projects";
          }}
        />
      ) : (
        <div className="space-y-3">
          {filteredApps.map((app) => {
            const handleCardClick = () => {
              if (app.type === "job") {
                router.push(`/professional/jobs/${app.listingId}`);
              } else {
                const matched = projects.find((p) => p.id === app.listingId) || null;
                setSelectedProjectDetails({ project: matched, app });
              }
            };

            return (
            <div
              key={app.id}
              onClick={handleCardClick}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs hover:border-[#0055F6]/40 transition-colors space-y-2.5 cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#0055F6] uppercase tracking-wider">
                      {app.type === "job" ? "Corporate Job" : "Fixed-Scope Project"}
                    </span>
                    <StatusBadge status={app.status} />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {app.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5 flex-wrap leading-relaxed">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{app.corporateName || app.company}</span>
                    {app.practiceArea && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500 font-normal">{app.practiceArea}</span>
                      </>
                    )}
                    {app.location && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500 font-normal">{app.location}</span>
                      </>
                    )}
                  </p>
                </div>

                {app.type === "project" && (
                  <div className="sm:text-right shrink-0 space-y-0.5">
                    <p className="text-base sm:text-lg font-black text-slate-900 leading-snug">{app.proposedAmount}</p>
                    <p className="text-xs text-slate-500 font-medium">Proposed / Offered Pay</p>
                  </div>
                )}
              </div>

              {app.notes && (
                <p className="text-xs text-slate-500 font-medium bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 line-clamp-2">
                  {app.notes}
                </p>
              )}

              {/* Bottom Actions */}
              <div className="pt-2.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Applied on {new Date(app.appliedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                </span>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <Button
                    variant="destructive-outline"
                    size="sm"
                    shape="rounded"
                    leftIcon={<Trash2 />}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAppToWithdraw(app);
                    }}
                  >
                    Withdraw
                  </Button>

                  <Button
                    variant="primary"
                    size="sm"
                    shape="rounded"
                    leftIcon={<Eye />}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAppForStatus(app);
                    }}
                  >
                    View Status
                  </Button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Visual Status Stepper Modal */}
      <Modal
        isOpen={Boolean(selectedAppForStatus)}
        onClose={() => setSelectedAppForStatus(null)}
        title="Application Status Tracker"
        maxWidth="max-w-lg"
      >
        {selectedAppForStatus && (
          <div className="space-y-6">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 space-y-0.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-slate-600">{selectedAppForStatus.id}</span>
                <StatusBadge status={selectedAppForStatus.status} />
              </div>
              <h4 className="text-sm font-bold text-slate-900">{selectedAppForStatus.title}</h4>
              <p className="text-slate-600">
                {selectedAppForStatus.corporateName || selectedAppForStatus.company}
                {selectedAppForStatus.practiceArea ? ` • ${selectedAppForStatus.practiceArea}` : ""}
              </p>
            </div>

            {/* 4-Step Stepper */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {[
                { label: "Application Submitted", desc: "Your credentials and pitch were received by the corporate HR team." },
                { label: "Under Statutory Review", desc: "Corporate legal counsel is reviewing your Bar / ICAI credentials and practice track record." },
                { label: "Shortlisted / Interview Round", desc: "Selected for technical discussion or partner interview." },
                {
                  label: selectedAppForStatus.status === "Rejected" ? "Application Closed" : "Offer / Retainer Executed",
                  desc: selectedAppForStatus.status === "Rejected"
                    ? "Corporate client selected another candidate for this mandate."
                    : "Retainer finalized with milestone escrow funded.",
                },
              ].map((step, idx) => {
                const state = getStepState(selectedAppForStatus.status, idx);

                return (
                  <div key={idx} className="relative">
                    {/* Circle Icon */}
                    <div
                      className={`absolute -left-[30px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                        state === "completed"
                          ? "bg-emerald-500 text-white"
                          : state === "active"
                          ? "bg-[#0055F6] text-white ring-4 ring-blue-100"
                          : state === "rejected"
                          ? "bg-red-500 text-white"
                          : "bg-slate-100 text-slate-400 border border-slate-300"
                      }`}
                    >
                      {state === "completed" ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : state === "rejected" ? (
                        <XCircle className="w-3.5 h-3.5" />
                      ) : (
                        idx + 1
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <p
                        className={`text-xs sm:text-sm font-bold ${
                          state === "active"
                            ? "text-[#0055F6]"
                            : state === "rejected"
                            ? "text-red-600"
                            : state === "completed"
                            ? "text-slate-900"
                            : "text-slate-400"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedAppForStatus(null)}
                className="px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Withdraw Confirmation Modal */}
      <Modal
        isOpen={Boolean(appToWithdraw)}
        onClose={() => setAppToWithdraw(null)}
        title="Confirm Application Withdrawal"
        maxWidth="max-w-md"
      >
        {appToWithdraw && (
          <div className="space-y-4 text-xs">
            <p className="text-slate-700 font-medium leading-relaxed">
              Are you sure you want to withdraw your application for{" "}
              <strong className="text-slate-900">&quot;{appToWithdraw.title}&quot;</strong> at{" "}
              <strong className="text-slate-900">{appToWithdraw.corporateName || appToWithdraw.company}</strong>?
            </p>
            <p className="text-slate-500">
              This action cannot be undone. You will need to re-apply if the opening remains available.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="md"
                shape="rounded"
                onClick={() => setAppToWithdraw(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="md"
                shape="rounded"
                onClick={handleConfirmWithdraw}
              >
                Confirm Withdrawal
              </Button>
            </div>
          </div>
        )}
      </Modal>
      {/* Project Requirements Modal */}
      <Modal
        isOpen={Boolean(selectedProjectDetails)}
        onClose={() => setSelectedProjectDetails(null)}
        title={selectedProjectDetails ? selectedProjectDetails.app.title : "Project Requirements"}
        maxWidth="max-w-xl"
      >
        {selectedProjectDetails && (() => {
          const { project, app } = selectedProjectDetails;
          return (
            <div className="space-y-4 text-xs">
              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate">
                    {project?.corporateName || project?.company || app.corporateName || app.company}
                  </p>
                  <p className="text-slate-500 mt-0.5">
                    {project?.location || app.location || "Hybrid / Remote"}
                    {project?.duration ? ` • Duration: ${project.duration}` : ""}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black text-slate-900">
                    {project?.budget || app.proposedAmount}
                  </p>
                  {(project?.category || app.practiceArea) && (
                    <p className="text-[11px] font-bold text-[#0055F6]">
                      {project?.category || app.practiceArea}
                    </p>
                  )}
                </div>
              </div>

              {project?.description && (
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Overview</h4>
                  <p className="text-slate-600 leading-relaxed">{project.description}</p>
                </div>
              )}

              {project?.scopeOfWork && (
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Scope of Work</h4>
                  <p className="text-slate-600 leading-relaxed">{project.scopeOfWork}</p>
                </div>
              )}

              {project?.deliverables && project.deliverables.length > 0 && (
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                    Key Deliverables ({project.deliverables.length})
                  </h4>
                  <ul className="space-y-1 text-slate-600 list-disc pl-4">
                    {project.deliverables.map((item, idx) => (
                      <li key={idx} className="leading-snug">{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {app.notes && (
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Application Note</h4>
                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed">
                    {app.notes}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <Button
                  variant="outline"
                  size="sm"
                  shape="rounded"
                  onClick={() => setSelectedProjectDetails(null)}
                >
                  Close
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  shape="rounded"
                  leftIcon={<Eye />}
                  onClick={() => {
                    const current = app;
                    setSelectedProjectDetails(null);
                    setSelectedAppForStatus(current);
                  }}
                >
                  View Status
                </Button>
              </div>
            </div>
          );
        })()}
      </Modal>
      {/* Mobile Filters Modal (matching Flutter app) */}
      <Modal
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filters"
        maxWidth="max-w-sm"
      >
        <div className="space-y-5 text-sm">
          {/* Status */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status</p>
            <div className="space-y-2">
              {[
                { label: "All statuses", value: "All" },
                { label: "Review", value: "Review" },
                { label: "Shortlisted", value: "Shortlisted" },
                { label: "Offered / Closed", value: "Offered / Closed" },
              ].map((opt) => {
                const selected = draftStatus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDraftStatus(opt.value)}
                    className="w-full flex items-center gap-3 py-1.5 text-left cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        selected ? "border-[#0055F6]" : "border-slate-300"
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#0055F6]" />}
                    </span>
                    <span
                      className={`text-sm ${
                        selected ? "font-bold text-[#0055F6]" : "font-medium text-slate-800"
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort */}
          <div className="space-y-2.5 pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sort</p>
            <div className="space-y-2">
              {[
                { label: "Most Recent", value: "newest" as const },
                { label: "Oldest", value: "oldest" as const },
              ].map((opt) => {
                const selected = draftSort === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDraftSort(opt.value)}
                    className="w-full flex items-center gap-3 py-1.5 text-left cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        selected ? "border-[#0055F6]" : "border-slate-300"
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#0055F6]" />}
                    </span>
                    <span
                      className={`text-sm ${
                        selected ? "font-bold text-[#0055F6]" : "font-medium text-slate-800"
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              variant="primary"
              size="md"
              shape="rounded"
              fullWidth
              onClick={() => {
                setStatusFilter(draftStatus);
                setSortBy(draftSort);
                setIsMobileFilterOpen(false);
              }}
            >
              Apply
            </Button>
            <Button
              variant="outline"
              size="md"
              shape="rounded"
              fullWidth
              onClick={() => {
                setDraftStatus("All");
                setDraftSort("newest");
                setStatusFilter("All");
                setSortBy("newest");
                setIsMobileFilterOpen(false);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
