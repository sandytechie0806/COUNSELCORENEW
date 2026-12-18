"use client";

import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
import { CorporateProject, ProjectMilestone } from "@/lib/corporateData";
import { PlusCircle, Trash2 } from "@/components/ui/Icons";
import { useAsyncAction } from "@/hooks/useLoading";
import ActionButton from "@/components/ui/ActionButton";

interface MilestoneDraft {
  id: string;
  title: string;
  deliverables: string;
  targetDate: string;
  budgetAllocation: string;
}

function parseMaxBudgetInr(budgetRange: string): number | null {
  const cleaned = budgetRange.replace(/,/g, "");
  const matches = cleaned.match(/\d+(\.\d+)?/g);
  if (!matches || matches.length === 0) return null;
  const nums = matches.map((m) => Number(m)).filter((n) => Number.isFinite(n));
  if (nums.length === 0) return null;
  return Math.max(...nums);
}

function formatDateDDMMMYYYY(date = new Date()): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dd = String(date.getDate()).padStart(2, "0");
  const mmm = months[date.getMonth()];
  const yyyy = date.getFullYear();
  return `${dd}-${mmm}-${yyyy}`;
}

interface PostProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (project: CorporateProject) => void;
  editingProject?: CorporateProject | null;
  onUpdateProject?: (project: CorporateProject) => void;
}

export default function PostProjectModal({
  isOpen,
  onClose,
  onCreateProject,
  editingProject = null,
  onUpdateProject,
}: PostProjectModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Corporate Law");
  const [budgetRange, setBudgetRange] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Draft">("Active");
  const [showMilestones, setShowMilestones] = useState(false);
  const [milestones, setMilestones] = useState<MilestoneDraft[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setCategory(editingProject.category || "Corporate Law");
      setBudgetRange(editingProject.budgetRange);
      setDescription(editingProject.description);
      setStatus(editingProject.status === "Draft" ? "Draft" : "Active");
      const existingMilestones = (editingProject.milestones || []).map((m) => ({
        id: m.id,
        title: m.title,
        deliverables: m.deliverables || "",
        targetDate: m.targetDate || "",
        budgetAllocation:
          m.budgetAllocation !== undefined && m.budgetAllocation !== null
            ? String(m.budgetAllocation)
            : "",
      }));
      setMilestones(existingMilestones);
      setShowMilestones(existingMilestones.length > 0);
      setError("");
    } else {
      setTitle("");
      setCategory("Corporate Law");
      setBudgetRange("");
      setDescription("");
      setStatus("Active");
      setMilestones([]);
      setShowMilestones(false);
      setError("");
    }
  }, [editingProject, isOpen]);

  const handleAddMilestone = () => {
    setShowMilestones(true);
    setMilestones((prev) => [
      ...prev,
      {
        id: `MS-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title: "",
        deliverables: "",
        targetDate: "",
        budgetAllocation: "",
      },
    ]);
  };

  const handleUpdateMilestoneField = (
    id: string,
    field: keyof MilestoneDraft,
    value: string
  ) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleRemoveMilestone = (id: string) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
  };

  const { run: submitProjectAsync, pending: isSubmitting } = useAsyncAction(
    async () => {
      const formattedDate = formatDateDDMMMYYYY();
      const parsedMilestones: ProjectMilestone[] | undefined =
        milestones.length > 0
          ? milestones.map((m) => ({
              id: m.id,
              title: m.title.trim(),
              deliverables: m.deliverables.trim(),
              targetDate: m.targetDate,
              budgetAllocation:
                m.budgetAllocation.trim() !== ""
                  ? Number(m.budgetAllocation.trim())
                  : undefined,
            }))
          : undefined;

      if (editingProject && onUpdateProject) {
        onUpdateProject({
          ...editingProject,
          title: title.trim(),
          category,
          description: description.trim(),
          status:
            editingProject.status === "Reviewing" ||
            editingProject.status === "Completed"
              ? editingProject.status
              : status,
          budgetRange: budgetRange.trim(),
          postedAt:
            editingProject.status === "Draft" && status === "Active"
              ? `Posted ${formattedDate}`
              : editingProject.postedAt,
          milestones: parsedMilestones,
        });
        onClose();
        return;
      }

      const newProject: CorporateProject = {
        id: `LP-${Math.floor(9022 + Math.random() * 900)}`,
        title: title.trim(),
        category,
        description: description.trim(),
        status,
        budgetRange: budgetRange.trim(),
        postedAt:
          status === "Draft" ? `Saved ${formattedDate}` : `Posted ${formattedDate}`,
        proposalsCount: 0,
        unreadProposals: 0,
        proposals: [],
        milestones: parsedMilestones,
      };

      onCreateProject(newProject);
      setTitle("");
      setBudgetRange("");
      setDescription("");
      setMilestones([]);
      setShowMilestones(false);
      setError("");
      onClose();
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !budgetRange.trim() || !description.trim()) {
      setError("Please fill in the project title, budget range, and scope description.");
      return;
    }

    if (milestones.length > 0) {
      let allocationSum = 0;
      for (let i = 0; i < milestones.length; i++) {
        const ms = milestones[i];
        if (!ms.title.trim()) {
          setError(`Milestone #${i + 1}: Milestone title is required.`);
          return;
        }
        if (ms.targetDate) {
          const parsedDate = Date.parse(ms.targetDate);
          if (Number.isNaN(parsedDate)) {
            setError(`Milestone #${i + 1}: Please enter a valid target date.`);
            return;
          }
        }
        if (ms.budgetAllocation.trim() !== "") {
          const amt = Number(ms.budgetAllocation.trim());
          if (!Number.isFinite(amt) || amt < 0) {
            setError(`Milestone #${i + 1}: Budget allocation must be a valid non-negative number.`);
            return;
          }
          allocationSum += amt;
        }
      }

      const maxBudget = parseMaxBudgetInr(budgetRange);
      if (maxBudget !== null && allocationSum > maxBudget) {
        setError(
          `Sum of milestone budget allocations (₹${allocationSum.toLocaleString("en-IN")}) cannot exceed the overall project budget (₹${maxBudget.toLocaleString("en-IN")}).`
        );
        return;
      }
    }

    void submitProjectAsync();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingProject ? "Edit Legal Project" : "Post a New Legal Project"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-600">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Project Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., FEMA ODI Advisory & RBI Structuring"
            className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Practice Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
            >
              <option value="Corporate Law">Corporate Law</option>
              <option value="Finance & Regulatory">Finance & Regulatory</option>
              <option value="Indirect Tax">Indirect Tax / GST</option>
              <option value="Intellectual Property">Intellectual Property</option>
              <option value="Litigation & Arbitration">Litigation & Arbitration</option>
              <option value="Privacy & Tech Law">Privacy & Tech Law</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Budget / Retainer Range
            </label>
            <input
              type="text"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              placeholder="e.g., ₹2,50,000 - ₹4,00,000"
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Engagement Scope & Deliverables
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe key legal milestones, jurisdictions, and required practitioner credentials..."
            className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6] resize-none"
          />
        </div>

        {/* Optional Milestone Breakdown */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Milestone Breakdown (Optional)
              </p>
              <p className="text-[11px] text-slate-500">
                Break the engagement into deliverables, target dates, and optional budget allocations.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddMilestone}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-blue-200 text-[#0055F6] hover:bg-blue-50 text-xs font-bold shrink-0"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{showMilestones && milestones.length > 0 ? "+ Add Milestone" : "Add Milestone Breakdown"}</span>
            </button>
          </div>

          {showMilestones && milestones.length > 0 && (
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {milestones.map((ms, index) => (
                <div
                  key={ms.id}
                  className="p-3 rounded-xl bg-white border border-slate-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Milestone #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveMilestone(ms.id)}
                      aria-label={`Remove milestone ${index + 1}`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <input
                    type="text"
                    value={ms.title}
                    onChange={(e) => handleUpdateMilestoneField(ms.id, "title", e.target.value)}
                    placeholder="Milestone title *"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
                  />

                  <textarea
                    rows={2}
                    value={ms.deliverables}
                    onChange={(e) =>
                      handleUpdateMilestoneField(ms.id, "deliverables", e.target.value)
                    }
                    placeholder="Description / deliverables"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6] resize-none"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Target Date
                      </label>
                      <input
                        type="date"
                        value={ms.targetDate}
                        onChange={(e) =>
                          handleUpdateMilestoneField(ms.id, "targetDate", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Budget Allocation (₹ Optional)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="1"
                        value={ms.budgetAllocation}
                        onChange={(e) =>
                          handleUpdateMilestoneField(ms.id, "budgetAllocation", e.target.value)
                        }
                        placeholder="e.g., 50000"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-[#0055F6]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStatus("Active")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                status === "Active"
                  ? "bg-blue-50 text-[#0055F6] border border-blue-200"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              Publish Now
            </button>
            <button
              type="button"
              onClick={() => setStatus("Draft")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                status === "Draft"
                  ? "bg-slate-200 text-slate-800"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              Save as Draft
            </button>
          </div>

          <ActionButton
            type="submit"
            variant="primary"
            size="md"
            shape="rounded"
            leftIcon={<PlusCircle />}
            pending={isSubmitting}
            pendingLabel={
              editingProject
                ? "Saving..."
                : status === "Draft"
                ? "Saving Draft..."
                : "Publishing..."
            }
          >
            {editingProject
              ? "Save Changes"
              : status === "Draft"
              ? "Save Draft"
              : "Publish Project"}
          </ActionButton>
        </div>
      </form>
    </Modal>
  );
}
