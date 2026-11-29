"use client";

import React, { useState } from "react";
import Image from "next/image";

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
  const [hasImageError, setHasImageError] = useState(false);

  // Height and dimensions based on size
  const heightPx = size === "sm" ? 28 : size === "lg" ? 44 : 34;

  if (hasImageError) {
    if (iconOnly) {
      return (
        <div
          className={`flex items-center justify-center rounded-xl ${
            variant === "white" ? "bg-white text-[#0055F6]" : "bg-[#0055F6] text-white"
          } font-black text-sm w-9 h-9 shadow-xs shrink-0 ${className}`}
        >
          CC
        </div>
      );
    }

    return (
      <div className={`flex items-center select-none shrink-0 ${className}`}>
        <span
          className={`font-black tracking-tight ${
            size === "sm"
              ? "text-lg sm:text-xl"
              : size === "lg"
              ? "text-2xl sm:text-3xl"
              : "text-xl sm:text-2xl"
          } ${variant === "white" ? "text-white" : "text-slate-900"}`}
        >
          Counsel<span className={variant === "white" ? "text-blue-200" : "text-[#0055F6]"}>Core</span>
        </span>
      </div>
    );
  }

  const src =
    variant === "white"
      ? iconOnly
        ? "/images/logo-icon-white.svg"
        : "/images/logo-white.svg"
      : iconOnly
      ? "/images/logo-icon.svg"
      : "/images/logo.svg";

  return (
    <div className={`inline-flex items-center select-none shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="CounselCore Logo"
        style={{ height: `${heightPx}px`, width: "auto" }}
        className="object-contain max-w-full drop-shadow-xs"
        onError={() => setHasImageError(true)}
      />
    </div>
  );
}

export default Logo;
