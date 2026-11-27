"use client";

import React from "react";
import { SearchX, LucideIcon } from "@/components/ui/Icons";

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
  actionText,
  actionLabel,
  onAction,
  className = "",
}: EmptyStateProps) {
  const btnText = actionText || actionLabel;
  return (
    <div
      className={`w-full py-12 px-6 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200/80 shadow-xs animate-in fade-in duration-200 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] mb-3.5 shadow-2xs">
        <Icon className="w-7 h-7" strokeWidth={1.8} />
      </div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-sm mt-1 mb-4 leading-relaxed">
        {description}
      </p>
      {btnText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-5 py-2.5 rounded-full bg-[#0055F6] text-white text-xs sm:text-sm font-semibold hover:bg-[#0047D4] transition-all shadow-sm shadow-blue-500/20 active:scale-95"
        >
          {btnText}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
