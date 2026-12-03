"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Share2,
  ShieldCheck,
  Check,
  FileText,
  Clock,
} from "@/components/ui/Icons";
import { getJobById, isJobSaved, toggleSaveJob, getApplications, addApplication, getUserProfile, getSession } from "@/lib/mockStore";
import { Job } from "@/data/mock";
import { useToast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";
import { useSimulatedLoading, useAsyncAction } from "@/hooks/useLoading";
import { ProfessionalJobDetailSkeleton } from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const jobId = typeof params?.id === "string" ? params.id : "";

  const [job, setJob] = useState<Job | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  // Apply modal
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [expectedPay, setExpectedPay] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    if (!jobId) {
      setStoreReady(true);
      return;
    }
    const found = getJobById(jobId);
    if (found) {
      setJob(found);
      setIsSaved(isJobSaved(jobId));
      const apps = getApplications();
      setIsApplied(apps.some((a) => a.listingId === jobId));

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
    }
    setStoreReady(true);
  }, [jobId]);

  const isPageLoading = useSimulatedLoading(jobId || "job-detail", {
    ready: storeReady,
  });

  const { run: runApplySubmit, pending: isSubmitting } = useAsyncAction(
    async () => {
      if (!job) return;
      addApplication({
        type: "job",
        listingId: job.id,
        title: job.title,
        company: job.company || job.corporateName || "",
        corporateName: job.corporateName || job.company,
        practiceArea: job.practiceArea,
        location: job.location,
        status: "Applied",
        appliedDate: new Date().toISOString(),
        proposedAmount: expectedPay || job.salaryRange,
        notes: coverNote ? `Cover Note: ${coverNote}` : undefined,
      });

      setIsApplied(true);
      setIsApplyModalOpen(false);
      showToast("Application submitted successfully!", "success");
    }
  );

  if (isPageLoading) {
    return <ProfessionalJobDetailSkeleton />;
  }

  if (!job) {
    return (
      <div className="space-y-4">
        <Link
          href="/professional/jobs"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0055F6]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <p className="text-base font-bold text-slate-800">Job opening not found</p>
          <p className="text-xs text-slate-500 mt-1">This listing may have been filled or expired.</p>
        </div>
      </div>
    );
  }

  const handleToggleSave = () => {
    const saved = toggleSaveJob(job.id);
    setIsSaved(saved);
    showToast(saved ? "Job saved to your bookmarks" : "Job removed from bookmarks", "info");
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runApplySubmit();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Back Link */}
      <div className="flex items-center justify-between">
        <Link
          href="/professional/jobs"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#0055F6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Openings</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSave}
            className={`p-2 rounded-full border text-xs font-bold transition-all flex items-center gap-1.5 ${
              isSaved
                ? "bg-blue-50 border-blue-200 text-[#0055F6]"
                : "border-slate-200 hover:bg-slate-50 text-slate-600"
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            <span className="hidden sm:inline">{isSaved ? "Saved" : "Save Job"}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Details + Right Apply Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Header + Full Description */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center font-black text-[#0055F6] text-xl shrink-0 shadow-2xs">
                {(job.corporateName || job.company).substring(0, 2).toUpperCase()}
              </div>
              <div className="space-y-1 min-w-0">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {job.title}
                </h1>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{job.corporateName || job.company}</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified Corporate Client
                  </span>
                </div>
              </div>
            </div>

            {/* Pill Highlights */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0055F6] border border-blue-100">
                {job.practiceArea}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {job.workMode}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {job.employmentType}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {job.experience} experience
              </span>
            </div>

            {/* Role Overview */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Engagement Overview</h2>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Key Deliverables & Responsibilities</h2>
              <ul className="space-y-2">
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements & Qualifications */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Candidate Requirements</h2>
              <ul className="space-y-2">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practice Tags */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-bold text-slate-900">Competency Tags</h2>
              <div className="flex flex-wrap gap-1.5">
                {(job.tags || job.practiceAreaTags || []).map((tag: string) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Sticky Quick Action Card */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Compensation Package</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{job.salaryRange}</p>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Disbursed directly via secure enterprise escrow</p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Location
                </span>
                <span className="font-bold text-slate-800">{job.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" /> Practice Area
                </span>
                <span className="font-bold text-slate-800">{job.practiceArea}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Work Mode
                </span>
                <span className="font-bold text-slate-800">{job.workMode}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Posted
                </span>
                <span className="font-bold text-slate-800">{job.postedDate}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              {isApplied ? (
                <div className="w-full py-3 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4" /> Application Submitted
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsApplyModalOpen(true)}
                  className="w-full py-3 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/25 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Apply Now</span>
                </button>
              )}
              <Link
                href="/professional/applications"
                className="w-full py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View All My Applications</span>
              </Link>
            </div>
          </div>

          {/* Institutional Guarantee Card */}
          <div className="bg-blue-50/70 rounded-2xl border border-blue-100 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#0055F6]">
              <ShieldCheck className="w-4 h-4" />
              <span>CounselCore Verified Opening</span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              This opening is posted by an accredited enterprise corporate legal department. Escrow-backed milestone billing applies upon retainer execution.
            </p>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply to ${job.corporateName || job.company}`}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs space-y-0.5">
            <p className="font-bold text-slate-900">{job.title}</p>
            <p className="text-slate-500">{job.salaryRange} • {job.location}</p>
          </div>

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

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Expected Compensation</label>
            <input
              type="text"
              value={expectedPay}
              onChange={(e) => setExpectedPay(e.target.value)}
              placeholder="e.g. ₹20,00,000 / year"
              className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
            />
          </div>

          {/* Attached Resume */}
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

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Cover Note <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Highlight past relevant matters or practice credentials..."
              className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsApplyModalOpen(false)}
              className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <ActionButton
              type="submit"
              pending={isSubmitting}
              pendingLabel="Submitting..."
              className="px-6 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-sm shadow-blue-500/20 disabled:opacity-80"
            >
              Submit Application
            </ActionButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
