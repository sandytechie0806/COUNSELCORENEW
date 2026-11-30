"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface PaymentSuccessCelebrationProps {
  isOpen: boolean;
  onContinue: () => void;
  planName?: string;
  heading?: string;
  description?: string;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  shape: "rect" | "circle";
}

const CONFETTI_COLORS = [
  "#0055F6",
  "#22C55E",
  "#F59E0B",
  "#EC4899",
  "#8B5CF6",
  "#06B6D4",
  "#EF4444",
];

export default function PaymentSuccessCelebration({
  isOpen,
  onContinue,
  planName,
  heading = "Payment Successful!",
  description = "Your subscription has been activated successfully.",
}: PaymentSuccessCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen || !mounted) return;

    const canvas = canvasRef.current;
    const circleEl = circleRef.current;
    if (!canvas || !circleEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId = 0;
    let startTimerId: ReturnType<typeof setTimeout>;
    let particles: ConfettiParticle[] = [];

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Wait until the white tick draw completes (~420ms), then burst from exact circle center
    startTimerId = setTimeout(() => {
      const rect = circleEl.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 2;

      const count = 110;
      particles = Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = 3.5 + Math.random() * 6.5;
        return {
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 6 + Math.random() * 6,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.3,
          alpha: 1,
          shape: i % 4 === 0 ? "circle" : "rect",
        };
      });

      const startTime = performance.now();
      const durationMs = 2600; // 2.6 seconds single burst, never repeats

      const tick = (now: number) => {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const progress = Math.min(1, elapsed / durationMs);

        for (const p of particles) {
          p.vx *= 0.955;
          p.vy = p.vy * 0.955 + 0.16; // Tight firework halo + gentle gravity fall
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vr;

          if (progress > 0.55) {
            p.alpha = Math.max(0, 1 - (progress - 0.55) / 0.45);
          }

          if (p.alpha <= 0.01) continue;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
          }
          ctx.restore();
        }

        if (elapsed < durationMs) {
          animFrameId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      };

      animFrameId = requestAnimationFrame(tick);
    }, 420);

    return () => {
      clearTimeout(startTimerId);
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isOpen, mounted]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-screen h-dvh z-[9999] flex items-center justify-center bg-white px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Payment Successful"
    >
      {/* Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-30"
      />

      {/* Centered Cardless Celebration Content */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-md w-full space-y-6 animate-in fade-in zoom-in-95 duration-300">
        {/* Blue Circle with Smooth Drawn White Tick */}
        <div
          ref={circleRef}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0055F6] flex items-center justify-center shadow-xl shadow-blue-500/30 animate-[cc-pop_0.35s_ease-out_forwards]"
        >
          <svg
            viewBox="0 0 52 52"
            className="w-12 h-12 sm:w-14 sm:h-14 text-white"
            fill="none"
          >
            <path
              d="M14 27.5L22.5 36L38.5 18"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 48,
                strokeDashoffset: 48,
                animation: "cc-draw-tick 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards",
              }}
            />
          </svg>
        </div>

        {/* Heading & Description */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            {description}
          </p>
          {planName && (
            <p className="text-xs font-bold text-[#0055F6] pt-1">
              Active Model: {planName} Plan
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="px-8 py-3 rounded-full bg-[#0055F6] hover:bg-[#0044C8] active:scale-95 text-white text-sm font-bold shadow-lg shadow-blue-500/25 transition-all"
        >
          Continue to Portal
        </button>
      </div>

      <style jsx>{`
        @keyframes cc-draw-tick {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes cc-pop {
          0% {
            transform: scale(0.75);
            opacity: 0;
          }
          70% {
            transform: scale(1.06);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}
