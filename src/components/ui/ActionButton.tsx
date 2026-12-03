"use client";

import React from "react";

export interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pending?: boolean;
  pendingLabel?: string;
  /** "dark" (default) for filled blue/dark buttons; "light" for light/outlined buttons */
  shimmerVariant?: "dark" | "light";
  children: React.ReactNode;
}

/**
 * Button that keeps its exact layout/width, disables while pending,
 * swaps its label to `pendingLabel`, and sweeps a pure-CSS shimmer across itself.
 */
export default function ActionButton({
  pending = false,
  pendingLabel = "Saving...",
  shimmerVariant = "dark",
  disabled,
  className = "",
  children,
  ...rest
}: ActionButtonProps) {
  const shimmerClass = pending
    ? shimmerVariant === "dark"
      ? "btn-shimmer"
      : "btn-shimmer-light"
    : "";

  return (
    <button
      {...rest}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={`${className} ${shimmerClass}`}
    >
      {pending ? <span>{pendingLabel}</span> : children}
    </button>
  );
}
