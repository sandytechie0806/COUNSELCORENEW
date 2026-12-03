"use client";

import React from "react";

export type SkeletonVariant = "rect" | "text" | "circle" | "pill";

export interface SkeletonProps {
  className?: string;
  variant?: SkeletonVariant;
  onDark?: boolean;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  rect: "rounded-xl",
  text: "h-3.5 rounded-md",
  circle: "rounded-full",
  pill: "rounded-full",
};

/**
 * Core pure-CSS shimmer skeleton block.
 */
export function Skeleton({
  className = "",
  variant = "rect",
  onDark = false,
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`${onDark ? "skeleton-on-dark" : "skeleton"} ${
        VARIANT_CLASSES[variant]
      } ${className}`}
    />
  );
}

export interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lineClassName?: string;
  onDark?: boolean;
}

/**
 * Multi-line text skeleton where the final line sits at 60% width.
 */
export function SkeletonText({
  lines = 3,
  className = "space-y-2",
  lineClassName = "h-3",
  onDark = false,
}: SkeletonTextProps) {
  return (
    <div aria-hidden="true" className={className}>
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton
          key={idx}
          variant="text"
          onDark={onDark}
          className={`${lineClassName} ${
            idx === lines - 1 && lines > 1 ? "w-[60%]" : "w-full"
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Accessible region wrapper that exposes loading status to screen readers.
 */
export function SkeletonRegion({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">Loading</span>
      {children}
    </div>
  );
}
