"use client";

import React, { useState } from "react";
import {
  IndianRupee,
  Clock,
  Users,
  AlertCircle,
  Download,
  TrendingDown,
  MapPin,
  Activity,
  Scale,
  ShieldCheck,
  FileText,
} from "@/components/ui/Icons";
import { useToast } from "@/components/common/Toast";

type Timeframe = "30d" | "quarterly" | "yearly";

const HIRING_TRENDS: Record<
  Timeframe,
  { month: string; screened: number; interviews: number }[]
> = {
  "30d": [
    { month: "Jan", screened: 48, interviews: 18 },
    { month: "Feb", screened: 62, interviews: 24 },
    { month: "Mar", screened: 55, interviews: 21 },
    { month: "Apr", screened: 74, interviews: 32 },
    { month: "May", screened: 58, interviews: 26 },
    { month: "Jun", screened: 68, interviews: 34 },
  ],
  quarterly: [
    { month: "Q1", screened: 165, interviews: 63 },
    { month: "Q2", screened: 200, interviews: 92 },
    { month: "Q3", screened: 224, interviews: 108 },
    { month: "Q4", screened: 248, interviews: 121 },
  ],
  yearly: [
    { month: "2023", screened: 420, interviews: 160 },
    { month: "2024", screened: 590, interviews: 240 },
    { month: "2025", screened: 710, interviews: 315 },
    { month: "2026", screened: 837, interviews: 384 },
  ],
};

export default function CorporateReportsPage() {
  const { showToast } = useToast();
  const [timeframe, setTimeframe] = useState<Timeframe>("30d");

  const chartData = HIRING_TRENDS[timeframe];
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
          ? "156 Experts"
          : timeframe === "quarterly"
          ? "218 Experts"
          : "342 Experts",
      badge:
        timeframe === "30d"
          ? "Last 30 Days"
          : timeframe === "quarterly"
          ? "Quarterly"
          : "Yearly",
      badgeColor: "text-[#0055F6]",
      sub:
        timeframe === "30d"
          ? "Across 12 business units"
          : timeframe === "quarterly"
          ? "Across 14 business units"
          : "Across 18 business units",
      icon: Users,
    },
    {
      title: "Open Requirements",
      value:
        timeframe === "30d"
          ? "24 Positions"
          : timeframe === "quarterly"
          ? "38 Positions"
          : "64 Positions",
      badge:
        timeframe === "30d"
          ? "8 Critical"
          : timeframe === "quarterly"
          ? "12 Critical"
          : "19 Critical",
      badgeColor: "text-rose-600",
      sub:
        timeframe === "30d"
          ? "42% in Corporate Law"
          : timeframe === "quarterly"
          ? "46% in Corporate Law"
          : "39% in Corporate Law",
      icon: AlertCircle,
    },
  ];

  const hubs = [
    { city: "Mumbai, MH", active: 48, pct: 86 },
    { city: "Bengaluru, KA", active: 36, pct: 68 },
    { city: "Delhi NCR", active: 28, pct: 52 },
    { city: "Chennai / Singapore", active: 14, pct: 30 },
  ];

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
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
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
            onClick={() => showToast("Enterprise Insights report exported as PDF!")}
            className="px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#0055F6] hover:text-[#0055F6] text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0055F6] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-extrabold ${kpi.badgeColor}`}>{kpi.badge}</span>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {kpi.title}
                </p>
                <p className="text-2xl font-black text-slate-900 mt-0.5">{kpi.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-1">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col justify-between space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Hiring Trends &amp; Pipeline Velocity
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Candidates screened vs. actual expert interviews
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

          <div className="h-56 flex items-end justify-between gap-3 sm:gap-5 pt-4 border-b border-slate-100 pb-2">
            {chartData.map((bar) => {
              const screenedPct = Math.round((bar.screened / maxVal) * 100);
              const interviewPct = Math.round((bar.interviews / bar.screened) * 100);
              return (
                <div
                  key={bar.month}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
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
                  <span className="text-xs font-bold text-slate-500">{bar.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Skill Distribution SVG Donut */}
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
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-900">42%</span>
                <span className="text-[11px] font-bold text-slate-400">Corporate</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs font-semibold">
            {[
              { label: "Corporate Law", pct: "42%", dot: "bg-[#0055F6]" },
              { label: "Intellectual Property", pct: "28%", dot: "bg-blue-500" },
              { label: "Litigation & Arbitration", pct: "18%", dot: "bg-blue-300" },
              { label: "Tax & Regulatory", pct: "12%", dot: "bg-slate-300" },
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

      {/* Talent Location Analytics */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Talent Location Analytics</h2>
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
              Global Legal Density Map
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20">
              <p className="text-[11px] text-blue-100 font-semibold">West &amp; Central Hub</p>
              <p className="text-lg font-black mt-0.5 text-white">Mumbai (48)</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20">
              <p className="text-[11px] text-blue-100 font-semibold">Tech &amp; IP Hub</p>
              <p className="text-lg font-black mt-0.5 text-white">Bengaluru (36)</p>
            </div>
          </div>
          <p className="text-xs text-blue-100 leading-relaxed">
            84% of shortlisted advocates &amp; CAs are available for hybrid or same-day remote consultation.
          </p>
        </div>
      </div>

      {/* Bottom Row: Practice Area SLA & Forecasts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Practice Area SLA & Turnaround */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              Practice Area SLA &amp; Turnaround
            </h2>
            <span className="text-xs font-bold text-[#0055F6]">Live Metrics</span>
          </div>
          <div className="space-y-3">
            {[
              {
                name: "Cross-Border M&A & FEMA",
                sub: "Avg. Expert Match: 4.2 hrs",
                metric: "96% SLA",
                status: "On-Time Delivery",
                color: "text-emerald-600",
                icon: Scale,
              },
              {
                name: "IP & Patent Advisory",
                sub: "Avg. Expert Match: 5.8 hrs",
                metric: "98% SLA",
                status: "Verified Counsel",
                color: "text-emerald-600",
                icon: ShieldCheck,
              },
              {
                name: "Corporate Secretarial & Tax",
                sub: "Avg. Expert Match: 3.5 hrs",
                metric: "100% SLA",
                status: "Statutory Ready",
                color: "text-[#0055F6]",
                icon: FileText,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0055F6] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500 truncate">{item.sub}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-black text-slate-900">{item.metric}</p>
                    <p className={`text-[11px] font-bold ${item.color}`}>{item.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Forecasts & Insights */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Forecasts &amp; Insights</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0055F6] flex items-center justify-center shrink-0">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Candidate Velocity Insight</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Time-to-hire in Mumbai &amp; Bengaluru hubs is 18% faster than last quarter.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <TrendingDown className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Spend Optimization Opportunity</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Consolidating IP filing retainers could save approximately ₹1,20,000 monthly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
