"use client";

import React, { useEffect } from "react";

interface ProfileSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  holdDurationMs?: number; // Duration to hold after animation completes (default: 1000ms)
}

/**
 * Full-screen minimal Lottie-style profile update success animation
 * Renders ONLY a pure white full-screen background with a centered blue circular outline
 * and an animated blue checkmark inside it.
 */
export default function ProfileSuccessModal({
  isOpen,
  onClose,
  holdDurationMs = 1000,
}: ProfileSuccessModalProps) {
  // Timeline:
  // 0ms - 650ms: Blue circle draws clockwise
  // 650ms - 1000ms: Blue checkmark draws inside circle
  // 1000ms - 1200ms: Subtle scale pop
  // 1200ms - 2200ms: Hold completed state for 1 second
  // Total: 2200ms before returning to the profile page
  const totalDurationMs = 1200 + holdDurationMs;

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      onClose();
    }, totalDurationMs);

    return () => clearTimeout(timer);
  }, [isOpen, onClose, totalDurationMs]);

  // Lock scrolling while full-screen animation is displayed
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
      aria-label="Profile updated successfully"
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-[#FFFFFF] select-none"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <style>{`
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

        @keyframes subtleScalePop {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-circle-draw {
          stroke-dasharray: 252;
          stroke-dashoffset: 252;
          animation: drawCircleClockwise 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-tick-draw {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: drawCheckmark 0.35s 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-scale-pop {
          transform-origin: center;
          animation: subtleScalePop 0.3s 1.0s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

      {/* Pure centered SVG: ONLY Blue Circle Outline + Blue Tick on Pure White (#FFFFFF) */}
      <div className="relative flex items-center justify-center animate-scale-pop">
        <svg
          className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Blue Circular Outline animated clockwise with rounded stroke caps */}
          <circle
            className="animate-circle-draw"
            cx="50"
            cy="50"
            r="40"
            stroke="#007BFF"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            transform="rotate(-90 50 50)"
          />

          {/* Blue Checkmark (✓) inside circle animated sequentially */}
          <path
            className="animate-tick-draw"
            d="M 31 52 L 44 65 L 69 39"
            stroke="#007BFF"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
