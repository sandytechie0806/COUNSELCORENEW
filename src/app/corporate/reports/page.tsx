"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  IndianRupee,
  Clock,
  Users,
  AlertCircle,
  Download,
  MapPin,
  Scale,
  ShieldCheck,
  FileText,
} from "@/components/ui/Icons";
import { useToast } from "@/components/common/Toast";
import { loadCorporateJobs, loadCorporateProjects } from "@/lib/corporateData";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { SECTION_LOAD_MS } from "@/lib/loading";
import {
  CorporateReportsSkeleton,
  CorporateReportsBodySkeleton,
} from "@/components/ui/skeleton";

type Timeframe = "30d" | "quarterly" | "yearly";

function getDynamicHiringTrends(): Record<
  Timeframe,
  { month: string; screened: number; interviews: number }[]
> {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const now = new Date();
  const currentMonthName = months[now.getMonth()];

  // 1. 30 Days: 6 bars representing 5-day intervals
  const bars30d = [
    { month: `01-05 ${currentMonthName}`, screened: 48, interviews: 18 },
    { month: `06-10 ${currentMonthName}`, screened: 62, interviews: 24 },
    { month: `11-15 ${currentMonthName}`, screened: 55, interviews: 21 },
    { month: `16-20 ${currentMonthName}`, screened: 74, interviews: 32 },
    { month: `21-25 ${currentMonthName}`, screened: 58, interviews: 26 },
    { month: `26-30 ${currentMonthName}`, screened: 68, interviews: 34 },
  ];

  // 2. Quarterly: 3 monthly bars ending in current month
  const barsQuarterly = [];
  for (let i = 2; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    barsQuarterly.push({
      month: months[d.getMonth()],
      screened: 180 + (2 - i) * 35,
      interviews: 75 + (2 - i) * 20,
    });
  }

  // 3. Yearly: 12 monthly bars ending in current month
  const barsYearly = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    barsYearly.push({
      month: months[d.getMonth()],
      screened: 52 + ((11 - i) % 5) * 9,
      interviews: 20 + ((11 - i) % 4) * 5,
    });
  }

  return {
    "30d": bars30d,
    quarterly: barsQuarterly,
    yearly: barsYearly,
  };
}

export default function CorporateReportsPage() {
  const { showToast } = useToast();
  const [timeframe, setTimeframe] = useState<Timeframe>("30d");
  const [liveStoreCounts, setLiveStoreCounts] = useState({ openReqs: 4, activePlacements: 3 });
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    const jobs = loadCorporateJobs();
    const projects = loadCorporateProjects();
    const openReqs =
      jobs.filter((j) => j.status === "Active").length +
      projects.filter((p) => p.status === "Active" || p.status === "Reviewing").length;

    const acceptedProposals = projects.reduce(
      (sum, p) => sum + p.proposals.filter((pr) => pr.status === "Accepted").length,
      0
    );

    setLiveStoreCounts({
      openReqs: Math.max(1, openReqs),
      activePlacements: Math.max(1, acceptedProposals),
    });
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-reports", { ready: storeReady });
  const isRangeLoading = useLoadingOnChange([timeframe], SECTION_LOAD_MS, 0);

  const hiringTrendsData = useMemo(() => getDynamicHiringTrends(), []);
  const chartData = hiringTrendsData[timeframe];
  const maxVal = Math.max(...chartData.map((d) => d.screened), 1);

  const kpis = [
    {
      title: "Total Legal Spend",
      value: timeframe === "30d" ? "₹48,29,000" : timeframe === "quarterly" ? "₹1.42 Cr" : "₹5.18 Cr",
      badge: "↘ 12.5%",
      badgeColor: "text-emerald-600",
      sub: "Optimized vs prior period",
      icon: IndianRupee,
    },
    {
      title: "Avg. Time to Hire",
      value: timeframe === "30d" ? "18.4 Days" : timeframe === "quarterly" ? "17.1 Days" : "16.8 Days",
      badge: "↘ 4 days",
      badgeColor: "text-emerald-600",
      sub: "Down from 22.1 days",
      icon: Clock,
    },
    {
      title: "Active Placements",
      value:
        timeframe === "30d"
          ? `${liveStoreCounts.activePlacements} Experts`
          : timeframe === "quarterly"
          ? `${liveStoreCounts.activePlacements * 3} Experts`
          : `${liveStoreCounts.activePlacements * 8} Experts`,
      badge:
        timeframe === "30d"
          ? "Last 30 Days"
          : timeframe === "quarterly"
          ? "Quarterly"
          : "Yearly",
      badgeColor: "text-[#0055F6]",
      sub:
        timeframe === "30d"
          ? "Live accepted proposals"
          : timeframe === "quarterly"
          ? "Across 14 business units"
          : "Across 18 business units",
      icon: Users,
    },
    {
      title: "Open Requirements",
      value:
        timeframe === "30d"
          ? `${liveStoreCounts.openReqs} Positions`
          : timeframe === "quarterly"
          ? `${liveStoreCounts.openReqs + 8} Positions`
          : `${liveStoreCounts.openReqs + 18} Positions`,
      badge:
        timeframe === "30d"
          ? "Active postings"
          : timeframe === "quarterly"
          ? "Quarterly Pipeline"
          : "Annual Forecast",
      badgeColor: "text-rose-600",
      sub:
        timeframe === "30d"
          ? "Live active jobs & projects"
          : timeframe === "quarterly"
          ? "46% in Corporate Law"
          : "39% in Corporate Law",
      icon: AlertCircle,
    },
  ];

  const hubs =
    timeframe === "30d"
      ? [
          { city: "Mumbai, MH", active: 48, pct: 86 },
          { city: "Bengaluru, KA", active: 36, pct: 68 },
          { city: "Delhi NCR", active: 28, pct: 52 },
          { city: "Chennai", active: 14, pct: 30 },
        ]
      : timeframe === "quarterly"
      ? [
          { city: "Mumbai, MH", active: 134, pct: 88 },
          { city: "Bengaluru, KA", active: 98, pct: 72 },
          { city: "Delhi NCR", active: 82, pct: 58 },
          { city: "Chennai", active: 45, pct: 38 },
        ]
      : [
          { city: "Mumbai, MH", active: 490, pct: 92 },
          { city: "Bengaluru, KA", active: 365, pct: 78 },
          { city: "Delhi NCR", active: 295, pct: 64 },
          { city: "Chennai", active: 160, pct: 44 },
        ];

  const slaMetrics =
    timeframe === "30d"
      ? [
          { area: "M&A & Corporate Law", avgSla: "2.4 Days", benchmark: "3.5 Days", compliant: "96%" },
          { area: "Indirect Tax & GST", avgSla: "3.1 Days", benchmark: "4.0 Days", compliant: "94%" },
          { area: "FEMA & RBI Regulatory", avgSla: "1.8 Days", benchmark: "3.0 Days", compliant: "98%" },
          { area: "Intellectual Property", avgSla: "4.2 Days", benchmark: "5.5 Days", compliant: "91%" },
        ]
      : timeframe === "quarterly"
      ? [
          { area: "M&A & Corporate Law", avgSla: "2.2 Days", benchmark: "3.5 Days", compliant: "97%" },
          { area: "Indirect Tax & GST", avgSla: "2.9 Days", benchmark: "4.0 Days", compliant: "95%" },
          { area: "FEMA & RBI Regulatory", avgSla: "1.6 Days", benchmark: "3.0 Days", compliant: "99%" },
          { area: "Intellectual Property", avgSla: "3.8 Days", benchmark: "5.5 Days", compliant: "93%" },
        ]
      : [
          { area: "M&A & Corporate Law", avgSla: "2.0 Days", benchmark: "3.5 Days", compliant: "98%" },
          { area: "Indirect Tax & GST", avgSla: "2.7 Days", benchmark: "4.0 Days", compliant: "96%" },
          { area: "FEMA & RBI Regulatory", avgSla: "1.5 Days", benchmark: "3.0 Days", compliant: "99%" },
          { area: "Intellectual Property", avgSla: "3.5 Days", benchmark: "5.5 Days", compliant: "95%" },
        ];

  if (isPageLoading) {
    return <CorporateReportsSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Insights
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1 font-medium">
            Visualizing hiring velocity, spend optimization, and legal talent distribution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-slate-200/80 shadow-2xs">
            {(
              [
                { id: "30d", label: "Last 30 Days" },
                { id: "quarterly", label: "Quarterly" },
                { id: "yearly", label: "Yearly" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTimeframe(t.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  timeframe === t.id
                    ? "bg-[#0055F6] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#0055F6] hover:text-[#0055F6] text-slate-700 text-xs font-bold flex items-center gap-2 shadow-2xs transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {isRangeLoading ? (
        <div role="status" aria-busy="true">
          <span className="sr-only">Loading</span>
          <CorporateReportsBodySkeleton />
        </div>
      ) : (
        <>
          {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-50/80 text-[#0055F6] flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className={`text-xs font-bold ${kpi.badgeColor}`}>{kpi.badge}</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {kpi.title}
                </p>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  {kpi.value}
                </p>
                <p className="text-[11px] font-medium text-slate-400 mt-1">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Dynamic Hiring Trends Bar Chart + Skill Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Bar Chart with Dynamic X-Axis */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col justify-between space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Hiring Trends &amp; Pipeline Velocity
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Candidates screened vs. actual expert interviews ({chartData.length} intervals)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-100 border border-blue-200" />
                Screened
              </span>
              <span className="flex items-center gap-1.5 text-slate-800">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0055F6]" />
                Interviews
              </span>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-4 border-b border-slate-100 pb-2">
            {chartData.map((bar) => {
              const screenedPct = Math.round((bar.screened / maxVal) * 100);
              const interviewPct = Math.round((bar.interviews / bar.screened) * 100);
              return (
                <div
                  key={bar.month}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group min-w-0"
                >
                  <div className="relative w-full max-w-[54px] h-full flex items-end justify-center">
                    <div
                      className="w-full rounded-t-2xl bg-blue-100/80 relative overflow-hidden flex items-end transition-all duration-300 group-hover:bg-blue-100"
                      style={{ height: `${screenedPct}%` }}
                      title={`${bar.month}: ${bar.screened} Screened, ${bar.interviews} Interviews`}
                    >
                      <div
                        className="w-full rounded-t-xl bg-gradient-to-t from-[#003EA8] to-[#0055F6] transition-all duration-300"
                        style={{ height: `${interviewPct}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-500 truncate text-center w-full">
                    {bar.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Skill Distribution Donut */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Skill Distribution</h2>
            <p className="text-xs text-slate-500 font-medium">Allocation by legal expertise</p>
          </div>

          <div className="flex items-center justify-center py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#0055F6"
                  strokeWidth="12"
                  strokeDasharray="100 240"
                  strokeLinecap="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="12"
                  strokeDasharray="67 240"
                  strokeDashoffset="-105"
                  strokeLinecap="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="12"
                  strokeDasharray="43 240"
                  strokeDashoffset="-176"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-lg font-black text-slate-900">100%</span>
                <span className="block text-[10px] text-slate-400 font-bold uppercase">
                  Verified
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs font-semibold">
            {[
              { label: "Corporate Law", pct: timeframe === "30d" ? "42%" : timeframe === "quarterly" ? "46%" : "39%", dot: "bg-[#0055F6]" },
              { label: "Intellectual Property", pct: timeframe === "30d" ? "28%" : timeframe === "quarterly" ? "24%" : "31%", dot: "bg-blue-500" },
              { label: "Litigation & Arbitration", pct: timeframe === "30d" ? "18%" : timeframe === "quarterly" ? "16%" : "19%", dot: "bg-blue-300" },
              { label: "Tax & Regulatory", pct: timeframe === "30d" ? "12%" : timeframe === "quarterly" ? "14%" : "11%", dot: "bg-slate-300" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                  {item.label}
                </span>
                <span className="font-bold text-slate-900">{item.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Talent Hubs */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Talent Hubs</h2>
            <p className="text-xs text-slate-500 font-medium">
              Distribution of active accredited professionals across major legal hubs
            </p>
          </div>
          <div className="space-y-3.5">
            {hubs.map((hub) => (
              <div key={hub.city} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0055F6]" />
                    {hub.city}
                  </span>
                  <span className="text-[#0055F6]">{hub.active} Active</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0055F6] to-blue-400"
                    style={{ width: `${hub.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#003EA8] via-[#004CDA] to-[#0055F6] p-6 text-white shadow-lg shadow-blue-600/20 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-100">
              Talent Hub Distribution
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20">
              <p className="text-[11px] text-blue-100 font-semibold">West &amp; Central Hub</p>
              <p className="text-lg font-black mt-0.5 text-white">Mumbai ({hubs[0].active})</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20">
              <p className="text-[11px] text-blue-100 font-semibold">Tech &amp; IP Hub</p>
              <p className="text-lg font-black mt-0.5 text-white">Bengaluru ({hubs[1].active})</p>
            </div>
          </div>
          <p className="text-xs text-blue-100 leading-relaxed">
            84% of shortlisted advocates &amp; CAs are available for hybrid or same-day remote consultation.
          </p>
        </div>
      </div>

      {/* Practice Area SLA & Turnaround */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Practice Area SLA &amp; Turnaround
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Average engagement turnaround against enterprise benchmarks
            </p>
          </div>
          <span className="text-xs font-bold text-[#0055F6]">Live Metrics</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-4">Practice Area</th>
                <th className="py-2.5 px-4">Avg Turnaround</th>
                <th className="py-2.5 px-4">Benchmark SLA</th>
                <th className="py-2.5 pl-4 text-right">SLA Compliance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm font-semibold">
              {slaMetrics.map((sla) => (
                <tr key={sla.area} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 pr-4 text-slate-900">{sla.area}</td>
                  <td className="py-3 px-4 text-[#0055F6] font-bold">{sla.avgSla}</td>
                  <td className="py-3 px-4 text-slate-500">{sla.benchmark}</td>
                  <td className="py-3 pl-4 text-right">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs">
                      {sla.compliant}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
