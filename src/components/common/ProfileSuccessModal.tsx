"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ProfileSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  holdDurationMs?: number; // Duration to hold after animation completes (default: 1200ms)
}

/**
 * Full-screen minimal Lottie-style profile update success animation.
 * Portaled directly to document.body to guarantee 100% viewport coverage
 * so that top header, sidebar, and navbar are completely covered with pure white (#FFFFFF).
 *
 * Design:
 * - Pure white full-screen background (#FFFFFF)
 * - Blue circular outline (#007BFF) drawing clockwise
 * - Blue checkmark (#007BFF) drawing inside sequentially
 * - "Profile Saved Successfully" text fading in smoothly directly below the tick
 */
export default function ProfileSuccessModal({
  isOpen,
  onClose,
  holdDurationMs = 1200,
}: ProfileSuccessModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Timeline:
  // 0ms - 650ms: Blue circle draws clockwise
  // 650ms - 950ms: Blue checkmark draws inside circle
  // 950ms - 1250ms: Subtle scale pop on icon + text fades in
  // 1250ms - 2450ms: Hold completed state for ~1.2 seconds
  // Total: 2450ms before returning to the profile page
  const totalDurationMs = 1250 + holdDurationMs;

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      onClose();
    }, totalDurationMs);

    return () => clearTimeout(timer);
  }, [isOpen, onClose, totalDurationMs]);

  // Lock scrolling & ensure background layout elements are completely hidden
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("profile-success-overlay-active");

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.classList.remove("profile-success-overlay-active");
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Profile Saved Successfully"
      className="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center bg-[#FFFFFF] select-none pointer-events-auto"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#FFFFFF",
        zIndex: 2147483647,
      }}
    >
      <style>{`
        /* Guarantee all outer headers and sidebars are completely hidden while overlay is active */
        body.profile-success-overlay-active header,
        body.profile-success-overlay-active aside,
        body.profile-success-overlay-active nav {
          opacity: 0 !important;
          visibility: hidden !important;
          pointer-events: none !important;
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

        @keyframes textFadeInUp {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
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
          animation: subtleScalePop 0.3s 0.95s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-text-appear {
          opacity: 0;
          animation: textFadeInUp 0.35s 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Centered Content: Blue Circle + Blue Tick + "Profile Saved Successfully" */}
      <div className="flex flex-col items-center justify-center text-center px-4">
        {/* Blue Circular Outline + Checkmark SVG */}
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

        {/* Text directly below the tick */}
        <p className="animate-text-appear font-bold text-base sm:text-lg md:text-xl text-slate-800 tracking-tight mt-5 select-none">
          Profile Saved Successfully
        </p>
      </div>
    </div>,
    document.body
  );
}
