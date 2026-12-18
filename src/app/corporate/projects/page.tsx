"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Plus,
  Users,
  Calendar,
  UploadCloud,
  RefreshCw,
  HelpCircle,
  UserPlus,
  ChevronRight,
  FileEdit,
  Trash2,
} from "@/components/ui/Icons";
import {
  CorporateProject,
  loadCorporateProjects,
  saveCorporateProjects,
  canPostJobOrProject,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import Button from "@/components/ui/Button";
import Modal from "@/components/common/Modal";
import PostProjectModal from "@/components/corporate/PostProjectModal";
import { formatRelativeOrDate } from "@/lib/dateUtils";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { MODAL_LOAD_MS, SECTION_LOAD_MS } from "@/lib/loading";
import {
  CorporateProjectsSkeleton,
  ProjectCardSkeleton,
  ModalBodySkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

function formatPostedDateDDMMMYYYY(postedAt: string): string {
  return formatRelativeOrDate(postedAt);
}

export default function CorporateProjectsPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [projects, setProjects] = useState<CorporateProject[]>([]);
  const [activeTab, setActiveTab] = useState<"All" | "Active" | "Draft" | "Completed">("All");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<CorporateProject | null>(null);
  const [inspectProject, setInspectProject] = useState<CorporateProject | null>(null);
  const [storeReady, setStoreReady] = useState(false);
  const [publishingProjectId, setPublishingProjectId] = useState<string | null>(null);

  useEffect(() => {
    setProjects(loadCorporateProjects());
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-projects", { ready: storeReady });
  const isTabLoading = useLoadingOnChange([activeTab], SECTION_LOAD_MS, 0);
  const isProposalsLoading = useSimulatedLoading(inspectProject?.id || "none", {
    ms: MODAL_LOAD_MS,
    ready: Boolean(inspectProject),
  });
  const { run: runPublishDraft, pending: isPublishingDraft } = useAsyncAction(
    async (id: string) => {
      const targetProj = projects.find((p) => p.id === id);
      if (!targetProj) {
        setPublishingProjectId(null);
        return;
      }

      if (targetProj.status !== "Active" && targetProj.status !== "Reviewing") {
        const check = canPostJobOrProject("project");
        if (!check.allowed) {
          setPublishingProjectId(null);
          showToast(
            check.reason || "Upgrade to Standard plan to unlock Project Posting.",
            "error"
          );
          router.push("/corporate/subscriptions");
          return;
        }
      }

      const updated = projects.map((p) =>
        p.id === id
          ? {
              ...p,
              status: "Active" as const,
              postedAt: formatPostedDateDDMMMYYYY("Posted just now"),
            }
          : p
      );
      setProjects(updated);
      saveCorporateProjects(updated);
      setPublishingProjectId(null);
      showToast("Draft published to verified professionals!");
    }
  );

  const handleCreateProject = (newProj: CorporateProject) => {
    if (newProj.status === "Active" || newProj.status === "Reviewing") {
      const check = canPostJobOrProject("project");
      if (!check.allowed) {
        showToast(
          check.reason || "Upgrade to Standard plan to unlock Project Posting.",
          "error"
        );
        router.push("/corporate/subscriptions");
        return;
      }
    }
    const updated = [newProj, ...projects];
    setProjects(updated);
    saveCorporateProjects(updated);
    showToast(`Project "${newProj.title}" ${newProj.status === "Draft" ? "saved as draft" : "published"}!`);
  };

  const handleUpdateProject = (updatedProj: CorporateProject) => {
    const existingProj = projects.find((p) => p.id === updatedProj.id);
    const wasCounting =
      existingProj?.status === "Active" || existingProj?.status === "Reviewing";
    const willCount =
      updatedProj.status === "Active" || updatedProj.status === "Reviewing";
    if (!wasCounting && willCount) {
      const check = canPostJobOrProject("project");
      if (!check.allowed) {
        showToast(
          check.reason || "Upgrade to Standard plan to unlock Project Posting.",
          "error"
        );
        router.push("/corporate/subscriptions");
        return;
      }
    }
    const updated = projects.map((p) => (p.id === updatedProj.id ? updatedProj : p));
    setProjects(updated);
    saveCorporateProjects(updated);
    showToast(`Project "${updatedProj.title}" updated!`);
  };

  const handleDeleteProject = (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    saveCorporateProjects(updated);
    showToast(`Project "${title}" deleted.`);
  };

  const handlePublishDraft = (id: string) => {
    setPublishingProjectId(id);
    void runPublishDraft(id);
  };

  const updateProposalStatus = (
    projectId: string,
    proposalId: string,
    status: "Pending" | "Accepted" | "Declined",
    toastMessage: string
  ) => {
    const updated = projects.map((p) => {
      if (p.id !== projectId) return p;
      return {
        ...p,
        proposals: p.proposals.map((pr) =>
          pr.id === proposalId ? { ...pr, status } : pr
        ),
      };
    });
    setProjects(updated);
    saveCorporateProjects(updated);
    const refreshed = updated.find((p) => p.id === projectId) || null;
    setInspectProject(refreshed);
    showToast(toastMessage);
  };

  const handleAcceptProposal = (projectId: string, proposalId: string) =>
    updateProposalStatus(
      projectId,
      proposalId,
      "Accepted",
      "Proposal accepted! Engagement kickoff initiated."
    );

  const handleDeclineProposal = (projectId: string, proposalId: string) =>
    updateProposalStatus(projectId, proposalId, "Declined", "Proposal declined.");

  const handleUndoProposal = (projectId: string, proposalId: string) =>
    updateProposalStatus(
      projectId,
      proposalId,
      "Pending",
      "Proposal decision undone. You can now review and resubmit."
    );

  const activeAndReviewing = projects.filter(
    (p) => p.status === "Active" || p.status === "Reviewing" || p.status === "Draft"
  );
  const completedProjects = projects.filter((p) => p.status === "Completed");

  const displayedProjects = projects.filter((p) => {
    if (activeTab === "All") return p.status !== "Completed";
    if (activeTab === "Active") return p.status === "Active" || p.status === "Reviewing";
    return p.status === activeTab;
  });

  const totalUnread = projects.reduce((sum, p) => sum + p.unreadProposals, 0);
  const underReviewCount = projects.filter((p) => p.status === "Reviewing").length;

  const kpis = [
    {
      label: "Total Postings",
      value: projects.length.toString(),
    },
    {
      label: "Under Review",
      value: underReviewCount.toString(),
    },
    {
      label: "Completed",
      value: completedProjects.length.toString(),
    },
    {
      label: "Unread Proposals",
      value: totalUnread.toString(),
    },
  ];

  if (isPageLoading) {
    return <CorporateProjectsSkeleton />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Legal Projects
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            Manage and track your organization&apos;s legal engagements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-slate-200/80">
            {(["All", "Active", "Draft", "Completed"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  activeTab === tab
                    ? "bg-[#0055F6] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab === "All" ? "All Projects" : tab === "Draft" ? "Drafts" : tab}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="md"
            shape="pill"
            leftIcon={<Plus />}
            onClick={() => {
              const check = canPostJobOrProject("project");
              if (!check.allowed) {
                showToast(
                  check.reason || "Upgrade to Standard plan to unlock Project Posting.",
                  "error"
                );
                router.push("/corporate/subscriptions");
                return;
              }
              setIsPostModalOpen(true);
            }}
          >
            Post a New Project
          </Button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1.5">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Project Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              {activeTab === "Completed" ? "Completed Engagements" : "Active Postings"}
            </h2>
            <span className="text-xs font-bold text-slate-400">
              Showing {displayedProjects.length} projects
            </span>
          </div>

          {isTabLoading ? (
            <div role="status" aria-busy="true" className="space-y-4">
              <span className="sr-only">Loading</span>
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </div>
          ) : displayedProjects.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-slate-100 text-center space-y-2">
              <p className="font-bold text-slate-800">No projects in this view</p>
              <p className="text-xs text-slate-500">
                Create a new legal engagement or switch project status tabs above.
              </p>
            </div>
          ) : (
            displayedProjects.map((proj) => (
              <div
                key={proj.id}
                onDoubleClick={() => {
                  setEditingProject(proj);
                  setIsPostModalOpen(true);
                }}
                title="Double-click to open & edit project details"
                className={`rounded-3xl p-5 border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                  proj.status === "Draft"
                    ? "bg-slate-50/70 border-dashed border-slate-300"
                    : "bg-white border-slate-200/80 shadow-xs hover:border-[#0055F6]/40"
                }`}
              >
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        proj.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : proj.status === "Reviewing"
                          ? "bg-blue-50 text-[#0055F6] border-blue-200"
                          : proj.status === "Draft"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      • {proj.status}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{proj.budgetRange}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 leading-snug">{proj.title.replace(/—/g, "-")}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1.5 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#0055F6]" />
                      {proj.proposalsCount} Proposals
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {formatPostedDateDDMMMYYYY(proj.postedAt)}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0">
                  {proj.status === "Draft" ? (
                    <ActionButton
                      type="button"
                      variant="primary"
                      size="md"
                      shape="rounded"
                      leftIcon={<FileEdit />}
                      pending={isPublishingDraft && publishingProjectId === proj.id}
                      pendingLabel="Publishing..."
                      onClick={() => handlePublishDraft(proj.id)}
                      className="flex-1 sm:flex-none"
                    >
                      Finish &amp; Post
                    </ActionButton>
                  ) : (
                    <Button
                      variant="primary"
                      size="md"
                      shape="rounded"
                      onClick={() => setInspectProject(proj)}
                      className="flex-1 sm:flex-none"
                    >
                      View Proposals
                    </Button>
                  )}

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      shape="rounded"
                      leftIcon={<FileEdit />}
                      onClick={() => {
                        setEditingProject(proj);
                        setIsPostModalOpen(true);
                      }}
                      className="flex-1"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive-outline"
                      size="sm"
                      shape="rounded"
                      leftIcon={<Trash2 />}
                      onClick={() => handleDeleteProject(proj.id, proj.title)}
                      className="flex-1"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Quick Actions, Completed, Concierge */}
        <div className="space-y-5">
          {/* Quick Actions */}
          <div className="bg-blue-50/70 rounded-3xl p-5 border border-blue-100 space-y-3">
            <h3 className="text-base font-extrabold text-slate-900">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Bulk Upload", icon: UploadCloud, msg: "Bulk RFP uploader ready!" },
                { label: "Re-post Old", icon: RefreshCw, msg: "Select any archived project to clone." },
                { label: "Help Desk", icon: HelpCircle, msg: "Dedicated corporate desk is online." },
                { label: "Invites", icon: UserPlus, msg: "Direct expert invites enabled." },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => showToast(action.msg)}
                    className="p-3 rounded-2xl bg-white border border-blue-100/80 hover:border-[#0055F6] text-slate-700 hover:text-[#0055F6] flex flex-col items-center justify-center gap-1.5 transition-all shadow-2xs"
                  >
                    <Icon className="w-4 h-4 text-[#0055F6]" />
                    <span className="text-xs font-bold">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Completed */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">Completed</h3>
              <button
                onClick={() => setActiveTab("Completed")}
                className="text-xs font-bold text-[#0055F6] hover:underline"
              >
                See history
              </button>
            </div>
            <div className="space-y-2.5">
              {completedProjects.map((comp) => (
                <div
                  key={comp.id}
                  onClick={() => setActiveTab("Completed")}
                  className="p-3 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-slate-200 flex items-center justify-between gap-2 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{comp.title}</p>
                      <p className="text-[11px] text-slate-500">{comp.postedAt}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Need an Expert Concierge */}
          <div className="rounded-3xl bg-[#0055F6] p-6 text-white shadow-xs space-y-3">
            <h3 className="text-lg font-black">Need an Expert?</h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Our concierge service can help you find the right specialist for high-stakes litigation or M&amp;A in under 24 hours.
            </p>
            <button
              onClick={() =>
                showToast("Concierge request logged! A legal advisor will reach out within 2 hours.")
              }
              className="w-full py-2.5 rounded-2xl bg-white text-[#0055F6] hover:bg-blue-50 font-bold text-xs shadow-sm transition-all"
            >
              Talk to a Consultant
            </button>
          </div>
        </div>
      </div>

      {/* Proposals Review Modal */}
      <Modal
        isOpen={!!inspectProject}
        onClose={() => setInspectProject(null)}
        title={inspectProject ? `Proposals - ${inspectProject.title.replace(/—/g, "-")}` : "Proposals"}
        maxWidth="max-w-2xl"
      >
        {inspectProject &&
          (isProposalsLoading ? (
            <ModalBodySkeleton rows={3} />
          ) : (
            <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-3 border-b border-slate-100">
              <span>
                Project ID: <strong className="text-slate-800">{inspectProject.id}</strong>
              </span>
              <span>
                Budget: <strong className="text-slate-800">{inspectProject.budgetRange}</strong>
              </span>
            </div>

            {inspectProject.proposals.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                No proposals received yet for this posting. Verified experts are being notified.
              </p>
            ) : (
              <div className="space-y-3">
                {inspectProject.proposals.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm">
                          {prop.professionalName}
                        </h4>
                        <p className="text-xs text-slate-500">{prop.professionalTitle}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-sm font-black text-[#0055F6]">{prop.proposedFee}</p>
                        <p className="text-[11px] text-slate-500">Timeline: {prop.timeline}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed">{prop.coverNote}</p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                      <span className="text-[11px] font-bold text-slate-400">
                        Submitted {prop.submittedAt}
                      </span>
                      {prop.status === "Accepted" || prop.status === "Declined" ? (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            shape="rounded"
                            leftIcon={<RefreshCw />}
                            onClick={() => handleUndoProposal(inspectProject.id, prop.id)}
                          >
                            Undo
                          </Button>
                          <span
                            className={`px-3 py-1 rounded-full border text-xs font-bold ${
                              prop.status === "Accepted"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : "bg-rose-50 text-rose-600 border-rose-200"
                            }`}
                          >
                            {prop.status === "Accepted" ? "✓ Proposal Accepted" : "Declined"}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Button
                            variant="destructive-outline"
                            size="sm"
                            shape="rounded"
                            onClick={() => handleDeclineProposal(inspectProject.id, prop.id)}
                          >
                            Decline
                          </Button>
                          <Button
                            variant="primary"
                            size="sm"
                            shape="rounded"
                            onClick={() => handleAcceptProposal(inspectProject.id, prop.id)}
                          >
                            Accept &amp; Engage
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            </div>
          ))}
      </Modal>

      <PostProjectModal
        isOpen={isPostModalOpen}
        onClose={() => {
          setIsPostModalOpen(false);
          setEditingProject(null);
        }}
        onCreateProject={handleCreateProject}
        editingProject={editingProject}
        onUpdateProject={handleUpdateProject}
      />
    </div>
  );
}
