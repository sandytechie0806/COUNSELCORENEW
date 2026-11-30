"use client";

import React from "react";

interface BatteryUsageMeterProps {
  label: string;
  remaining: number;
  total: number;
  unit?: string;
}

export default function BatteryUsageMeter({
  label,
  remaining,
  total,
  unit = "",
}: BatteryUsageMeterProps) {
  const safeTotal = Math.max(total, 1);
  const pct = Math.max(0, Math.min(100, Math.round((remaining / safeTotal) * 100)));

  const statusColor =
    pct <= 15
      ? {
          fill: "bg-rose-500",
          border: "border-rose-300",
          text: "text-rose-600",
          badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
          tag: pct === 0 ? "Exhausted" : "Critical",
        }
      : pct < 40
      ? {
          fill: "bg-amber-500",
          border: "border-amber-300",
          text: "text-amber-600",
          badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
          tag: "Low",
        }
      : {
          fill: "bg-gradient-to-r from-[#0055F6] to-emerald-500",
          border: "border-blue-200",
          text: "text-[#0055F6]",
          badgeBg: "bg-blue-50 text-[#0055F6] border-blue-200",
          tag: "Healthy",
        };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-700">{label}</span>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-500">
            {remaining} / {total} {unit}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${statusColor.badgeBg}`}
          >
            {pct}% • {statusColor.tag}
          </span>
        </div>
      </div>

      {/* Battery Body + Terminal Cap */}
      <div className="flex items-center gap-1">
        <div
          className={`relative flex-1 h-5 rounded-lg border-2 ${statusColor.border} bg-slate-100/90 p-0.5 overflow-hidden`}
        >
          <div
            className={`h-full rounded-md transition-all duration-500 ${statusColor.fill} ${
              pct <= 15 && pct > 0 ? "animate-pulse" : ""
            }`}
            style={{ width: `${pct}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span
              className={`text-[10px] font-black tracking-wide ${
                pct > 48 ? "text-white drop-shadow-xs" : "text-slate-700"
              }`}
            >
              {pct}%
            </span>
          </div>
        </div>
        {/* Battery Terminal Cap */}
        <div className={`w-1.5 h-2.5 rounded-r-sm ${statusColor.fill}`} />
      </div>
    </div>
  );
}
