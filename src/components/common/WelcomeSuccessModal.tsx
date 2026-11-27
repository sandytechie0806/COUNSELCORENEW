"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface WelcomeSuccessModalProps {
  isOpen: boolean;
  portalType: "corporate" | "professional";
  onComplete: () => void;
  durationMs?: number;
}

/**
 * Full-screen Welcome Success Animation shown strictly after accepting
 * Terms & Conditions before entering the Corporate or Professional Dashboard.
 * Uses the exact same blue circular outline + checkmark symbol on pure white (#FFFFFF).
 */
export default function WelcomeSuccessModal({
  isOpen,
  portalType,
  onComplete,
  durationMs = 2600,
}: WelcomeSuccessModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onComplete();
    }, durationMs);
    return () => clearTimeout(timer);
  }, [isOpen, onComplete, durationMs]);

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

  const message =
    portalType === "corporate"
      ? "Your corporate profile created successfully"
      : "Your professional profile created successfully";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Welcome! ${message}`}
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

        @keyframes welcomeTextFade {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-welcome-circle {
          stroke-dasharray: 252;
          stroke-dashoffset: 252;
          animation: drawCircleClockwise 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-welcome-tick {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: drawCheckmark 0.35s 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-welcome-pop {
          transform-origin: center;
          animation: subtleScalePop 0.3s 0.95s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-welcome-title {
          opacity: 0;
          animation: welcomeTextFade 0.35s 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-welcome-sub {
          opacity: 0;
          animation: welcomeTextFade 0.35s 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="flex flex-col items-center justify-center text-center px-6">
        {/* Exact Blue Circular Outline + Checkmark SVG */}
        <div className="relative flex items-center justify-center animate-welcome-pop">
          <svg
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Blue Circular Outline animated clockwise with rounded stroke caps */}
            <circle
              className="animate-welcome-circle"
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
              className="animate-welcome-tick"
              d="M 31 52 L 44 65 L 69 39"
              stroke="#007BFF"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Welcome Message */}
        <h2 className="animate-welcome-title text-2xl sm:text-3xl font-black text-[#007BFF] tracking-tight mt-5">
          Welcome!
        </h2>
        <p className="animate-welcome-sub text-sm sm:text-base md:text-lg font-bold text-slate-800 mt-1.5 max-w-md">
          {message}
        </p>
      </div>
    </div>,
    document.body
  );
}
