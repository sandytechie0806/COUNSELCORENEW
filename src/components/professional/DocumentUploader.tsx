"use client";

import React, { useState } from "react";
import { SupportingDocument } from "@/lib/types/profile";
import { FileText, Upload, Trash2, CheckCircle2, AlertCircle, FileCheck } from "@/components/ui/Icons";

interface DocumentUploaderProps {
  documents: SupportingDocument[];
  onChange: (docs: SupportingDocument[]) => void;
  error?: string;
  roleLabel?: string;
}

export default function DocumentUploader({
  documents = [],
  onChange,
  error,
  roleLabel = "Professional",
}: DocumentUploaderProps) {
  const [uploadError, setUploadError] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError("");
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newDocs: SupportingDocument[] = [...documents];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type.toLowerCase())) {
        setUploadError(`File "${file.name}" has invalid format. Only PDF, JPG, PNG, or WEBP allowed.`);
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        setUploadError(`File "${file.name}" exceeds 10 MB limit.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        newDocs.push({
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl,
          uploadedAt: new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
        });
        onChange([...newDocs]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseSampleDocument = () => {
    setUploadError("");
    const sampleDoc: SupportingDocument = {
      name: `${roleLabel.replace(/[^a-zA-Z]/g, "_")}_Certificate.pdf`,
      size: 1420000,
      type: "application/pdf",
      dataUrl: "data:application/pdf;base64,JVBERi0xLjQKJ...",
      uploadedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    onChange([...documents, sampleDoc]);
  };

  const handleRemove = (index: number) => {
    const updated = documents.filter((_, i) => i !== index);
    onChange(updated);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${Math.round(bytes / 1024)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-bold text-slate-800">
          Supporting Documents <span className="text-red-500">*</span>
        </label>
        <span className="text-xs text-slate-400">PDF, JPG, PNG (Max 10 MB)</span>
      </div>

      {/* Compact Clean Upload Bar */}
      <div className="border border-dashed border-slate-300 hover:border-[#0055F6] rounded-2xl p-4 bg-slate-50/60 transition-all flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#0055F6] flex items-center justify-center shrink-0">
            <Upload className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-slate-800">
              Upload Certificate, Bar Sanad or Degree
            </p>
            <p className="text-[11px] text-slate-500">
              Required for verified badge. Encrypted and stored securely.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
          <label className="cursor-pointer px-3.5 py-2 bg-[#0055F6] hover:bg-[#0047D4] text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 inline-flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" />
            <span>Browse</span>
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleUseSampleDocument}
            className="px-3 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all active:scale-95 flex items-center gap-1"
          >
            <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Use Sample Doc</span>
          </button>
        </div>
      </div>

      {/* Upload Error */}
      {uploadError && (
        <p className="text-xs text-red-500 mt-2 font-medium flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{uploadError}</span>
        </p>
      )}

      {/* Uploaded Documents List */}
      {documents.length > 0 && (
        <div className="mt-2.5 space-y-1.5">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 block truncate">
                    {doc.name}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span>{formatSize(doc.size)}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" /> Ready
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="w-7 h-7 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 flex items-center justify-center transition-all shrink-0"
                title="Remove file"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && !uploadError && (
        <p className="text-xs text-red-500 mt-1 font-medium flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
