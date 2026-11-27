"use client";

import React from "react";
import { CheckCircle2, Clock, AlertCircle, XCircle } from "@/components/ui/Icons";

export type StatusType =
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Accepted"
  | "Rejected"
  | "Ongoing"
  | "Completed"
  | "Paid"
  | "In Escrow"
  | "Pending"
  | "Cancelled"
  | string;

interface StatusBadgeProps {
  status: StatusType;
  size?: "sm" | "md";
  showIcon?: boolean;
  className?: string;
}

export function StatusBadge({
  status,
  size = "md",
  showIcon = true,
  className = "",
}: StatusBadgeProps) {
  const norm = (status || "").toLowerCase().trim();

  let style = "bg-slate-100 text-slate-700 border-slate-200";
  let icon = <Clock className="w-3.5 h-3.5" />;

  switch (norm) {
    case "applied":
    case "pending":
      style = "bg-blue-50 text-[#0055F6] border-blue-200/80";
      icon = <Clock className="w-3.5 h-3.5 text-[#0055F6]" />;
      break;

    case "under review":
    case "in review":
      style = "bg-amber-50 text-amber-700 border-amber-200/80";
      icon = <Clock className="w-3.5 h-3.5 text-amber-600" />;
      break;

    case "shortlisted":
      style = "bg-indigo-50 text-indigo-700 border-indigo-200/80";
      icon = <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />;
      break;

    case "accepted":
    case "completed":
    case "paid":
      style = "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      icon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
      break;

    case "ongoing":
      style = "bg-blue-50 text-[#0055F6] border-blue-200/80";
      icon = <Clock className="w-3.5 h-3.5 text-[#0055F6]" />;
      break;

    case "in escrow":
      style = "bg-sky-50 text-sky-700 border-sky-200/80";
      icon = <Clock className="w-3.5 h-3.5 text-sky-600" />;
      break;

    case "rejected":
    case "cancelled":
      style = "bg-red-50 text-red-700 border-red-200/80";
      icon = <XCircle className="w-3.5 h-3.5 text-red-600" />;
      break;

    default:
      style = "bg-slate-100 text-slate-700 border-slate-200";
      icon = <AlertCircle className="w-3.5 h-3.5 text-slate-500" />;
      break;
  }

  const sizeClasses =
    size === "sm"
      ? "px-2.5 py-0.5 text-xs font-semibold"
      : "px-3.5 py-1 text-xs font-bold";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${style} ${sizeClasses} ${className}`}
    >
      {showIcon && icon}
      <span className="capitalize">{status}</span>
    </span>
  );
}

export default StatusBadge;
