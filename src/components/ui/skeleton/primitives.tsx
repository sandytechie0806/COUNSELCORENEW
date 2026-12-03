"use client";

import React from "react";
import { Skeleton, SkeletonText } from "./Skeleton";

export function PageHeaderSkeleton({
  hasAction = false,
  className = "pb-2 border-b border-slate-200/70",
}: {
  hasAction?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}
    >
      <div className="space-y-2 min-w-0">
        <Skeleton variant="text" className="h-8 w-56 sm:w-72 rounded-xl" />
        <Skeleton variant="text" className="h-4 w-72 sm:w-96 max-w-full rounded-lg" />
      </div>
      {hasAction && (
        <Skeleton variant="pill" className="h-10 w-36 shrink-0" />
      )}
    </div>
  );
}

export function KpiCardSkeleton({
  roundedClass = "rounded-3xl",
  showBadge = true,
}: {
  roundedClass?: string;
  showBadge?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-white ${roundedClass} p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between space-y-4`}
    >
      <div className="flex items-center justify-between gap-2">
        <Skeleton variant="rect" className="w-11 h-11 rounded-2xl" />
        {showBadge && <Skeleton variant="pill" className="h-5 w-16" />}
      </div>
      <div className="space-y-2">
        <Skeleton variant="text" className="h-3 w-24" />
        <Skeleton variant="text" className="h-8 w-16 rounded-lg" />
        <Skeleton variant="text" className="h-3 w-32" />
      </div>
    </div>
  );
}

export function StatTileSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-2"
    >
      <Skeleton variant="text" className="h-3 w-28" />
      <Skeleton variant="text" className="h-8 w-24 rounded-lg" />
      <Skeleton variant="text" className="h-3 w-36" />
    </div>
  );
}

export function ListRowSkeleton({
  rows = 3,
  onDark = false,
}: {
  rows?: number;
  onDark?: boolean;
}) {
  return (
    <div aria-hidden="true" className="space-y-2.5">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className={`flex items-center justify-between p-3.5 rounded-2xl border ${
            onDark
              ? "border-white/15 bg-white/10"
              : "border-slate-100 bg-slate-50/70"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Skeleton variant="rect" onDark={onDark} className="w-9 h-9 rounded-xl shrink-0" />
            <div className="space-y-1.5 flex-1 max-w-[180px]">
              <Skeleton variant="text" onDark={onDark} className="h-3.5 w-full" />
              <Skeleton variant="text" onDark={onDark} className="h-2.5 w-2/3" />
            </div>
          </div>
          <Skeleton variant="circle" onDark={onDark} className="w-4 h-4 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({
  rows = 4,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div aria-hidden="true" className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[520px]">
        <thead>
          <tr className="border-b border-slate-100">
            {Array.from({ length: cols }).map((_, c) => (
              <th key={c} className="py-3 px-3 first:pl-0 last:pr-0">
                <Skeleton variant="text" className="h-3 w-20" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {Array.from({ length: cols }).map((_, c) => (
                <td key={c} className="py-4 px-3 first:pl-0 last:pr-0">
                  {c === 0 ? (
                    <div className="space-y-1.5">
                      <Skeleton variant="text" className="h-4 w-44" />
                      <Skeleton variant="text" className="h-3 w-28" />
                    </div>
                  ) : c === cols - 1 ? (
                    <div className="flex justify-end">
                      <Skeleton variant="pill" className="h-7 w-20" />
                    </div>
                  ) : (
                    <Skeleton variant="text" className="h-4 w-20" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DEFAULT_BAR_HEIGHTS = ["55%", "78%", "48%", "90%", "68%", "82%", "60%", "74%"];

export function ChartBarsSkeleton({ bars = 6 }: { bars?: number }) {
  return (
    <div
      aria-hidden="true"
      className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-4 border-b border-slate-100 pb-2"
    >
      {Array.from({ length: bars }).map((_, idx) => {
        const h = DEFAULT_BAR_HEIGHTS[idx % DEFAULT_BAR_HEIGHTS.length];
        return (
          <div
            key={idx}
            className="flex-1 h-full flex flex-col items-center justify-end gap-2 min-w-0"
          >
            <div className="relative w-full max-w-[54px] h-full flex items-end justify-center">
              <div
                className="w-full rounded-t-2xl skeleton"
                style={{ height: h }}
              />
            </div>
            <Skeleton variant="text" className="h-3 w-10" />
          </div>
        );
      })}
    </div>
  );
}

export function DonutSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col justify-between space-y-5">
      <div className="flex items-center justify-center py-2">
        <div className="relative w-36 h-36 flex items-center justify-center">
          <div className="w-36 h-36 rounded-full border-[14px] border-slate-200/70 skeleton bg-transparent" />
          <div className="absolute w-20 h-20 rounded-full bg-white flex flex-col items-center justify-center gap-1">
            <Skeleton variant="text" className="h-4 w-10" />
            <Skeleton variant="text" className="h-2.5 w-12" />
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Skeleton variant="circle" className="w-2.5 h-2.5" />
              <Skeleton variant="text" className="h-3 w-28" />
            </div>
            <Skeleton variant="text" className="h-3 w-8" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FormSkeleton({
  fields = 6,
  columns = 2,
}: {
  fields?: number;
  columns?: 1 | 2;
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid grid-cols-1 ${
        columns === 2 ? "sm:grid-cols-2" : ""
      } gap-5`}
    >
      {Array.from({ length: fields }).map((_, idx) => (
        <div key={idx} className="space-y-2">
          <Skeleton variant="text" className="h-3 w-28" />
          <Skeleton variant="rect" className="h-11 w-full rounded-2xl" />
        </div>
      ))}
    </div>
  );
}

export function JobCardSkeleton({
  variant = "corporate",
}: {
  variant?: "corporate" | "professional";
}) {
  if (variant === "professional") {
    return (
      <div
        aria-hidden="true"
        className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <Skeleton variant="rect" className="w-12 h-12 rounded-xl shrink-0" />
            <div className="space-y-2 flex-1 max-w-md">
              <Skeleton variant="text" className="h-5 w-3/4" />
              <div className="flex items-center gap-2">
                <Skeleton variant="text" className="h-3.5 w-32" />
                <Skeleton variant="pill" className="h-5 w-28" />
              </div>
            </div>
          </div>
          <Skeleton variant="circle" className="w-9 h-9 shrink-0" />
        </div>

        <SkeletonText lines={2} lineClassName="h-3" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3.5 border-t border-slate-100">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="text" className="h-4 w-24" />
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <Skeleton variant="pill" className="h-6 w-24" />
            <Skeleton variant="pill" className="h-6 w-16" />
          </div>
          <div className="flex gap-2">
            <Skeleton variant="pill" className="h-8 w-24" />
            <Skeleton variant="pill" className="h-8 w-24" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between space-y-4"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2 flex-1">
            <Skeleton variant="text" className="h-3 w-32" />
            <Skeleton variant="text" className="h-5 w-48" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Skeleton variant="pill" className="h-6 w-16" />
            <Skeleton variant="rect" className="w-7 h-7 rounded-xl" />
            <Skeleton variant="rect" className="w-7 h-7 rounded-xl" />
          </div>
        </div>

        <SkeletonText lines={2} lineClassName="h-3" />

        <div className="flex flex-wrap gap-2">
          <Skeleton variant="rect" className="h-6 w-20 rounded-lg" />
          <Skeleton variant="rect" className="h-6 w-16 rounded-lg" />
          <Skeleton variant="rect" className="h-6 w-20 rounded-lg" />
          <Skeleton variant="rect" className="h-6 w-24 rounded-lg" />
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="space-y-1.5">
          <Skeleton variant="text" className="h-3.5 w-28" />
          <Skeleton variant="text" className="h-3 w-36" />
        </div>
        <div className="flex gap-2">
          <Skeleton variant="pill" className="h-8 w-24" />
          <Skeleton variant="pill" className="h-8 w-28" />
        </div>
      </div>
    </div>
  );
}

export function ProfessionalCardSkeleton({
  compact = false,
}: {
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div
        aria-hidden="true"
        className="p-4 sm:p-5 rounded-3xl border border-slate-100 bg-white shadow-xs flex flex-col justify-between gap-4"
      >
        <div className="flex items-start gap-3.5">
          <Skeleton variant="rect" className="w-12 h-12 rounded-2xl shrink-0" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton variant="text" className="h-4 w-32" />
            <Skeleton variant="text" className="h-3 w-40" />
            <div className="flex gap-1.5 pt-1">
              <Skeleton variant="rect" className="h-5 w-20 rounded-lg" />
              <Skeleton variant="rect" className="h-5 w-20 rounded-lg" />
            </div>
          </div>
        </div>
        <Skeleton variant="rect" className="h-9 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs"
    >
      <div className="flex flex-col md:flex-row gap-5">
        <Skeleton variant="rect" className="w-16 h-16 rounded-2xl shrink-0" />
        <div className="flex-1 space-y-3 min-w-0">
          <div className="space-y-1.5">
            <Skeleton variant="text" className="h-5 w-44" />
            <Skeleton variant="text" className="h-3.5 w-52" />
          </div>
          <SkeletonText lines={2} lineClassName="h-3" />
          <div className="flex flex-wrap gap-1.5">
            <Skeleton variant="rect" className="h-6 w-24 rounded-xl" />
            <Skeleton variant="rect" className="h-6 w-20 rounded-xl" />
            <Skeleton variant="rect" className="h-6 w-28 rounded-xl" />
          </div>
          <div className="flex gap-4 pt-1">
            <Skeleton variant="text" className="h-3.5 w-24" />
            <Skeleton variant="text" className="h-3.5 w-20" />
            <Skeleton variant="text" className="h-3.5 w-24" />
          </div>
        </div>
        <div className="flex flex-row md:flex-col justify-end gap-2.5 shrink-0 md:pt-6">
          <Skeleton variant="rect" className="h-10 w-28 rounded-2xl" />
          <Skeleton variant="rect" className="h-10 w-28 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function ProjectCardSkeleton({
  variant = "corporate",
}: {
  variant?: "corporate" | "professional" | "active";
}) {
  if (variant === "active") {
    return (
      <div
        aria-hidden="true"
        className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="space-y-2">
            <div className="flex gap-2">
              <Skeleton variant="pill" className="h-5 w-20" />
              <Skeleton variant="pill" className="h-5 w-20" />
            </div>
            <Skeleton variant="text" className="h-5 w-64" />
            <Skeleton variant="text" className="h-3.5 w-44" />
          </div>
          <div className="space-y-1.5 sm:items-end flex flex-col">
            <Skeleton variant="text" className="h-6 w-24" />
            <Skeleton variant="text" className="h-3 w-32" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <Skeleton variant="text" className="h-3 w-40" />
            <Skeleton variant="text" className="h-3 w-10" />
          </div>
          <Skeleton variant="pill" className="h-2.5 w-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="p-3.5 rounded-xl border border-slate-200/70 space-y-2"
            >
              <div className="flex justify-between">
                <Skeleton variant="text" className="h-3.5 w-16" />
                <Skeleton variant="pill" className="h-5 w-20" />
              </div>
              <Skeleton variant="text" className="h-3.5 w-36" />
              <Skeleton variant="text" className="h-3 w-24" />
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-end gap-2.5">
          <Skeleton variant="pill" className="h-9 w-36" />
          <Skeleton variant="pill" className="h-9 w-44" />
        </div>
      </div>
    );
  }

  if (variant === "professional") {
    return (
      <div
        aria-hidden="true"
        className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <Skeleton variant="pill" className="h-5 w-28" />
              <Skeleton variant="text" className="h-5 w-56" />
              <Skeleton variant="text" className="h-3.5 w-44" />
            </div>
            <div className="space-y-1 flex flex-col items-end">
              <Skeleton variant="text" className="h-5 w-24" />
              <Skeleton variant="text" className="h-3 w-16" />
            </div>
          </div>
          <SkeletonText lines={2} lineClassName="h-3" />
          <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl">
            <Skeleton variant="text" className="h-8 w-full" />
            <Skeleton variant="text" className="h-8 w-full" />
            <Skeleton variant="text" className="h-8 w-full" />
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <Skeleton variant="text" className="h-3.5 w-32" />
          <Skeleton variant="pill" className="h-9 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5"
    >
      <div className="space-y-2.5 flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton variant="rect" className="h-5 w-20 rounded-lg" />
          <Skeleton variant="pill" className="h-5 w-20" />
          <Skeleton variant="text" className="h-4 w-28" />
        </div>
        <Skeleton variant="text" className="h-5 w-64" />
        <SkeletonText lines={2} lineClassName="h-3" />
        <div className="flex gap-4 pt-1">
          <Skeleton variant="text" className="h-3.5 w-24" />
          <Skeleton variant="text" className="h-3.5 w-24" />
        </div>
      </div>
      <div className="flex sm:flex-col gap-2 shrink-0">
        <Skeleton variant="rect" className="h-10 w-32 rounded-2xl" />
        <div className="flex gap-2">
          <Skeleton variant="rect" className="h-8 w-14 rounded-xl" />
          <Skeleton variant="rect" className="h-8 w-16 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function ApplicationCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-2 flex-1">
          <div className="flex gap-2">
            <Skeleton variant="rect" className="h-5 w-16 rounded" />
            <Skeleton variant="pill" className="h-5 w-28" />
            <Skeleton variant="pill" className="h-5 w-24" />
          </div>
          <Skeleton variant="text" className="h-5 w-64" />
          <Skeleton variant="text" className="h-3.5 w-52" />
        </div>
        <div className="space-y-1 sm:items-end flex flex-col">
          <Skeleton variant="text" className="h-5 w-28" />
          <Skeleton variant="text" className="h-3 w-24" />
        </div>
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <Skeleton variant="text" className="h-3.5 w-36" />
        <div className="flex gap-2">
          <Skeleton variant="pill" className="h-8 w-24" />
          <Skeleton variant="pill" className="h-8 w-28" />
        </div>
      </div>
    </div>
  );
}

export function TransactionRowSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <tbody aria-hidden="true" className="divide-y divide-slate-100">
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i}>
          <td className="py-3.5 px-4">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-3.5 w-24" />
              <Skeleton variant="text" className="h-3 w-16" />
            </div>
          </td>
          <td className="py-3.5 px-4">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-3.5 w-44" />
              <Skeleton variant="text" className="h-3 w-28" />
            </div>
          </td>
          <td className="py-3.5 px-4 text-right">
            <Skeleton variant="text" className="h-4 w-20 ml-auto" />
          </td>
          <td className="py-3.5 px-4 text-right">
            <Skeleton variant="text" className="h-4 w-16 ml-auto" />
          </td>
          <td className="py-3.5 px-4 text-right">
            <Skeleton variant="text" className="h-4 w-20 ml-auto" />
          </td>
          <td className="py-3.5 px-4">
            <Skeleton variant="pill" className="h-6 w-20 mx-auto" />
          </td>
          <td className="py-3.5 px-4 text-right">
            <Skeleton variant="pill" className="h-7 w-20 ml-auto" />
          </td>
        </tr>
      ))}
    </tbody>
  );
}

export function PlanCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between space-y-6"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton variant="text" className="h-5 w-28" />
          <Skeleton variant="pill" className="h-5 w-16" />
        </div>
        <div className="space-y-1.5">
          <Skeleton variant="text" className="h-8 w-28 rounded-lg" />
          <Skeleton variant="text" className="h-3 w-24" />
        </div>
        <div className="space-y-2.5 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton variant="circle" className="w-4 h-4 shrink-0" />
              <Skeleton variant="text" className="h-3 w-full" />
            </div>
          ))}
        </div>
      </div>
      <Skeleton variant="pill" className="h-10 w-full" />
    </div>
  );
}

export function ProfileCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Skeleton variant="pill" className="h-6 w-24" />
          <Skeleton variant="pill" className="h-6 w-36" />
        </div>
        <div className="flex items-center gap-4">
          <Skeleton variant="rect" className="w-14 h-14 rounded-2xl shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton variant="text" className="h-4 w-36" />
            <Skeleton variant="text" className="h-3 w-28" />
            <Skeleton variant="text" className="h-3 w-32" />
          </div>
        </div>
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex justify-between">
            <Skeleton variant="text" className="h-3 w-28" />
            <Skeleton variant="text" className="h-3 w-20" />
          </div>
          <Skeleton variant="pill" className="h-2 w-full" />
          <Skeleton variant="text" className="h-3 w-40" />
        </div>
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <Skeleton variant="text" className="h-3.5 w-28" />
        <Skeleton variant="text" className="h-3.5 w-28" />
      </div>
    </div>
  );
}

export function SidebarCompanySkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/10 border border-white/15"
    >
      <Skeleton variant="circle" onDark className="w-8 h-8 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton variant="text" onDark className="h-3 w-28" />
        <Skeleton variant="text" onDark className="h-2.5 w-20" />
      </div>
    </div>
  );
}

export function ModalBodySkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-hidden="true" role="status" aria-busy="true" className="space-y-4 py-2">
      <span className="sr-only">Loading</span>
      <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
        <Skeleton variant="rect" className="w-14 h-14 rounded-2xl shrink-0" />
        <div className="space-y-2 flex-1">
          <Skeleton variant="text" className="h-5 w-48" />
          <Skeleton variant="text" className="h-3.5 w-64" />
        </div>
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-2"
          >
            <div className="flex items-center justify-between">
              <Skeleton variant="text" className="h-4 w-40" />
              <Skeleton variant="pill" className="h-5 w-20" />
            </div>
            <SkeletonText lines={2} lineClassName="h-3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DropdownRowsSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-hidden="true" role="status" aria-busy="true" className="divide-y divide-slate-50">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="px-4 py-3 flex items-start gap-2.5">
          <Skeleton variant="circle" className="w-2 h-2 mt-1.5 shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton variant="text" className="h-3.5 w-full" />
            <Skeleton variant="text" className="h-2.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
