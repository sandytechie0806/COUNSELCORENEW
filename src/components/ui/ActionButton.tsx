"use client";

import React from "react";
import Button, {
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
} from "./Button";

export interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  pending?: boolean;
  pendingLabel?: string;
  /** "dark" (default) for filled blue/dark buttons; "light" for light/outlined buttons (legacy mode only) */
  shimmerVariant?: "dark" | "light";
  /** When provided, renders using the standardized Button Design System */
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

/**
 * Action button supporting both the standardized Button Design System (when `variant` is set)
 * and backwards-compatible legacy callers that pass raw `className` + `shimmerVariant`.
 */
export default function ActionButton({
  pending = false,
  pendingLabel = "Saving...",
  shimmerVariant = "dark",
  variant,
  size = "md",
  shape = "rounded",
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  className = "",
  children,
  ...rest
}: ActionButtonProps) {
  if (variant) {
    return (
      <Button
        variant={variant}
        size={size}
        shape={shape}
        pending={pending}
        pendingLabel={pendingLabel}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        fullWidth={fullWidth}
        disabled={disabled}
        className={className}
        {...rest}
      >
        {children}
      </Button>
    );
  }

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
