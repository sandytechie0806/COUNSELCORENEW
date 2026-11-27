"use client";

import React, { useState, useRef } from "react";
import { FileText, Upload, Trash2, RefreshCw, CheckCircle2, AlertCircle } from "@/components/ui/Icons";

interface ResumeUploaderProps {
  resumeName?: string;
  resumeSize?: number;
  resumeUrl?: string;
  onUpload: (name: string, size: number, url: string) => void;
  onRemove: () => void;
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes === 0) return "0 KB";
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export default function ResumeUploader({
  resumeName,
  resumeSize,
  resumeUrl,
  onUpload,
  onRemove,
}: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file?: File) => {
    if (!file) return;
    setError(null);

    const validExtensions = [".pdf", ".doc", ".docx"];
    const extension = "." + (file.name.split(".").pop() || "").toLowerCase();
    if (!validExtensions.includes(extension)) {
      setError("Only PDF, DOC, or DOCX formats are supported.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Resume file size cannot exceed 5 MB.");
      return;
    }

    // Mock URL for instant client-side demo
    const mockUrl = URL.createObjectURL(file);
    onUpload(file.name, file.size, mockUrl);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-bold text-slate-800">
          Professional Resume / Curriculum Vitae
          <span className="text-xs font-normal text-slate-500 ml-2">(Optional)</span>
        </label>
        <span className="text-xs text-slate-500">PDF, DOC, DOCX (Max 5 MB)</span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(e) => {
          if (e.target.files?.[0]) handleFile(e.target.files[0]);
        }}
        className="hidden"
      />

      {resumeName ? (
        <div className="p-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">{resumeName}</p>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              </div>
              <p className="text-xs text-slate-500 font-medium">{formatBytes(resumeSize)} • Attached</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Replace</span>
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
              title="Remove resume"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`p-6 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all ${
            isDragging
              ? "border-[#0055F6] bg-blue-50/50"
              : "border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-white shadow-2xs border border-slate-200/80 mx-auto flex items-center justify-center text-[#0055F6] mb-2.5">
            <Upload className="w-4 h-4" />
          </div>
          <p className="text-xs sm:text-sm font-bold text-slate-800">
            Click to upload or drag & drop your resume
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Auto-fills your client applications and proposal submissions
          </p>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-500 font-medium mt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
