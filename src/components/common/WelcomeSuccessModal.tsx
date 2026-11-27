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
 * Features a distinct concentric pulse + geometric shield-check animation.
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

        @keyframes rippleExpand {
          0% {
            transform: scale(0.65);
            opacity: 0.45;
          }
          100% {
            transform: scale(1.45);
            opacity: 0;
          }
        }

        @keyframes drawShield {
          0% {
            stroke-dashoffset: 320;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes drawWelcomeTick {
          0% {
            stroke-dashoffset: 65;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes welcomeSpringIn {
          0% {
            transform: scale(0.86);
            opacity: 0;
          }
          60% {
            transform: scale(1.05);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes welcomeTextSlide {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-ripple-1 {
          animation: rippleExpand 1.4s 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-ripple-2 {
          animation: rippleExpand 1.4s 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-shield-outline {
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
          animation: drawShield 0.75s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-welcome-tick {
          stroke-dasharray: 65;
          stroke-dashoffset: 65;
          animation: drawWelcomeTick 0.35s 0.65s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .animate-welcome-icon {
          animation: welcomeSpringIn 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-welcome-title {
          opacity: 0;
          animation: welcomeTextSlide 0.4s 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-welcome-sub {
          opacity: 0;
          animation: welcomeTextSlide 0.4s 1.05s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="flex flex-col items-center justify-center text-center px-6">
        {/* Distinct Concentric Ripple + Geometric Shield Checkmark */}
        <div className="relative flex items-center justify-center animate-welcome-icon">
          <div className="animate-ripple-1 absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#0055F6]/30 pointer-events-none" />
          <div className="animate-ripple-2 absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#0055F6]/20 pointer-events-none" />

          <svg
            className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Geometric Shield Outline */}
            <path
              className="animate-shield-outline"
              d="M50 10 L84 24 V50 C84 71 69 86 50 92 C31 86 16 71 16 50 V24 L50 10 Z"
              stroke="#0055F6"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="#F0F6FF"
            />

            {/* Crisp Checkmark inside Shield */}
            <path
              className="animate-welcome-tick"
              d="M34 51 L45 62 L67 39"
              stroke="#0055F6"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Welcome Message */}
        <h2 className="animate-welcome-title text-2xl sm:text-3xl font-black text-[#0055F6] tracking-tight mt-6">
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
