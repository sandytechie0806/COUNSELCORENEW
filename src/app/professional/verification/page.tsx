"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Upload,
  Eye,
  Star,
  FileText,
  AlertCircle,
  X,
} from "lucide-react";

export default function ProfessionalVerificationPage() {
  const [documents, setDocuments] = useState([
    {
      id: "id_proof",
      title: "Identity Proof",
      subtitle: "Aadhaar / PAN / Passport",
      status: "Verified",
      file: "pan_card_surya.pdf",
    },
    {
      id: "prof_qual",
      title: "Professional Qualification",
      subtitle: "CA Certificate / Membership (ICAI)",
      status: "Verified",
      file: "icai_ca_certificate.pdf",
    },
    {
      id: "prof_reg",
      title: "Professional Registration",
      subtitle: "ICAI Membership Number / Certificate",
      status: "Under Review",
      file: "cop_registration_doc.pdf",
    },
    {
      id: "address_proof",
      title: "Address Proof",
      subtitle: "Utility Bill / Bank Statement / Aadhaar",
      status: "Not Uploaded",
      file: null,
    },
  ]);

  const [uploadModal, setUploadModal] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<string>("");

  const handleUploadSubmit = (docId: string) => {
    if (!selectedFile) return;
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? { ...doc, status: "Under Review", file: selectedFile }
          : doc
      )
    );
    setUploadModal(null);
    setSelectedFile("");
  };

  const verifiedCount = documents.filter((d) => d.status === "Verified").length;
  const progressPercent = Math.round((verifiedCount / documents.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Title with Blue Verified Checkmark (Page 16) */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          Verification
          <ShieldCheck className="w-7 h-7 text-[#0055F6] inline fill-blue-50" />
        </h1>
        <p className="text-slate-500 font-medium text-base mt-1">
          Verify your professional identity to build trust and get more opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Side: Required Verifications List - Matching Page 16 */}
        <div className="lg:col-span-8 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-[#0055F6]" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Required Verifications</h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mb-6">
            Submit the following documents to verify your professional profile.
          </p>

          <div className="divide-y divide-slate-100">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{doc.title}</h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{doc.subtitle}</p>
                  {doc.file && (
                    <span className="text-[11px] font-semibold text-blue-600 block mt-1 truncate">
                      Attached: {doc.file}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                  {/* Status Pill matching Page 16 */}
                  {doc.status === "Verified" && (
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                  {doc.status === "Under Review" && (
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-[#0055F6] border border-blue-100 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Under Review
                    </span>
                  )}
                  {doc.status === "Not Uploaded" && (
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200">
                      — Not Uploaded
                    </span>
                  )}

                  {/* Action Button matching Page 16 */}
                  {doc.status === "Not Uploaded" ? (
                    <button
                      onClick={() => setUploadModal(doc.id)}
                      className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4] transition-all flex items-center gap-1.5 shadow-sm shadow-blue-500/20"
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Viewing document: ${doc.file || doc.title}`)}
                      className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-slate-200 hover:border-blue-400 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Cards: Status + Why Get Verified - Matching Page 16 */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 1: Verification Status */}
          <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-[#0055F6] shrink-0" strokeWidth={1.8} />
              <div>
                <h3 className="text-base font-bold text-slate-900">Verification Status</h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0055F6]">
                  <Clock className="w-3 h-3" /> In Progress
                </span>
              </div>
            </div>

            <p className="text-xs font-semibold text-slate-500 mb-2">
              {verifiedCount} of {documents.length} verifications completed
            </p>

            {/* Progress Bar (Page 16) */}
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-2">
              <div
                className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <div className="text-right text-xs font-black text-slate-800">
              {progressPercent}%
            </div>
          </div>

          {/* Card 2: Why Get Verified? */}
          <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Why Get Verified?
            </h3>

            <ul className="space-y-3">
              {[
                "Build trust with corporates",
                "Get more project opportunities",
                "Higher chances of selection",
                "Access to premium projects",
                "Secure and verified payments",
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {uploadModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900">Upload Document</h3>
              <button onClick={() => setUploadModal(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 font-medium">
              Upload PDF or image format (Max 5MB). File will be reviewed by admin within 24 hours.
            </p>

            <div className="border-2 border-dashed border-blue-200 rounded-2xl p-6 text-center bg-blue-50/50">
              <Upload className="w-8 h-8 text-[#0055F6] mx-auto mb-2" />
              <input
                type="file"
                id="docUpload"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) setSelectedFile(e.target.files[0].name);
                }}
              />
              <label
                htmlFor="docUpload"
                className="cursor-pointer text-xs font-bold text-[#0055F6] hover:underline block"
              >
                Choose File from Computer
              </label>
              {selectedFile && (
                <p className="mt-2 text-xs font-bold text-emerald-600">
                  Selected: {selectedFile}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setUploadModal(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                disabled={!selectedFile}
                onClick={() => handleUploadSubmit(uploadModal)}
                className="px-5 py-2 rounded-full bg-[#0055F6] disabled:bg-slate-300 text-white text-xs font-bold shadow-md shadow-blue-500/20"
              >
                Submit for Verification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

