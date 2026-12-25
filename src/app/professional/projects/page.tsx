"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar,
  Building2,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  Briefcase,
  Layers,
  ArrowRight,
  Upload,
  FileCheck2,
  AlertCircle,
  Plus,
  Trash2,
  Check,
  DollarSign,
  ChevronRight,
  Send,
} from "@/components/ui/Icons";
import { Project, ActiveEngagement } from "@/data/mock";
import Button from "@/components/ui/Button";
import {
  getProjects,
  getActiveEngagements,
  getApplications,
  addApplication,
  getUserProfile,
  getSession,
} from "@/lib/mockStore";
import { useToast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { FILTER_LOAD_MS, SECTION_LOAD_MS } from "@/lib/loading";
import {
  ProfessionalProjectsSkeleton,
  ProfessionalProjectsBodySkeleton,
  ProjectCardSkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function ProfessionalProjectsPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"browse" | "my-projects">("browse");

  // Browse Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeEngagements, setActiveEngagements] = useState<ActiveEngagement[]>([]);
  const [appliedProjectIds, setAppliedProjectIds] = useState<string[]>([]);

  // Search & Filters for Browse
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPracticeArea, setSelectedPracticeArea] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedBudgetRange, setSelectedBudgetRange] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [draftPracticeArea, setDraftPracticeArea] = useState("");

  // Project Details Modal state
  const [selectedProjectForDetails, setSelectedProjectForDetails] = useState<Project | null>(null);

  // Submit Proposal Modal state
  const [selectedProjectForProposal, setSelectedProjectForProposal] = useState<Project | null>(null);
  const [proposedAmount, setProposedAmount] = useState("");
  const [proposedDuration, setProposedDuration] = useState("");
  const [proposalNote, setProposalNote] = useState("");
  const [milestones, setMilestones] = useState<{ title: string; amount: string }[]>([
    { title: "Inception & Discovery Review", amount: "" },
    { title: "Final Deliverable & Board Presentation", amount: "" },
  ]);

  // Deliverable Upload Modal state (for My Projects)
  const [uploadDeliverableModalEng, setUploadDeliverableModalEng] = useState<ActiveEngagement | null>(null);
  const [deliverableFile, setDeliverableFile] = useState<File | null>(null);
  const [deliverableNote, setDeliverableNote] = useState("");
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    function loadData() {
      setProjects(getProjects());
      setActiveEngagements(getActiveEngagements());
      const apps = getApplications().filter((a) => a.type === "project");
      setAppliedProjectIds(apps.map((a) => a.listingId));
      setStoreReady(true);
    }
    loadData();
    window.addEventListener("counselcore_store_updated", loadData);
    return () => window.removeEventListener("counselcore_store_updated", loadData);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-projects", {
    ready: storeReady,
  });
  const isTabLoading = useLoadingOnChange([activeTab], SECTION_LOAD_MS, 0);
  const isFilterLoading = useLoadingOnChange(
    [searchQuery, selectedPracticeArea, selectedDuration, selectedBudgetRange],
    FILTER_LOAD_MS,
    250
  );
  const { run: runProposalSubmit, pending: isSubmittingProposal } =
    useAsyncAction(async () => {
      if (!selectedProjectForProposal) return;
      addApplication({
        type: "project",
        listingId: selectedProjectForProposal.id,
        title: selectedProjectForProposal.title,
        company:
          selectedProjectForProposal.company ||
          selectedProjectForProposal.corporateName ||
          "",
        corporateName:
          selectedProjectForProposal.corporateName ||
          selectedProjectForProposal.company,
        practiceArea: selectedProjectForProposal.category,
        location: selectedProjectForProposal.location || "Hybrid / Remote",
        status: "Applied",
        appliedDate: new Date().toISOString(),
        proposedAmount: proposedAmount || selectedProjectForProposal.budget,
        notes: proposalNote ? `Proposal: ${proposalNote}` : undefined,
      });

      setAppliedProjectIds((prev) => [...prev, selectedProjectForProposal.id]);
      setSelectedProjectForProposal(null);
      showToast(
        "Proposal submitted to corporate client! Track status in Applications.",
        "success"
      );
    });

  // Filtered browse projects
  const filteredBrowseProjects = useMemo(() => {
    return projects.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchCorp = (p.corporateName || p.company).toLowerCase().includes(q);
        const matchCategory = p.category.toLowerCase().includes(q);
        if (!matchTitle && !matchCorp && !matchCategory) return false;
      }
      if (selectedPracticeArea && p.category !== selectedPracticeArea) return false;
      if (selectedDuration) {
        if (selectedDuration === "<1m" && !p.duration.includes("week") && !p.duration.includes("1 month")) return false;
        if (selectedDuration === "1-3m" && !p.duration.includes("2") && !p.duration.includes("3") && !p.duration.includes("Month")) return false;
      }
      return true;
    });
  }, [projects, searchQuery, selectedPracticeArea, selectedDuration]);

  const handleOpenProposal = (project: Project) => {
    if (appliedProjectIds.includes(project.id)) {
      showToast("You have already submitted a proposal for this project.", "info");
      return;
    }
    setSelectedProjectForProposal(project);
    setProposedAmount(project.budget);
    setProposedDuration(project.duration);
    setProposalNote("");
    setMilestones([
      { title: "Initial Scope & Framework Review", amount: `₹${Math.round(project.numericBudget * 0.4).toLocaleString("en-IN")}` },
      { title: "Final Deliverable & Statutory Sign-off", amount: `₹${Math.round(project.numericBudget * 0.6).toLocaleString("en-IN")}` },
    ]);
  };

  const handleAddMilestone = () => {
    setMilestones([...milestones, { title: "", amount: "" }]);
  };

  const handleRemoveMilestone = (idx: number) => {
    setMilestones(milestones.filter((_, i) => i !== idx));
  };

  const handleMilestoneChange = (idx: number, field: "title" | "amount", val: string) => {
    setMilestones(
      milestones.map((m, i) => (i === idx ? { ...m, [field]: val } : m))
    );
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForProposal) return;
    void runProposalSubmit();
  };

  const handleRequestMilestoneApproval = (eng: ActiveEngagement) => {
    showToast(`Approval requested from ${eng.company} for the active milestone!`, "success");
  };

  const handleDeliverableSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadDeliverableModalEng) return;
    showToast(`Deliverable attached and shared with ${uploadDeliverableModalEng.company}.`, "success");
    setUploadDeliverableModalEng(null);
    setDeliverableFile(null);
    setDeliverableNote("");
  };

  if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <PageHeader
        title="Corporate Projects & Engagements"
        description="Fixed-scope retainers and compliance mandates."
      />

      {/* Segmented Tab Bar */}
      <div className="flex border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("browse")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "browse"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Browse Available Projects ({projects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("my-projects")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "my-projects"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>My Active Projects ({activeEngagements.length})</span>
        </button>
      </div>

      {/* TAB 1: BROWSE PROJECTS */}
      {isTabLoading ? (
        <div role="status" aria-busy="true">
          <span className="sr-only">Loading</span>
          <ProfessionalProjectsBodySkeleton tab={activeTab} />
        </div>
      ) : (
        <>
      {activeTab === "browse" && (
        <div className="space-y-6">
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects by title, corporate name, or practice area..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] focus:bg-white"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDraftPracticeArea(selectedPracticeArea);
                    setIsMobileFilterOpen(true);
                  }}
                  title="Filters"
                  aria-label="Filters"
                  className={`sm:hidden w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    selectedPracticeArea
                      ? "bg-blue-50 border-[#0055F6] text-[#0055F6]"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0055F6]"
                  }`}
                >
                  <Filter className="w-4 h-4" />
                </button>
              </div>

              <select
                value={selectedPracticeArea}
                onChange={(e) => setSelectedPracticeArea(e.target.value)}
                className="hidden sm:block px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
              >
                <option value="">All Practice Areas</option>
                <option value="Corporate Law">Corporate Law</option>
                <option value="Contracts">Contracts</option>
                <option value="GST & Tax">GST & Tax</option>
                <option value="Audit & Tax">Audit & Tax</option>
                <option value="ROC & Secretarial">ROC & Secretarial</option>
                <option value="Compliance">Compliance</option>
                <option value="Intellectual Property">Intellectual Property</option>
                <option value="Labour Law">Labour Law</option>
              </select>

              {(searchQuery || selectedPracticeArea) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedPracticeArea("");
                  }}
                  className="hidden sm:inline-block text-xs font-semibold text-red-600 hover:underline px-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Project Listings */}
          {isFilterLoading ? (
            <div role="status" aria-busy="true" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <span className="sr-only">Loading</span>
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
            </div>
          ) : filteredBrowseProjects.length === 0 ? (
            <EmptyState
              title="No matching corporate projects"
              description="Adjust your search keywords or clear practice area filters to view available mandates."
              actionLabel="View all projects"
              onAction={() => {
                setSearchQuery("");
                setSelectedPracticeArea("");
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredBrowseProjects.map((project) => {
                const isApplied = appliedProjectIds.includes(project.id);

                if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
                  <div
                    key={project.id}
                    onClick={() => setSelectedProjectForDetails(project)}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs hover:border-[#0055F6]/40 transition-colors flex flex-col justify-between space-y-2.5 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <span className="text-[11px] font-bold text-[#0055F6] uppercase tracking-wider block leading-none">
                            {project.category}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-1">
                            {project.title}
                          </h3>
                          <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                            <span>{project.corporateName || project.company}</span>
                            <span className="text-slate-300 mx-1.5">•</span>
                            <span className="text-slate-500 font-normal">{project.location || "Hybrid / Remote"}</span>
                          </p>
                        </div>

                        <div className="text-right shrink-0 space-y-0.5">
                          <p className="text-base sm:text-lg font-black text-slate-900 leading-snug">{project.budget}</p>
                          <p className="text-[11px] font-semibold text-slate-500">Fixed Budget</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 font-medium line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2.5 p-2.5 sm:p-3 bg-slate-50 rounded-xl text-xs font-medium text-slate-600">
                        <div className="space-y-0.5">
                          <p className="text-[11px] text-slate-400">Duration</p>
                          <p className="font-bold text-slate-800 truncate">{project.duration}</p>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-[11px] text-slate-400">Milestones</p>
                          <p className="font-bold text-slate-800">{project.milestonesCount || project.milestoneCount || 0} stages</p>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-[11px] text-slate-400">Proposals</p>
                          <p className="font-bold text-slate-800">{project.proposalsCount || project.proposalsReceived || 0} received</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Apply by: {project.applyBy || project.applyByDate}</span>
                      </span>

                      {isApplied ? (
                        <span
                          onClick={(e) => e.stopPropagation()}
                          className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1 cursor-default"
                        >
                          <Check className="w-3.5 h-3.5" /> Proposal Submitted
                        </span>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          shape="rounded"
                          rightIcon={<ArrowRight />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenProposal(project);
                          }}
                        >
                          Submit Proposal
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MY ACTIVE PROJECTS */}
      {activeTab === "my-projects" && (
        <div className="space-y-4">
          {activeEngagements.length === 0 ? (
            <EmptyState
              title="No active project engagements"
              description="When a corporate client accepts your proposal, the active project and milestones will appear here."
              actionLabel="Browse Available Projects"
              onAction={() => setActiveTab("browse")}
            />
          ) : (
            <div className="space-y-4">
              {activeEngagements.map((eng) => (
                <div
                  key={eng.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5"
                >
                  {/* Top Bar: Title, Client, Budget */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 font-mono">
                          {eng.projectId}
                        </span>
                        <StatusBadge status={eng.status} />
                        <span className="text-xs font-semibold text-slate-500">• {eng.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{eng.title}</h3>
                      <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>Corporate Client: {eng.company}</span>
                      </p>
                    </div>

                    <div className="sm:text-right space-y-0.5">
                      <p className="text-xl font-black text-slate-900">{eng.budget}</p>
                      <p className="text-xs font-semibold text-slate-500">
                        Next Deadline: <strong className="text-slate-800">{eng.deadline}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">Engagement Milestone Progress</span>
                      <span className="text-[#0055F6]">{eng.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                        style={{ width: `${eng.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Milestones Stepper Timeline */}
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Milestone Schedule & Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {eng.milestones.map((m) => {
                        const isDone = m.status === "Completed";
                        const isInProgress = m.status === "In Progress";

                        if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
                          <div
                            key={m.id}
                            className={`p-4 rounded-xl border transition-all space-y-2.5 ${
                              isInProgress
                                ? "bg-blue-50/50 border-blue-200 ring-1 ring-blue-200"
                                : isDone
                                ? "bg-slate-50/70 border-slate-200/80"
                                : "bg-white border-slate-200/70 opacity-60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">{m.amount}</span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  isDone
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : isInProgress
                                    ? "bg-blue-100 text-[#0055F6]"
                                    : "bg-slate-100 text-slate-500"
                                }`}
                              >
                                {m.status}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-slate-800 leading-snug line-clamp-1">{m.title}</p>
                            <p className="text-[11px] text-slate-500">Target: {m.deadline || m.dueDate}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                    <Button
                      variant="outline"
                      size="sm"
                      shape="rounded"
                      leftIcon={<Upload />}
                      onClick={() => setUploadDeliverableModalEng(eng)}
                    >
                      Upload Deliverable
                    </Button>

                    <Button
                      variant="primary"
                      size="sm"
                      shape="rounded"
                      leftIcon={<Send />}
                      onClick={() => handleRequestMilestoneApproval(eng)}
                    >
                      Request Milestone Approval
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
        </>
      )}

      {/* Project Requirements / Details Modal */}
      <Modal
        isOpen={Boolean(selectedProjectForDetails)}
        onClose={() => setSelectedProjectForDetails(null)}
        title={selectedProjectForDetails ? selectedProjectForDetails.title : "Project Details"}
        maxWidth="max-w-xl"
      >
        {selectedProjectForDetails && (
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold text-slate-900 truncate">
                  {selectedProjectForDetails.corporateName || selectedProjectForDetails.company}
                </p>
                <p className="text-slate-500 mt-0.5">
                  {selectedProjectForDetails.location || "Hybrid / Remote"} • Duration: {selectedProjectForDetails.duration}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-black text-slate-900">{selectedProjectForDetails.budget}</p>
                <p className="text-[11px] font-bold text-[#0055F6]">{selectedProjectForDetails.category}</p>
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Overview</h4>
              <p className="text-slate-600 leading-relaxed">{selectedProjectForDetails.description}</p>
            </div>

            {selectedProjectForDetails.scopeOfWork && (
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Scope of Work</h4>
                <p className="text-slate-600 leading-relaxed">{selectedProjectForDetails.scopeOfWork}</p>
              </div>
            )}

            {selectedProjectForDetails.deliverables && selectedProjectForDetails.deliverables.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  Key Deliverables ({selectedProjectForDetails.deliverables.length})
                </h4>
                <ul className="space-y-1 text-slate-600 list-disc pl-4">
                  {selectedProjectForDetails.deliverables.map((item, idx) => (
                    <li key={idx} className="leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2.5 p-3 bg-slate-50 rounded-xl text-slate-600">
              <div>
                <p className="text-[11px] text-slate-400">Milestones</p>
                <p className="font-bold text-slate-800">
                  {selectedProjectForDetails.milestonesCount || selectedProjectForDetails.milestoneCount || 0} stages
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Proposals</p>
                <p className="font-bold text-slate-800">
                  {selectedProjectForDetails.proposalsCount || selectedProjectForDetails.proposalsReceived || 0} received
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Apply By</p>
                <p className="font-bold text-slate-800">
                  {selectedProjectForDetails.applyBy || selectedProjectForDetails.applyByDate}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                shape="rounded"
                onClick={() => setSelectedProjectForDetails(null)}
              >
                Close
              </Button>
              {appliedProjectIds.includes(selectedProjectForDetails.id) ? (
                <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Proposal Submitted
                </span>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  shape="rounded"
                  rightIcon={<ArrowRight />}
                  onClick={() => {
                    const proj = selectedProjectForDetails;
                    setSelectedProjectForDetails(null);
                    handleOpenProposal(proj);
                  }}
                >
                  Submit Proposal
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Submit Proposal Modal */}
      <Modal
        isOpen={Boolean(selectedProjectForProposal)}
        onClose={() => setSelectedProjectForProposal(null)}
        title={selectedProjectForProposal ? `Submit Proposal: ${selectedProjectForProposal.title}` : "Submit Proposal"}
        maxWidth="max-w-xl"
      >
        {selectedProjectForProposal && (
          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">{selectedProjectForProposal.corporateName || selectedProjectForProposal.company}</p>
                <p className="text-slate-500">Corporate Budget: {selectedProjectForProposal.budget}</p>
              </div>
              <span className="font-bold text-[#0055F6] bg-white px-2.5 py-1 rounded-lg border border-blue-200">
                {selectedProjectForProposal.category}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Proposed Amount <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={proposedAmount}
                  onChange={(e) => setProposedAmount(e.target.value)}
                  placeholder="e.g. ₹1,50,000"
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Proposed Duration <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={proposedDuration}
                  onChange={(e) => setProposedDuration(e.target.value)}
                  placeholder="e.g. 4 Weeks"
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>

            {/* Milestone Breakdown (Read-only — listed by corporate portal) */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-800">
                Milestone Breakdown ({milestones.length})
              </label>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200/80 text-xs"
                  >
                    <span className="font-medium text-slate-800 truncate">{m.title}</span>
                    {m.amount && (
                      <span className="font-bold text-slate-900 shrink-0">{m.amount}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Proposal Pitch Note */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Proposal Note & Approach <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={3}
                value={proposalNote}
                onChange={(e) => setProposalNote(e.target.value)}
                placeholder="Briefly describe your statutory approach, relevant cases handled, and execution timeline..."
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="md"
                shape="rounded"
                onClick={() => setSelectedProjectForProposal(null)}
              >
                Cancel
              </Button>
              <ActionButton
                type="submit"
                variant="primary"
                size="md"
                shape="rounded"
                pending={isSubmittingProposal}
                pendingLabel="Submitting..."
              >
                Submit Proposal
              </ActionButton>
            </div>
          </form>
        )}
      </Modal>

      {/* Upload Deliverable Modal */}
      <Modal
        isOpen={Boolean(uploadDeliverableModalEng)}
        onClose={() => setUploadDeliverableModalEng(null)}
        title="Upload Milestone Deliverable"
        maxWidth="max-w-md"
      >
        {uploadDeliverableModalEng && (
          <form onSubmit={handleDeliverableSubmit} className="space-y-4">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs">
              <p className="font-bold text-slate-900">{uploadDeliverableModalEng.title}</p>
              <p className="text-slate-500">Client: {uploadDeliverableModalEng.company}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Select Deliverable Document <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                onChange={(e) => setDeliverableFile(e.target.files?.[0] || null)}
                required
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-[#0055F6] hover:file:bg-blue-100 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 mt-1">Accepts PDF, DOCX, ZIP (Max 25 MB)</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Deliverable Notes / Version Remarks
              </label>
              <textarea
                rows={2}
                value={deliverableNote}
                onChange={(e) => setDeliverableNote(e.target.value)}
                placeholder="e.g. Final compliance audit report signed with UDIN..."
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="md"
                shape="rounded"
                onClick={() => setUploadDeliverableModalEng(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                shape="rounded"
              >
                Upload &amp; Share with Client
              </Button>
            </div>
          </form>
        )}
      </Modal>
      {/* Mobile Filters Modal (matching Flutter app) */}
      <Modal
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filters"
        maxWidth="max-w-sm"
      >
        <div className="space-y-5 text-sm">
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Practice Area</p>
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {[
                { label: "All Practice Areas", value: "" },
                { label: "Corporate Law", value: "Corporate Law" },
                { label: "Contracts", value: "Contracts" },
                { label: "GST & Tax", value: "GST & Tax" },
                { label: "Audit & Tax", value: "Audit & Tax" },
                { label: "ROC & Secretarial", value: "ROC & Secretarial" },
                { label: "Compliance", value: "Compliance" },
                { label: "Intellectual Property", value: "Intellectual Property" },
                { label: "Labour Law", value: "Labour Law" },
              ].map((opt) => {
                const selected = draftPracticeArea === opt.value;
                return (
                  <button
                    key={opt.value || "all"}
                    type="button"
                    onClick={() => setDraftPracticeArea(opt.value)}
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

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <Button
              variant="primary"
              size="md"
              shape="rounded"
              fullWidth
              onClick={() => {
                setSelectedPracticeArea(draftPracticeArea);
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
                setDraftPracticeArea("");
                setSelectedPracticeArea("");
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
