"use client";

import React from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "destructive"
  | "destructive-outline"
  | "success"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonShape = "pill" | "rounded";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual hierarchy variant */
  variant?: ButtonVariant;
  /** Standardized size: sm (card/table), md (default/modal), lg (page/form) */
  size?: ButtonSize;
  /** Shape: pill (main page actions) or rounded (card/table/modal actions) */
  shape?: ButtonShape;
  /** Loading / pending state */
  pending?: boolean;
  /** Label shown while pending (defaults to children if omitted) */
  pendingLabel?: string;
  /** Optional leading icon */
  leftIcon?: React.ReactNode;
  /** Optional trailing icon */
  rightIcon?: React.ReactNode;
  /** Stretch button to full container width */
  fullWidth?: boolean;
  children: React.ReactNode;
}

const BASE_CLASSES =
  "inline-flex items-center justify-center font-bold leading-none whitespace-nowrap select-none transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0055F6] text-white border border-transparent hover:bg-[#0044C8] active:bg-[#003BB0] focus-visible:ring-[#0055F6]/50",
  secondary:
    "bg-slate-100 text-slate-800 border border-transparent hover:bg-slate-200/80 active:bg-slate-200 focus-visible:ring-slate-400/50",
  outline:
    "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 active:bg-slate-100 focus-visible:ring-[#0055F6]/40",
  destructive:
    "bg-rose-600 text-white border border-transparent hover:bg-rose-700 active:bg-rose-800 focus-visible:ring-rose-500/50",
  "destructive-outline":
    "bg-white text-rose-600 border border-rose-200 hover:bg-rose-50 hover:border-rose-300 active:bg-rose-100/70 focus-visible:ring-rose-500/40",
  success:
    "bg-emerald-600 text-white border border-transparent hover:bg-emerald-700 active:bg-emerald-800 focus-visible:ring-emerald-500/50",
  ghost:
    "bg-transparent text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/70 focus-visible:ring-slate-400/50",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5 [&_svg]:w-3.5 [&_svg]:h-3.5 [&_svg]:shrink-0",
  md: "min-h-[40px] px-5 py-2.5 text-xs sm:text-sm gap-2 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0",
  lg: "min-h-[44px] px-6 py-3 text-sm gap-2 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0",
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
  pill: "rounded-full",
  rounded: "rounded-xl",
};

/**
 * Generates standardized Tailwind utility classes for CounselCore buttons.
 */
export function getButtonClasses({
  variant = "primary",
  size = "md",
  shape = "rounded",
  fullWidth = false,
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
}) {
  return [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    SHAPE_CLASSES[shape],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Standardized CounselCore Button component with consistent sizing,
 * shape, color hierarchy, keyboard focus, disabled, and loading states.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      shape = "rounded",
      pending = false,
      pendingLabel,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      type = "button",
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const classes = getButtonClasses({
      variant,
      size,
      shape,
      fullWidth,
      className,
    });

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || pending}
        aria-busy={pending || undefined}
        className={classes}
        {...rest}
      >
        {pending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            <span>{pendingLabel ?? children}</span>
          </>
        ) : (
          <>
            {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
            <span>{children}</span>
            {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
          </>
        )}
      </button>
    );
  }
);

export default Button;
