"use client";

import React from "react";
import { Skeleton, SkeletonRegion, SkeletonText } from "./Skeleton";
import {
  PageHeaderSkeleton,
  KpiCardSkeleton,
  StatTileSkeleton,
  ListRowSkeleton,
  TableSkeleton,
  ChartBarsSkeleton,
  DonutSkeleton,
  FormSkeleton,
  JobCardSkeleton,
  ProfessionalCardSkeleton,
  ProjectCardSkeleton,
  ApplicationCardSkeleton,
  TransactionRowSkeleton,
  PlanCardSkeleton,
  ProfileCardSkeleton,
} from "./primitives";

/* ============================================================================
 * CORPORATE PORTAL PAGE SKELETONS
 * ========================================================================== */

export function CorporateDashboardSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      {/* Header + Post Button */}
      <PageHeaderSkeleton hasAction className="pb-2 border-b border-slate-200/70" />

      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <KpiCardSkeleton showBadge={false} />
        <KpiCardSkeleton showBadge={false} />
        <KpiCardSkeleton showBadge={false} />
      </div>

      {/* Semantic Search Banner */}
      <div
        aria-hidden="true"
        className="rounded-3xl bg-[#0F5DF5] p-6 sm:p-8 shadow-xl shadow-blue-600/20 space-y-4"
      >
        <Skeleton variant="text" onDark className="h-7 w-44 rounded-lg" />
        <Skeleton variant="text" onDark className="h-4 w-96 max-w-full" />
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <Skeleton variant="rect" onDark className="h-12 flex-1 rounded-2xl" />
          <Skeleton variant="rect" onDark className="h-12 w-full sm:w-44 rounded-2xl" />
        </div>
      </div>

      {/* Middle 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-5 w-52" />
              <Skeleton variant="text" className="h-3.5 w-64" />
            </div>
            <Skeleton variant="text" className="h-4 w-16" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProfessionalCardSkeleton compact />
            <ProfessionalCardSkeleton compact />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
          <div className="space-y-1.5">
            <Skeleton variant="text" className="h-5 w-32" />
            <Skeleton variant="text" className="h-3.5 w-48" />
          </div>
          <ListRowSkeleton rows={4} />
        </div>
      </div>

      {/* Bottom Table */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton variant="text" className="h-5 w-48" />
            <Skeleton variant="text" className="h-3.5 w-64" />
          </div>
          <Skeleton variant="pill" className="h-9 w-52" />
        </div>
        <TableSkeleton rows={4} cols={5} />
      </div>
    </SkeletonRegion>
  );
}

export function CorporateSearchSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      {/* Top Search Bar + Filter Button */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-xs">
        <div className="flex items-center gap-3">
          <Skeleton variant="rect" className="h-12 flex-1 rounded-2xl" />
          <Skeleton variant="rect" className="h-12 w-24 sm:w-28 rounded-2xl shrink-0" />
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1.5">
          <Skeleton variant="text" className="h-7 w-40 rounded-lg" />
          <Skeleton variant="text" className="h-3.5 w-72 max-w-full" />
        </div>
        <Skeleton variant="rect" className="h-9 w-40 rounded-xl" />
      </div>

      {/* 4 Professional Cards */}
      <div className="space-y-4">
        <ProfessionalCardSkeleton />
        <ProfessionalCardSkeleton />
        <ProfessionalCardSkeleton />
        <ProfessionalCardSkeleton />
      </div>
    </SkeletonRegion>
  );
}

export function CorporateJobsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <PageHeaderSkeleton hasAction />

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCardSkeleton />
        <KpiCardSkeleton />
        <KpiCardSkeleton />
        <KpiCardSkeleton />
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Skeleton variant="pill" className="h-10 w-64" />
        <Skeleton variant="pill" className="h-10 w-full sm:w-72" />
      </div>

      {/* 4 Job Cards in 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <JobCardSkeleton />
        <JobCardSkeleton />
        <JobCardSkeleton />
        <JobCardSkeleton />
      </div>
    </SkeletonRegion>
  );
}

export function CorporateShortlistedSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div className="space-y-2">
          <Skeleton variant="text" className="h-8 w-64 rounded-xl" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton variant="pill" className="h-10 w-32" />
          <Skeleton variant="pill" className="h-10 w-32" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <Skeleton variant="rect" className="h-9 flex-1 min-w-[200px] rounded-xl" />
          <Skeleton variant="rect" className="h-9 w-36 rounded-xl" />
          <Skeleton variant="rect" className="h-9 w-32 rounded-xl" />
        </div>
        <Skeleton variant="rect" className="h-9 w-20 rounded-xl" />
      </div>

      {/* 6 Candidate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <ProfessionalCardSkeleton compact />
        <ProfessionalCardSkeleton compact />
        <ProfessionalCardSkeleton compact />
        <ProfessionalCardSkeleton compact />
        <ProfessionalCardSkeleton compact />
        <ProfessionalCardSkeleton compact />
      </div>
    </SkeletonRegion>
  );
}

export function CorporateProjectsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div className="space-y-2">
          <Skeleton variant="text" className="h-8 w-52 rounded-xl" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Skeleton variant="pill" className="h-9 w-64" />
          <Skeleton variant="pill" className="h-10 w-44" />
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCardSkeleton showBadge={false} />
        <KpiCardSkeleton showBadge={false} />
        <KpiCardSkeleton showBadge={false} />
        <KpiCardSkeleton showBadge={false} />
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton variant="text" className="h-5 w-36" />
            <Skeleton variant="text" className="h-3.5 w-28" />
          </div>
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </div>

        <div className="space-y-5">
          <div className="bg-blue-50/70 rounded-3xl p-5 border border-blue-100 space-y-3">
            <Skeleton variant="text" className="h-5 w-32" />
            <div className="grid grid-cols-2 gap-2.5">
              <Skeleton variant="rect" className="h-16 rounded-2xl" />
              <Skeleton variant="rect" className="h-16 rounded-2xl" />
              <Skeleton variant="rect" className="h-16 rounded-2xl" />
              <Skeleton variant="rect" className="h-16 rounded-2xl" />
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3">
            <Skeleton variant="text" className="h-5 w-28" />
            <ListRowSkeleton rows={3} />
          </div>
          <div className="rounded-3xl bg-gradient-to-r from-[#003EA8] via-[#004CDA] to-[#0055F6] p-6 space-y-3">
            <Skeleton variant="text" onDark className="h-5 w-36" />
            <SkeletonText lines={2} onDark lineClassName="h-3" />
            <Skeleton variant="rect" onDark className="h-10 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function CorporateSubscriptionsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <PageHeaderSkeleton hasAction />

      {/* Top Row: Active Plan + Credits Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <Skeleton variant="rect" className="w-12 h-12 rounded-2xl shrink-0" />
              <div className="space-y-2">
                <Skeleton variant="text" className="h-6 w-44" />
                <Skeleton variant="text" className="h-3.5 w-64" />
              </div>
            </div>
            <Skeleton variant="text" className="h-8 w-28" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Skeleton variant="rect" className="h-16 rounded-2xl" />
            <Skeleton variant="rect" className="h-16 rounded-2xl" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Skeleton variant="pill" className="h-7 w-36" />
            <Skeleton variant="pill" className="h-7 w-36" />
            <Skeleton variant="pill" className="h-7 w-32" />
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] p-6 sm:p-7 space-y-5">
          <Skeleton variant="text" onDark className="h-5 w-44" />
          <div className="space-y-3">
            <Skeleton variant="text" onDark className="h-6 w-full" />
            <Skeleton variant="text" onDark className="h-6 w-full" />
            <Skeleton variant="text" onDark className="h-6 w-full" />
          </div>
          <Skeleton variant="pill" onDark className="h-10 w-full" />
        </div>
      </div>

      {/* 4 Plan Cards */}
      <div className="space-y-5 pt-2">
        <div className="flex flex-col items-center space-y-3">
          <Skeleton variant="text" className="h-7 w-64" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
          <Skeleton variant="pill" className="h-10 w-72" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <PlanCardSkeleton />
          <PlanCardSkeleton />
          <PlanCardSkeleton />
          <PlanCardSkeleton />
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <Skeleton variant="text" className="h-6 w-40" />
        <TableSkeleton rows={3} cols={6} />
      </div>
    </SkeletonRegion>
  );
}

export function CorporateReportsBodySkeleton() {
  return (
    <div aria-hidden="true" className="space-y-6 sm:space-y-8">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <KpiCardSkeleton />
        <KpiCardSkeleton />
        <KpiCardSkeleton />
        <KpiCardSkeleton />
      </div>

      {/* Bar Chart + Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-6">
          <div className="flex justify-between items-center">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-5 w-56" />
              <Skeleton variant="text" className="h-3.5 w-64" />
            </div>
            <Skeleton variant="pill" className="h-5 w-36" />
          </div>
          <ChartBarsSkeleton bars={6} />
        </div>

        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-5">
          <div className="space-y-1.5">
            <Skeleton variant="text" className="h-5 w-36" />
            <Skeleton variant="text" className="h-3.5 w-44" />
          </div>
          <DonutSkeleton />
        </div>
      </div>

      {/* Talent Hubs */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <Skeleton variant="text" className="h-5 w-32" />
          <div className="space-y-3.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton variant="text" className="h-3.5 w-24" />
                  <Skeleton variant="text" className="h-3.5 w-16" />
                </div>
                <Skeleton variant="pill" className="h-2 w-full" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-r from-[#003EA8] via-[#004CDA] to-[#0055F6] p-6 space-y-4">
          <Skeleton variant="text" onDark className="h-4 w-40" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton variant="rect" onDark className="h-16 rounded-2xl" />
            <Skeleton variant="rect" onDark className="h-16 rounded-2xl" />
          </div>
          <Skeleton variant="text" onDark className="h-3.5 w-full" />
        </div>
      </div>

      {/* SLA Table */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <Skeleton variant="text" className="h-5 w-56" />
        <TableSkeleton rows={4} cols={4} />
      </div>
    </div>
  );
}

export function CorporateReportsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div className="space-y-2">
          <Skeleton variant="text" className="h-8 w-56 rounded-xl" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Skeleton variant="pill" className="h-9 w-64" />
          <Skeleton variant="pill" className="h-9 w-28" />
        </div>
      </div>
      <CorporateReportsBodySkeleton />
    </SkeletonRegion>
  );
}

export function CorporateProfileSkeleton({
  isOnboarding = false,
}: {
  isOnboarding?: boolean;
}) {
  const inner = (
    <SkeletonRegion className="space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <Skeleton variant="circle" className="w-16 h-16 shrink-0" />
          <div className="space-y-2">
            <Skeleton variant="text" className="h-7 w-52" />
            <Skeleton variant="text" className="h-3.5 w-72 max-w-full" />
          </div>
        </div>
        <Skeleton variant="pill" className="h-11 w-36 shrink-0" />
      </div>

      {/* 4 Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <Skeleton variant="rect" className="h-12 rounded-2xl" />
        <Skeleton variant="rect" className="h-12 rounded-2xl" />
        <Skeleton variant="rect" className="h-12 rounded-2xl" />
        <Skeleton variant="rect" className="h-12 rounded-2xl" />
      </div>

      {/* Form */}
      <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-100 shadow-xs space-y-6">
        <Skeleton variant="text" className="h-6 w-52" />
        <FormSkeleton fields={6} columns={2} />
      </div>
    </SkeletonRegion>
  );

  if (!isOnboarding) return inner;

  return (
    <div className="min-h-dvh bg-[#F8FAFD] flex flex-col">
      <div className="w-full px-4 sm:px-8 lg:px-12 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
        <Skeleton variant="text" className="h-4 w-28" />
      </div>
      <div className="w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-8 flex-1">
        {inner}
      </div>
    </div>
  );
}

export function CorporateTermsSkeleton() {
  return (
    <SkeletonRegion className="min-h-screen bg-[#F8FAFD] flex flex-col">
      <div className="w-full px-4 sm:px-8 lg:px-12 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
        <Skeleton variant="text" className="h-4 w-48" />
      </div>
      <div className="w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-8 space-y-6 flex-1">
        <PageHeaderSkeleton hasAction className="pb-6 border-b border-slate-200/80" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2 pb-4 border-b border-slate-100 last:border-b-0">
                <Skeleton variant="text" className="h-5 w-60" />
                <SkeletonText lines={3} lineClassName="h-3" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 space-y-4">
            <Skeleton variant="text" className="h-5 w-44" />
            <Skeleton variant="rect" className="h-24 rounded-2xl" />
            <Skeleton variant="rect" className="h-24 rounded-2xl" />
            <Skeleton variant="pill" className="h-12 w-full" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

/* ============================================================================
 * PROFESSIONAL PORTAL PAGE SKELETONS
 * ========================================================================== */

export function ProfessionalDashboardSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div className="space-y-2">
          <Skeleton variant="text" className="h-8 w-64 rounded-xl" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton variant="pill" className="h-9 w-48" />
      </div>

      {/* Main Stats & Verified Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <KpiCardSkeleton roundedClass="rounded-2xl" />
          <KpiCardSkeleton roundedClass="rounded-2xl" />
          <KpiCardSkeleton roundedClass="rounded-2xl" />
          <KpiCardSkeleton roundedClass="rounded-2xl" />
        </div>
        <div className="lg:col-span-5">
          <ProfileCardSkeleton />
        </div>
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-5 w-56" />
              <Skeleton variant="text" className="h-3.5 w-64" />
            </div>
            <Skeleton variant="text" className="h-4 w-16" />
          </div>
          <ListRowSkeleton rows={3} />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <Skeleton variant="text" className="h-4 w-40" />
            <ListRowSkeleton rows={3} />
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <Skeleton variant="text" className="h-4 w-36" />
            <ListRowSkeleton rows={3} />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalJobsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <PageHeaderSkeleton />

      {/* Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3 sm:p-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <Skeleton variant="rect" className="md:col-span-5 h-10 rounded-xl" />
          <Skeleton variant="rect" className="md:col-span-4 h-10 rounded-xl" />
          <div className="md:col-span-3 flex gap-2">
            <Skeleton variant="pill" className="h-10 w-24" />
            <Skeleton variant="pill" className="h-10 flex-1" />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 px-4 flex justify-between items-center">
        <Skeleton variant="text" className="h-4 w-52" />
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
      </div>

      {/* Job Cards */}
      <div className="space-y-3.5">
        <JobCardSkeleton variant="professional" />
        <JobCardSkeleton variant="professional" />
        <JobCardSkeleton variant="professional" />
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalJobDetailSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton variant="text" className="h-4 w-36" />
        <Skeleton variant="pill" className="h-9 w-28" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <Skeleton variant="rect" className="w-14 h-14 rounded-2xl shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton variant="text" className="h-6 w-3/4" />
              <Skeleton variant="text" className="h-4 w-56" />
            </div>
          </div>
          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <Skeleton variant="pill" className="h-7 w-28" />
            <Skeleton variant="pill" className="h-7 w-20" />
            <Skeleton variant="pill" className="h-7 w-24" />
          </div>
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <Skeleton variant="text" className="h-5 w-40" />
            <SkeletonText lines={4} lineClassName="h-3.5" />
          </div>
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <Skeleton variant="text" className="h-5 w-48" />
            <SkeletonText lines={4} lineClassName="h-3.5" />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
            <div className="space-y-2">
              <Skeleton variant="text" className="h-3 w-36" />
              <Skeleton variant="text" className="h-8 w-44" />
              <Skeleton variant="text" className="h-3 w-52" />
            </div>
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <Skeleton variant="text" className="h-4 w-full" />
              <Skeleton variant="text" className="h-4 w-full" />
              <Skeleton variant="text" className="h-4 w-full" />
              <Skeleton variant="text" className="h-4 w-full" />
            </div>
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <Skeleton variant="pill" className="h-11 w-full" />
              <Skeleton variant="pill" className="h-10 w-full" />
            </div>
          </div>
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalProjectsBodySkeleton({
  tab = "browse",
}: {
  tab?: "browse" | "my-projects";
}) {
  if (tab === "my-projects") {
    return (
      <div aria-hidden="true" className="space-y-4">
        <ProjectCardSkeleton variant="active" />
        <ProjectCardSkeleton variant="active" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <Skeleton variant="rect" className="h-10 flex-1 rounded-xl" />
          <Skeleton variant="rect" className="h-10 w-44 rounded-xl" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <ProjectCardSkeleton variant="professional" />
        <ProjectCardSkeleton variant="professional" />
        <ProjectCardSkeleton variant="professional" />
        <ProjectCardSkeleton variant="professional" />
      </div>
    </div>
  );
}

export function ProfessionalProjectsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <PageHeaderSkeleton />
      <div className="flex border-b border-slate-200 gap-4 pb-2">
        <Skeleton variant="pill" className="h-8 w-48" />
        <Skeleton variant="pill" className="h-8 w-44" />
      </div>
      <ProfessionalProjectsBodySkeleton tab="browse" />
    </SkeletonRegion>
  );
}

export function ProfessionalApplicationsSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <PageHeaderSkeleton />
      <div className="flex border-b border-slate-200 gap-4 pb-2">
        <Skeleton variant="pill" className="h-8 w-40" />
        <Skeleton variant="pill" className="h-8 w-40" />
      </div>
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col sm:flex-row justify-between gap-3">
        <Skeleton variant="pill" className="h-10 flex-1 max-w-md" />
        <div className="flex gap-2.5">
          <Skeleton variant="pill" className="h-9 w-32" />
          <Skeleton variant="pill" className="h-9 w-36" />
        </div>
      </div>
      <div className="space-y-3.5">
        <ApplicationCardSkeleton />
        <ApplicationCardSkeleton />
        <ApplicationCardSkeleton />
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalBillingSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <PageHeaderSkeleton />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatTileSkeleton />
        <StatTileSkeleton />
        <StatTileSkeleton />
        <StatTileSkeleton />
      </div>

      {/* Connected Bank Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Skeleton variant="rect" className="w-12 h-12 rounded-2xl shrink-0" />
          <div className="space-y-2">
            <Skeleton variant="text" className="h-5 w-52" />
            <Skeleton variant="text" className="h-3.5 w-72 max-w-full" />
          </div>
        </div>
        <Skeleton variant="pill" className="h-9 w-36 shrink-0" />
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton variant="text" className="h-5 w-56" />
            <Skeleton variant="text" className="h-3.5 w-64" />
          </div>
          <div className="flex gap-2.5">
            <Skeleton variant="pill" className="h-8 w-44" />
            <Skeleton variant="pill" className="h-8 w-28" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-100">
              <tr>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-16" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-28" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-20 ml-auto" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-20 ml-auto" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-20 ml-auto" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-16 mx-auto" /></th>
                <th className="py-3 px-4"><Skeleton variant="text" className="h-3 w-14 ml-auto" /></th>
              </tr>
            </thead>
            <TransactionRowSkeleton rows={4} />
          </table>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalSupportSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
          <Skeleton variant="text" className="h-6 w-48" />
          <Skeleton variant="text" className="h-4 w-64" />
          <FormSkeleton fields={3} columns={1} />
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
          <Skeleton variant="pill" className="h-11 w-full" />
        </div>
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 rounded-2xl p-7 space-y-4">
            <Skeleton variant="text" onDark className="h-5 w-44" />
            <Skeleton variant="text" onDark className="h-3.5 w-60" />
            <Skeleton variant="text" onDark className="h-4 w-48" />
            <Skeleton variant="text" onDark className="h-4 w-40" />
          </div>
          <div className="bg-white rounded-2xl p-7 border border-slate-200/90 space-y-4">
            <Skeleton variant="text" className="h-5 w-52" />
            <ListRowSkeleton rows={4} />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalVerificationSkeleton() {
  return (
    <SkeletonRegion className="space-y-6 sm:space-y-8">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="space-y-1.5">
              <Skeleton variant="text" className="h-5 w-56" />
              <Skeleton variant="text" className="h-3.5 w-72 max-w-full" />
            </div>
            <Skeleton variant="pill" className="h-7 w-24" />
          </div>
          <ListRowSkeleton rows={4} />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <Skeleton variant="rect" className="w-10 h-10 rounded-xl" />
              <div className="space-y-1.5">
                <Skeleton variant="text" className="h-4 w-36" />
                <Skeleton variant="text" className="h-3 w-28" />
              </div>
            </div>
            <Skeleton variant="pill" className="h-2 w-full" />
            <SkeletonText lines={2} lineClassName="h-3" />
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
            <Skeleton variant="text" className="h-5 w-40" />
            <SkeletonText lines={4} lineClassName="h-3" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ProfessionalProfileSkeleton() {
  return (
    <SkeletonRegion className="space-y-6">
      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <Skeleton variant="circle" className="w-20 h-20 shrink-0" />
          <div className="space-y-2">
            <Skeleton variant="text" className="h-7 w-56" />
            <Skeleton variant="text" className="h-4 w-44" />
          </div>
        </div>
        <div className="flex gap-3">
          <Skeleton variant="pill" className="h-10 w-24" />
          <Skeleton variant="pill" className="h-10 w-36" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
        <Skeleton variant="text" className="h-4 w-48" />
        <div className="flex items-center gap-4">
          <Skeleton variant="rect" className="w-14 h-14 rounded-2xl shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton variant="text" className="h-5 w-48" />
            <Skeleton variant="text" className="h-3.5 w-64" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
        <Skeleton variant="text" className="h-5 w-40" />
        <FormSkeleton fields={8} columns={2} />
      </div>
    </SkeletonRegion>
  );
}

/* ============================================================================
 * ONBOARDING & AUTH PAGE SKELETONS
 * ========================================================================== */

export function OnboardingProfileSkeleton() {
  return (
    <SkeletonRegion className="min-h-screen bg-white flex flex-col">
      <div className="w-full px-4 sm:px-12 lg:px-16 py-4 sm:py-6 flex items-center justify-between border-b border-slate-100">
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
        <Skeleton variant="pill" className="h-7 w-28" />
      </div>
      <div className="w-full px-4 sm:px-12 lg:px-16 py-6 sm:py-8 space-y-6 sm:space-y-8 flex-1">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-slate-100">
          <Skeleton variant="circle" className="w-28 h-28 shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton variant="text" className="h-8 w-64" />
            <Skeleton variant="text" className="h-4 w-80 max-w-full" />
          </div>
        </div>
        <div className="flex gap-3">
          <Skeleton variant="pill" className="h-10 w-36" />
          <Skeleton variant="pill" className="h-10 w-36" />
          <Skeleton variant="pill" className="h-10 w-36" />
        </div>
        <FormSkeleton fields={6} columns={2} />
      </div>
    </SkeletonRegion>
  );
}

export function OnboardingTermsSkeleton() {
  return (
    <SkeletonRegion className="min-h-screen bg-[#F8FAFD] flex flex-col">
      <div className="w-full px-4 sm:px-12 lg:px-16 py-4 sm:py-5 bg-white border-b border-slate-100 flex items-center justify-between">
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
        <Skeleton variant="text" className="h-4 w-48" />
      </div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 py-6 sm:py-8 space-y-6 flex-1">
        <PageHeaderSkeleton hasAction className="pb-6 border-b border-slate-200/80" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 space-y-2.5"
            >
              <Skeleton variant="text" className="h-4 w-56" />
              <SkeletonText lines={3} lineClassName="h-3" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
          <Skeleton variant="rect" className="h-14 rounded-xl" />
          <Skeleton variant="rect" className="h-14 rounded-xl" />
          <Skeleton variant="pill" className="h-11 w-56 ml-auto" />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function SelectRoleSkeleton() {
  return (
    <SkeletonRegion className="min-h-dvh bg-[#F8FAFD] flex flex-col justify-between">
      <div className="w-full px-4 sm:px-12 lg:px-16 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
        <Skeleton variant="rect" className="h-8 w-36 rounded-lg" />
        <Skeleton variant="text" className="h-4 w-28" />
      </div>
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex flex-col justify-center items-center space-y-8">
        <div className="space-y-2 flex flex-col items-center">
          <Skeleton variant="text" className="h-3 w-24" />
          <Skeleton variant="text" className="h-9 w-56" />
          <Skeleton variant="text" className="h-4 w-80 max-w-full" />
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 space-y-4">
            <Skeleton variant="rect" className="h-48 w-full rounded-xl" />
            <Skeleton variant="text" className="h-6 w-32" />
            <SkeletonText lines={2} lineClassName="h-3" />
            <Skeleton variant="pill" className="h-11 w-full mt-4" />
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 space-y-4">
            <Skeleton variant="rect" className="h-48 w-full rounded-xl" />
            <Skeleton variant="text" className="h-6 w-36" />
            <SkeletonText lines={2} lineClassName="h-3" />
            <Skeleton variant="pill" className="h-11 w-full mt-4" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function AuthPageSkeleton() {
  return (
    <SkeletonRegion className="min-h-dvh w-full bg-[#F8FAFD] flex flex-col lg:flex-row">
      {/* Left Desktop Panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0B1F44] p-12 xl:p-16 flex-col justify-between">
        <div className="space-y-10">
          <Skeleton variant="rect" onDark className="h-9 w-40 rounded-lg" />
          <div className="space-y-4">
            <Skeleton variant="text" onDark className="h-9 w-80" />
            <Skeleton variant="text" onDark className="h-4 w-72" />
          </div>
          <div className="space-y-3.5 pt-2">
            <Skeleton variant="text" onDark className="h-5 w-48" />
            <Skeleton variant="text" onDark className="h-5 w-56" />
            <Skeleton variant="text" onDark className="h-5 w-44" />
          </div>
        </div>
        <Skeleton variant="text" onDark className="h-4 w-56" />
      </div>

      {/* Right Form Column */}
      <div className="flex-1 flex flex-col justify-center items-center p-4 sm:p-8">
        <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8 space-y-5">
          <div className="space-y-2 flex flex-col items-center">
            <Skeleton variant="text" className="h-7 w-52" />
            <Skeleton variant="text" className="h-4 w-64" />
          </div>
          <Skeleton variant="pill" className="h-10 w-full" />
          <Skeleton variant="pill" className="h-11 w-full" />
          <FormSkeleton fields={4} columns={1} />
          <Skeleton variant="pill" className="h-11 w-full" />
        </div>
      </div>
    </SkeletonRegion>
  );
}
