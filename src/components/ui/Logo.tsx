"use client";

import React from "react";

interface LogoProps {
  variant?: "full" | "icon" | "white";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  className?: string;
}

export function Logo({
  variant = "full",
  size = "md",
  iconOnly = false,
  className = "",
}: LogoProps) {
  const isWhite = variant === "white";
  const iconSize = size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm"
      ? "text-[19px] sm:text-[21px]"
      : size === "lg"
      ? "text-2xl sm:text-3xl"
      : "text-xl sm:text-2xl";

  const emblem = (
    <span
      className={`${iconSize} rounded-xl flex items-center justify-center shrink-0 ${
        isWhite
          ? "bg-white text-[#0055F6]"
          : "bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white shadow-xs shadow-blue-600/20"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[58%] h-[58%]"
        aria-hidden="true"
      >
        <path
          d="M4 7.5L12 3.5L20 7.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 10.5V17.5M12 10.5V17.5M17 10.5V17.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M4 20H20"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );

  if (iconOnly) {
    return <div className={`inline-flex items-center select-none shrink-0 ${className}`}>{emblem}</div>;
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}
      style={{ fontFamily: 'var(--font-brand), "Plus Jakarta Sans", sans-serif' }}
    >
      {emblem}
      <span className={`${textSize} font-extrabold tracking-[-0.035em] leading-none flex items-baseline`}>
        <span className={isWhite ? "text-white" : "text-slate-950"}>Counsel</span>
        <span className={isWhite ? "text-blue-200" : "text-[#0055F6]"}>Core</span>
      </span>
    </div>
  );
}

export default Logo;
