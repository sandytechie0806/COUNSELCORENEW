"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Upload,
  Eye,
  Star,
  FileText,
  AlertCircle,
  FileCheck,
  Building2,
  Lock,
} from "@/components/ui/Icons";
import { getRoleVerificationDocs, VerificationDocument } from "@/lib/mockData";
import { safeLoadProfileLocally } from "@/lib/storage";
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";
import { useSimulatedLoading, useAsyncAction } from "@/hooks/useLoading";
import { ProfessionalVerificationSkeleton } from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function ProfessionalVerificationPage() {
  const { showToast } = useToast();
  const [userRole, setUserRole] = useState("Advocate");
  const [documents, setDocuments] = useState<VerificationDocument[]>(() =>
    getRoleVerificationDocs("Advocate")
  );

  const [uploadModalDocId, setUploadModalDocId] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<VerificationDocument | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    const profile = safeLoadProfileLocally();
    const role = profile?.role || "Advocate";
    setUserRole(role);
    setDocuments(getRoleVerificationDocs(role));
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-verification", {
    ready: storeReady,
  });

  const { run: handleUploadSubmit, pending: isUploading } = useAsyncAction(
    async (docId: string) => {
      if (!selectedFileName) return;
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === docId
            ? { ...doc, status: "Under Review", file: selectedFileName }
            : doc
        )
      );
      setUploadModalDocId(null);
      setSelectedFileName("");
      showToast("Document submitted successfully for statutory verification!");
    }
  );

  const verifiedCount = documents.filter((d) => d.status === "Verified").length;
  const progressPercent = Math.round((verifiedCount / documents.length) * 100);

  if (isPageLoading) {
    return <ProfessionalVerificationSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <span>Statutory Credential Verification</span>
          <ShieldCheck className="w-7 h-7 text-[#0055F6] inline fill-blue-50" />
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
          Accreditation verification tailored for <span className="font-bold text-slate-800">{userRole}</span> practice requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Side: Required Verifications List */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Required Statutory Credentials
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Authenticates your practice license with institutional enterprise clients.
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0055F6] border border-blue-100">
              {userRole}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 first:pt-1 last:pb-1"
              >
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{doc.title}</h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{doc.subtitle}</p>
                  {doc.file && (
                    <span className="text-xs font-semibold text-[#0055F6] flex items-center gap-1.5 mt-1.5 font-mono">
                      <FileCheck className="w-3.5 h-3.5" /> Attached: {doc.file}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                  {/* Status Pill */}
                  {doc.status === "Verified" && (
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                  {doc.status === "Under Review" && (
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-[#0055F6] border border-blue-100 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Under Review
                    </span>
                  )}
                  {doc.status === "Not Uploaded" && (
                    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                      Not Uploaded
                    </span>
                  )}

                  {/* Action Button */}
                  {doc.status === "Not Uploaded" ? (
                    <button
                      onClick={() => setUploadModalDocId(doc.id)}
                      className="px-4 sm:px-5 py-2 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4] transition-all flex items-center gap-1.5 shadow-sm shadow-blue-500/20 active:scale-95"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setPreviewDoc(doc)}
                      className="px-4 sm:px-5 py-2 rounded-full border border-slate-200 hover:border-[#0055F6] text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all flex items-center gap-1.5 hover:bg-blue-50/40"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Cards: Status + Institutional Trust */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Verification Status */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6]">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Verification Status</h3>
                <span className="text-xs font-bold text-[#0055F6] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> In Progress ({verifiedCount} of {documents.length})
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-slate-600">
                <span>Completion</span>
                <span className="text-slate-900">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Once remaining documents are reviewed, your profile will display the blue &quot;Verified Counsel&quot; seal to all corporate enterprises.
            </p>
          </div>

          {/* Card 2: Why Get Verified */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Institutional Benefits
            </h3>

            <ul className="space-y-2.5">
              {[
                "Direct invites from corporate legal counsels",
                "Priority placement in enterprise search results",
                "Instant escrow disbursement eligibility",
                "Institutional confidentiality compliance seal",
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Upload Modal (Replaces browser popup with accessible Modal) */}
      <Modal
        isOpen={!!uploadModalDocId}
        onClose={() => {
          setUploadModalDocId(null);
          setSelectedFileName("");
        }}
        title="Upload Statutory Document"
        subtitle="PDF, PNG, or JPG (Max 5MB). Encrypted and accessible only to verification admins."
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div className="border-2 border-dashed border-blue-200 rounded-2xl p-6 text-center bg-blue-50/50">
            <Upload className="w-8 h-8 text-[#0055F6] mx-auto mb-2" />
            <input
              type="file"
              id="docUploadModalInput"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) setSelectedFileName(e.target.files[0].name);
              }}
            />
            <label
              htmlFor="docUploadModalInput"
              className="cursor-pointer text-xs font-bold text-[#0055F6] hover:underline block"
            >
              Choose File from Device
            </label>
            {selectedFileName ? (
              <p className="mt-2 text-xs font-bold text-emerald-700 font-mono">
                Selected: {selectedFileName}
              </p>
            ) : (
              <p className="mt-1 text-xs text-slate-500 font-medium">
                Supports certified PDF, scanned copies, or image files
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => {
                setUploadModalDocId(null);
                setSelectedFileName("");
              }}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <ActionButton
              disabled={!selectedFileName}
              pending={isUploading}
              pendingLabel="Uploading..."
              onClick={() => uploadModalDocId && void handleUploadSubmit(uploadModalDocId)}
              className="px-6 py-2.5 rounded-full bg-[#0055F6] disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition-all shadow-sm shadow-blue-500/20"
            >
              Submit for Verification
            </ActionButton>
          </div>
        </div>
      </Modal>

      {/* Document Preview Modal (Replaces browser alert!) */}
      {previewDoc && (
        <Modal
          isOpen={!!previewDoc}
          onClose={() => setPreviewDoc(null)}
          title={`Document: ${previewDoc.title}`}
          subtitle={`Attached File: ${previewDoc.file || "No file uploaded"}`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-4">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center">
              <FileCheck className="w-12 h-12 text-[#0055F6] mb-3" />
              <h4 className="text-base font-bold text-slate-900">{previewDoc.title}</h4>
              <p className="text-xs font-mono text-slate-600 mt-1">
                {previewDoc.file || "demo_statutory_verification.pdf"}
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Status: {previewDoc.status}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  256-bit AES Encrypted
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              This statutory record was verified by CounselCore credential specialists against the official regulatory registry.
            </p>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4]"
              >
                Close Preview
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
