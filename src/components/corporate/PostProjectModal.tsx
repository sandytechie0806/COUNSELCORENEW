"use client";

import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
import { CorporateProject } from "@/lib/corporateData";
import { PlusCircle } from "@/components/ui/Icons";
import { useAsyncAction } from "@/hooks/useLoading";
import ActionButton from "@/components/ui/ActionButton";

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
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setCategory(editingProject.category || "Corporate Law");
      setBudgetRange(editingProject.budgetRange);
      setDescription(editingProject.description);
      setStatus(editingProject.status === "Draft" ? "Draft" : "Active");
      setError("");
    } else {
      setTitle("");
      setCategory("Corporate Law");
      setBudgetRange("");
      setDescription("");
      setStatus("Active");
      setError("");
    }
  }, [editingProject, isOpen]);

  const { run: submitProjectAsync, pending: isSubmitting } = useAsyncAction(
    async () => {
      const formattedDate = formatDateDDMMMYYYY();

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
      };

      onCreateProject(newProject);
      setTitle("");
      setBudgetRange("");
      setDescription("");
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
            pending={isSubmitting}
            pendingLabel={
              editingProject
                ? "Saving..."
                : status === "Draft"
                ? "Saving Draft..."
                : "Publishing..."
            }
            className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all disabled:opacity-80"
          >
            <PlusCircle className="w-4 h-4" />
            <span>
              {editingProject
                ? "Save Changes"
                : status === "Draft"
                ? "Save Draft"
                : "Publish Project"}
            </span>
          </ActionButton>
        </div>
      </form>
    </Modal>
  );
}
