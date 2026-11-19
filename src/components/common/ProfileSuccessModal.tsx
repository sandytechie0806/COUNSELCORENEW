"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ProfileSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  autoCloseMs?: number;
}

export default function ProfileSuccessModal({
  isOpen,
  onClose,
  title = "Profile Updated Successfully!",
  subtitle = "Your profile information has been saved successfully.",
  autoCloseMs = 2500,
}: ProfileSuccessModalProps) {
  // Automatically close popup after specified duration (default 2.5s)
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      onClose();
    }, autoCloseMs);

    return () => clearTimeout(timer);
  }, [isOpen, onClose, autoCloseMs]);

  // Lock scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <style>{`
        @keyframes successModalBounce {
          0% {
            opacity: 0;
            transform: scale(0.82);
          }
          50% {
            opacity: 1;
            transform: scale(1.03);
          }
          75% {
            transform: scale(0.98);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes drawCircleClockwise {
          0% {
            stroke-dashoffset: 252;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes drawCheckmark {
          0% {
            stroke-dashoffset: 60;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.15;
          }
          50% {
            transform: scale(1.12);
            opacity: 0.28;
          }
        }

        .animate-success-modal {
          animation: successModalBounce 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-draw-circle {
          stroke-dasharray: 252;
          stroke-dashoffset: 252;
          animation: drawCircleClockwise 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-draw-check {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: drawCheckmark 0.45s 0.62s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Clean, Minimal White Popup Box */}
      <div
        className="animate-success-modal relative w-full max-w-sm sm:max-w-[420px] bg-white rounded-3xl p-7 sm:p-9 shadow-2xl border border-slate-100 flex flex-col items-center text-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle top-right close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Ambient Soft Blue Glow behind SVG */}
        <div className="relative mb-3 flex items-center justify-center">
          <div
            className="animate-pulse-glow absolute w-24 h-24 rounded-full pointer-events-none"
            style={{ backgroundColor: "#007BFF" }}
          />

          {/* Precision Animated SVG (Circular Outline + Checkmark) */}
          <svg
            className="relative w-20 h-20 sm:w-24 sm:h-24 select-none"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Subtle background track */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#007BFF"
              strokeWidth="5"
              strokeOpacity="0.12"
            />

            {/* Blue Circular Outline animated clockwise */}
            <circle
              className="animate-draw-circle"
              cx="50"
              cy="50"
              r="40"
              stroke="#007BFF"
              strokeWidth="5"
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />

            {/* Blue Checkmark (✓) animated sequentially after circle completes */}
            <path
              className="animate-draw-check"
              d="M 31 51 L 45 65 L 69 37"
              stroke="#007BFF"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Primary Message */}
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-2 mb-1.5">
          {title}
        </h3>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-xs mb-5">
          {subtitle}
        </p>

        {/* Auto-closing progress indicator bar */}
        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              backgroundColor: "#007BFF",
              animation: `autoCloseProgress ${autoCloseMs}ms linear forwards`,
            }}
          />
        </div>
        <style>{`
          @keyframes autoCloseProgress {
            from {
              width: 100%;
            }
            to {
              width: 0%;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
