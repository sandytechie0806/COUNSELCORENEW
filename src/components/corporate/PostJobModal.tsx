"use client";

import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
import { AvailabilityType, CorporateJob } from "@/lib/corporateData";
import { PlusCircle, Save } from "@/components/ui/Icons";
import { useAsyncAction } from "@/hooks/useLoading";
import ActionButton from "@/components/ui/ActionButton";

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateJob: (job: CorporateJob) => void;
  onUpdateJob?: (job: CorporateJob) => void;
  jobToEdit?: CorporateJob | null;
}

export default function PostJobModal({
  isOpen,
  onClose,
  onCreateJob,
  onUpdateJob,
  jobToEdit,
}: PostJobModalProps) {
  const isEditing = Boolean(jobToEdit);

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("Corporate Law & M&A");
  const [workMode, setWorkMode] = useState<AvailabilityType>("Hybrid");
  const [employmentType, setEmploymentType] = useState<CorporateJob["employmentType"]>("Full-time");
  const [experienceLevel, setExperienceLevel] = useState<CorporateJob["experienceLevel"]>("5 - 8 years");
  const [compensation, setCompensation] = useState("");
  const [location, setLocation] = useState("");
  const [openings, setOpenings] = useState("1");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Draft">("Active");
  const [error, setError] = useState("");

  useEffect(() => {
    if (jobToEdit) {
      setTitle(jobToEdit.title);
      setDepartment(jobToEdit.department);
      setWorkMode(jobToEdit.workMode);
      setEmploymentType(jobToEdit.employmentType);
      setExperienceLevel(jobToEdit.experienceLevel);
      setCompensation(jobToEdit.compensation);
      setLocation(jobToEdit.location);
      setOpenings(jobToEdit.openings ? String(jobToEdit.openings) : "1");
      setDescription(jobToEdit.description);
      setStatus(jobToEdit.status === "Draft" ? "Draft" : "Active");
      setError("");
    } else {
      setTitle("");
      setDepartment("Corporate Law & M&A");
      setWorkMode("Hybrid");
      setEmploymentType("Full-time");
      setExperienceLevel("5 - 8 years");
      setCompensation("");
      setLocation("");
      setOpenings("1");
      setDescription("");
      setStatus("Active");
      setError("");
    }
  }, [jobToEdit, isOpen]);

  const { run: submitJobAsync, pending: isSubmitting } = useAsyncAction(async () => {
    if (isEditing && jobToEdit && onUpdateJob) {
      const updated: CorporateJob = {
        ...jobToEdit,
        title: title.trim(),
        department,
        workMode,
        employmentType,
        experienceLevel,
        compensation: compensation.trim(),
        location: location.trim(),
        openings: Math.max(1, parseInt(openings, 10) || 1),
        description: description.trim(),
        status,
      };
      onUpdateJob(updated);
      onClose();
      return;
    }

    const newJob: CorporateJob = {
      id: `JOB-${Math.floor(405 + Math.random() * 500)}`,
      title: title.trim(),
      department,
      workMode,
      employmentType,
      experienceLevel,
      compensation: compensation.trim(),
      location: location.trim(),
      openings: Math.max(1, parseInt(openings, 10) || 1),
      description: description.trim(),
      status,
      postedAt: status === "Draft" ? "Saved just now" : "Posted just now",
      applicantsCount: 0,
    };

    onCreateJob(newJob);
    onClose();
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !compensation.trim() || !location.trim() || !description.trim()) {
      setError("Please fill in the job title, compensation, location, and role description.");
      return;
    }
    void submitJobAsync();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? "Edit Job" : "Post a New Job Opening"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Job Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Senior Corporate Legal Counsel"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#0055F6]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Practice Area / Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:border-[#0055F6]"
            >
              <option value="Corporate Law & M&A">Corporate Law &amp; M&amp;A</option>
              <option value="Direct Taxation">Direct Taxation</option>
              <option value="GST & Indirect Taxes">GST &amp; Indirect Taxes</option>
              <option value="Secretarial & Compliance">Secretarial &amp; Compliance</option>
              <option value="Banking & Finance">Banking &amp; Finance</option>
              <option value="Intellectual Property">Intellectual Property</option>
              <option value="Labour & Employment">Labour &amp; Employment</option>
              <option value="NCLT & Insolvency">NCLT &amp; Insolvency</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Employment Type
            </label>
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value as CorporateJob["employmentType"])}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:border-[#0055F6]"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Retainer">Retainer</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Work Mode
            </label>
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value as AvailabilityType)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:border-[#0055F6]"
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">On-site</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Experience Level
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value as CorporateJob["experienceLevel"])}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:border-[#0055F6]"
            >
              <option value="< 3 years">&lt; 3 years</option>
              <option value="3 - 5 years">3 - 5 years</option>
              <option value="5 - 8 years">5 - 8 years</option>
              <option value="8+ years">8+ years</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Compensation
            </label>
            <input
              type="text"
              value={compensation}
              onChange={(e) => setCompensation(e.target.value)}
              placeholder="e.g., ₹24L - ₹32L /yr"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Mumbai, MH"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Openings
            </label>
            <input
              type="number"
              min="1"
              value={openings}
              onChange={(e) => setOpenings(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#0055F6]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Job Description &amp; Requirements
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe key responsibilities, required credentials (LL.B., CA, CS), and deliverables..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-[#0055F6] resize-none"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="radio"
                name="jobStatus"
                checked={status === "Active"}
                onChange={() => setStatus("Active")}
                className="accent-[#0055F6]"
              />
              Publish Immediately
            </label>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="radio"
                name="jobStatus"
                checked={status === "Draft"}
                onChange={() => setStatus("Draft")}
                className="accent-[#0055F6]"
              />
              Save as Draft
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <ActionButton
              type="submit"
              pending={isSubmitting}
              pendingLabel={
                status === "Draft"
                  ? "Saving Draft..."
                  : isEditing
                  ? "Saving..."
                  : "Posting..."
              }
              className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 disabled:opacity-80"
            >
              {isEditing ? <Save className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
              <span>{isEditing ? "Save Changes" : status === "Draft" ? "Save Draft" : "Publish Job"}</span>
            </ActionButton>
          </div>
        </div>
      </form>
    </Modal>
  );
}
