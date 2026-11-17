"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Briefcase,
  CreditCard,
  FolderKanban,
  Layers,
  ChevronRight,
  Building2,
  CheckCircle2,
  BookOpen,
  FileText,
  Scale,
  BarChart3,
  Users,
  Lock,
  Menu,
  X,
  Check,
} from "lucide-react";

/**
 * Modern spring-bounce scroll reveal component
 * Bounces in smoothly as the user scrolls into view
 */
function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "scale" | "left" | "right";
  className?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const current = domRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  const getTransform = () => {
    if (isVisible) return "translate-x-0 translate-y-0 scale-100 opacity-100";
    switch (direction) {
      case "scale":
        return "scale-90 translate-y-8 opacity-0";
      case "left":
        return "-translate-x-10 translate-y-4 opacity-0";
      case "right":
        return "translate-x-10 translate-y-4 opacity-0";
      case "up":
      default:
        return "translate-y-12 scale-[0.96] opacity-0";
    }
  };

  return (
    <div
      ref={domRef}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: "800ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`transition-all will-change-[transform,opacity] ${getTransform()} ${className}`}
    >
      {children}
    </div>
  );
}

export default function LandingPage() {
  const [activeSection, setActiveSection] = useState<
    "home" | "features" | "solutions" | "resources" | "about"
  >("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Track if page has scrolled from the very top
      setHasScrolled(currentScrollY > 20);

      // Smart scroll direction detection:
      // - Near top (< 50px): always show
      // - Scrolling DOWN (current > last + 6): hide
      // - Scrolling UP (current < last - 6): show
      if (currentScrollY < 50) {
        setIsNavVisible(true);
      } else if (currentScrollY > lastScrollY + 6) {
        setIsNavVisible(false);
        setMobileMenuOpen(false); // close mobile menu on scroll down
      } else if (currentScrollY < lastScrollY - 6) {
        setIsNavVisible(true);
      }

      lastScrollY = currentScrollY;

      // Section tracking for active pill highlight
      const scrollPosition = currentScrollY + 220;
      const sections = [
        { id: "about", offsetTop: document.getElementById("about")?.offsetTop || Infinity },
        { id: "resources", offsetTop: document.getElementById("resources")?.offsetTop || Infinity },
        { id: "solutions", offsetTop: document.getElementById("solutions")?.offsetTop || Infinity },
        { id: "features", offsetTop: document.getElementById("features")?.offsetTop || Infinity },
        { id: "home", offsetTop: 0 },
      ];

      for (const section of sections) {
        if (scrollPosition >= section.offsetTop) {
          setActiveSection(section.id as any);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: "home" | "features" | "solutions" | "resources" | "about") => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const elem = document.getElementById(sectionId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navItems: { id: "home" | "features" | "solutions" | "resources" | "about"; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "solutions", label: "Solutions" },
    { id: "resources", label: "Resources" },
    { id: "about", label: "About" },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans relative selection:bg-[#0055F6] selection:text-white">
      {/* Floating Modern Pill Navbar (Translucent Frosted Glass / White Pill Theme) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-3.5 sm:px-6 lg:px-8 py-3 sm:py-4 transition-all duration-300 ease-in-out ${
          isNavVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-28 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-3">
          {/* Left Brand Badge */}
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 shadow-lg shadow-slate-900/5 group hover:bg-white hover:border-blue-400/50 hover:shadow-xl transition-all shrink-0 select-none"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-[#0055F6] via-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <Scale className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>
            <span className="text-sm sm:text-base font-black tracking-tight text-slate-900 pr-1">
              Counsel<span className="text-[#0055F6] ml-[2.5px]">Core</span>
            </span>
          </Link>

          {/* Center White Translucent Capsule Pill (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 shadow-lg shadow-slate-900/5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-[13.5px] transition-all duration-200 select-none ${
                    isActive
                      ? "bg-white text-[#0055F6] font-bold shadow-xs border border-slate-200/90"
                      : "text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pill Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/select-role"
              className="hidden lg:inline-flex px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 text-slate-700 text-xs sm:text-[13px] font-semibold hover:bg-white hover:text-black transition-all shadow-md shadow-slate-900/5"
            >
              Log In
            </Link>

            {/* Vibrant Pill CTA Button */}
            <Link
              href="/select-role"
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-blue-600 via-[#0055F6] to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-[13.5px] font-bold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 shrink-0" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 flex items-center justify-center text-slate-800 hover:bg-white transition-colors shadow-md shadow-slate-900/5 ml-0.5 shrink-0"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-slate-900" /> : <Menu className="w-4 h-4 text-slate-900" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Panel (Translucent White Glass Theme) */}
        {mobileMenuOpen && (
          <div className="md:hidden max-w-[1240px] mx-auto mt-2.5 p-3.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-blue-50 text-[#0055F6] font-bold border border-blue-200/70"
                        : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link
                href="/select-role"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-center text-xs font-semibold hover:bg-slate-100 transition-all"
              >
                Log In
              </Link>
              <Link
                href="/select-role"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center text-xs font-bold hover:brightness-110 transition-all shadow-sm"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Full-Width Edge-to-Edge Hero Section */}
      <main
        id="home"
        className="relative w-full min-h-[560px] sm:min-h-[660px] lg:min-h-[780px] pt-24 sm:pt-28 flex items-center overflow-hidden bg-white scroll-mt-24 border-b border-slate-100"
      >
        {/* Full-Screen 4K Master Background Image (Edge-to-Edge with 40% Transparency) */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none bg-white">
          <Image
            src="/images/hero-corridor-4k.jpg"
            alt="Professionals Discussing in a Modern Office Corridor"
            fill
            priority
            unoptimized
            className="object-cover object-right sm:object-center opacity-60 transition-opacity duration-300"
          />

          {/* Desktop Angled Frosted Polygon Overlay - Matches Reference Design */}
          <div
            className="hidden sm:block absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.94) 70%, rgba(255, 255, 255, 0.88) 100%)",
              clipPath: "polygon(0 0, 42% 0, 20% 100%, 0% 100%)",
            }}
          />
          {/* Soft feathering gradient blend behind the polygon */}
          <div className="hidden sm:block absolute inset-0 pointer-events-none bg-gradient-to-r from-white/90 via-white/40 to-transparent w-[48%]" />

          {/* Mobile Wash for Crisp Legibility on small screens */}
          <div className="sm:hidden absolute inset-0 bg-white/70 backdrop-blur-[1px]" />
        </div>

        {/* Content Container (Centered on Mobile, Left-Aligned on Desktop over frosted glass area) */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 py-12 sm:py-20 flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
          <div className="w-full max-w-xl lg:max-w-2xl space-y-3.5 sm:space-y-5 flex flex-col items-center sm:items-start">
            <ScrollReveal delay={100} direction="up" className="w-full">
              <h1 className="text-3xl sm:text-5xl lg:text-[60px] font-black tracking-tight text-slate-900 leading-[1.1] break-words">
                Connecting Modern Enterprises with <span className="text-[#0055F6]">Verified Counsel</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200} direction="up" className="w-full">
              <p className="text-base sm:text-xl lg:text-2xl font-medium text-slate-700 leading-snug">
                On-demand corporate attorneys, chartered accountants, and compliance specialists.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300} direction="up" className="w-full flex justify-center sm:justify-start">
              <div className="w-36 sm:w-64 h-[2px] bg-slate-400/80 my-2.5 sm:my-5" />
            </ScrollReveal>

            <ScrollReveal delay={400} direction="up" className="w-full">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2 w-full max-w-sm sm:max-w-none mx-auto sm:mx-0 sm:w-auto">
                <Link
                  href="/select-role"
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-3.5 rounded-full border-2 border-[#0055F6] bg-white text-[#0055F6] font-bold text-xs sm:text-[15px] hover:bg-[#0055F6] hover:text-white hover:border-[#0055F6] hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/35 hover:scale-[1.03] active:scale-95 transition-all duration-300 ease-out uppercase tracking-wider text-center cursor-pointer shadow-sm select-none"
                >
                  GET STARTED
                </Link>

                <Link
                  href="/select-role"
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-3.5 rounded-full bg-[#0055F6] text-white font-bold text-xs sm:text-[15px] hover:bg-[#0047D4] hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/40 hover:scale-[1.03] active:scale-95 transition-all duration-300 ease-out uppercase tracking-wider text-center cursor-pointer shadow-md shadow-blue-500/25 select-none"
                >
                  SIGN UP
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>

      {/* 1. FEATURES SECTION */}
      <section id="features" className="w-full bg-white py-20 px-6 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <ScrollReveal delay={100} direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-2">
                Core Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                Everything You Need in One Unified Hub
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2.5 font-medium leading-relaxed">
                Purpose-built to connect enterprises with verified corporate counsel, chartered accountants, and compliance specialists.
              </p>
            </div>
          </ScrollReveal>

          {/* 4 Feature Cards Grid with Staggered Bounce Entrance */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <ScrollReveal delay={100} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <ShieldCheck className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    Verified Legal & Financial Counsel
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Every legal advisor & CA passes strict Bar Council and ICAI credentials verification.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0055F6]">
                  Pre-Vetted Specialists
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 2 */}
            <ScrollReveal delay={200} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <Briefcase className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    Direct Engagements
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Connect straight with corporate decision-makers without third-party agency cuts.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0055F6]">
                  Instant Matching
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 3 */}
            <ScrollReveal delay={300} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <CreditCard className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    Milestone Escrow
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Funds released only upon deliverables approval. Fully GST-compliant invoices included.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0055F6]">
                  Milestone Escrow Protection
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 4 */}
            <ScrollReveal delay={400} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <FolderKanban className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    Collaborative Room
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Contract redlining, audit trail, version history, and real-time review in private data rooms.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0055F6]">
                  Encrypted Workrooms
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. SOLUTIONS SECTION - Crisp, Catchy & Modern Professional Format */}
      <section id="solutions" className="w-full bg-[#FAFCFF] py-20 sm:py-24 px-5 sm:px-8 border-t border-slate-100 scroll-mt-24 relative">
        <div className="max-w-[1220px] mx-auto">
          {/* Section Header */}
          <ScrollReveal delay={100} direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-2">
                Tailored Solutions
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
                One Network. Built for Both Sides.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 font-medium leading-relaxed">
                Designed specifically to serve enterprise corporate teams and certified legal/financial professionals.
              </p>
            </div>
          </ScrollReveal>

          {/* Dual Solutions Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Corporate Side */}
            <ScrollReveal delay={150} direction="left">
              <div className="h-full group relative bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                {/* Subtle Top Accent Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0055F6] via-blue-400 to-[#0055F6] opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Header Icon + Role Pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100/90 flex items-center justify-center text-[#0055F6] shadow-xs group-hover:scale-105 group-hover:bg-[#0055F6] group-hover:text-white transition-all duration-300">
                      <Building2 className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100/80 px-3 py-1 rounded-full border border-slate-200/70">
                      For Corporates & Enterprises
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-[26px] font-black text-slate-900 leading-tight tracking-tight group-hover:text-[#0055F6] transition-colors">
                    Instant Legal Capacity Without Full-Time Overhead
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-[14.5px] mt-3 font-medium leading-relaxed">
                    Hire top corporate attorneys, chartered accountants, and compliance officers on demand for contracts, filings, M&A, and regulatory audits.
                  </p>

                  {/* Crisp Deliverables List */}
                  <div className="mt-6 space-y-3">
                    {[
                      "Pre-vetted specialists in Corporate Law, MCA, GST & SEBI",
                      "Rapid 24–48 hour turnaround for contract reviews",
                      "Milestone-based escrow with zero surprise retainers",
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50/70 border border-slate-100 group-hover:bg-blue-50/30 group-hover:border-blue-100/70 transition-all duration-200"
                      >
                        <div className="w-5 h-5 rounded-full bg-blue-100/80 text-[#0055F6] flex items-center justify-center shrink-0 shadow-2xs">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="text-xs sm:text-[13.5px] font-semibold text-slate-800 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer with Reassurance Badge */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Link
                    href="/select-role"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0055F6] text-white text-sm font-bold hover:bg-[#0047D4] transition-all shadow-md shadow-blue-500/20 active:scale-95 group-hover:shadow-lg group-hover:shadow-blue-500/30"
                  >
                    <span>Hire Corporate Counsel</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <span className="text-xs font-semibold text-slate-500 text-center sm:text-right">
                    24–48 hr Turnaround
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Legal Professional Side */}
            <ScrollReveal delay={250} direction="right">
              <div className="h-full group relative bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                {/* Subtle Top Accent Glow Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-600 opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Header Icon + Role Pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100/90 flex items-center justify-center text-[#0055F6] shadow-xs group-hover:scale-105 group-hover:bg-[#0055F6] group-hover:text-white transition-all duration-300">
                      <Briefcase className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100/80 px-3 py-1 rounded-full border border-slate-200/70">
                      For Legal & Financial Professionals
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-[26px] font-black text-slate-900 leading-tight tracking-tight group-hover:text-[#0055F6] transition-colors">
                    High-Value Retainers & Direct Enterprise Deals
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-[14.5px] mt-3 font-medium leading-relaxed">
                    Monetize your expertise. Receive direct retainers from funded startups and enterprises with zero business development hassle.
                  </p>

                  {/* Crisp Deliverables List */}
                  <div className="mt-6 space-y-3">
                    {[
                      "Direct invites matching your exact practice and experience",
                      "Guaranteed escrow payouts deposited directly to bank",
                      "Pre-verified institutional badge to win high-budget engagements",
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50/70 border border-slate-100 group-hover:bg-blue-50/30 group-hover:border-blue-100/70 transition-all duration-200"
                      >
                        <div className="w-5 h-5 rounded-full bg-blue-100/80 text-[#0055F6] flex items-center justify-center shrink-0 shadow-2xs">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="text-xs sm:text-[13.5px] font-semibold text-slate-800 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer with Reassurance Badge */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Link
                    href="/onboarding/profile"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0055F6] text-white text-sm font-bold hover:bg-[#0047D4] transition-all shadow-md shadow-blue-500/20 active:scale-95 group-hover:shadow-lg group-hover:shadow-blue-500/30"
                  >
                    <span>Join as Verified Counsel</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <span className="text-xs font-semibold text-slate-500 text-center sm:text-right">
                    Milestone Escrow Protected
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. RESOURCES SECTION */}
      <section id="resources" className="w-full bg-white py-20 px-6 border-t border-slate-100 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <ScrollReveal delay={100} direction="up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-2">
                Knowledge Base & Tools
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                Essential Corporate Legal Resources
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2.5 font-medium leading-relaxed">
                Curated playbooks, standard legal templates, and industry billing rate benchmarks.
              </p>
            </div>
          </ScrollReveal>

          {/* 3 Resources Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Resource 1 */}
            <ScrollReveal delay={100} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <FileText className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Standard Templates
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    Corporate Contract Vault
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Pre-vetted NDA, Master Service Agreement (MSA), Vendor Contracts, and SaaS SLA templates.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href="/onboarding/profile"
                    className="inline-flex items-center text-xs font-bold text-[#0055F6] hover:underline"
                  >
                    Access Vault <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Resource 2 */}
            <ScrollReveal delay={200} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <Scale className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Regulatory Compliance
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    Annual Compliance Checklist
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Quarterly MCA, ROC annual returns, GST reconciliation, and statutory filing calendars.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href="/onboarding/profile"
                    className="inline-flex items-center text-xs font-bold text-[#0055F6] hover:underline"
                  >
                    Download Checklist <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Resource 3 */}
            <ScrollReveal delay={300} direction="scale">
              <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <BarChart3 className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Industry Benchmarks
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    Legal Retainer Rate Card 2026
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                    Average hourly and monthly billing index across Tier 1 and Tier 2 cities for Corporate Counsel.
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href="/onboarding/profile"
                    className="inline-flex items-center text-xs font-bold text-[#0055F6] hover:underline"
                  >
                    Explore Rates <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="w-full bg-[#FAFCFF] py-20 px-6 border-t border-slate-100 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <ScrollReveal delay={100} direction="up">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-2">
                    Our Mission
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1 leading-tight">
                    Reinventing How Businesses and Legal Minds Connect
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-4 font-medium leading-relaxed">
                    CounselCore was created to solve a persistent corporate bottleneck: hiring trusted, pre-vetted legal and financial counsel quickly without excessive agency markups or weeks of delays.
                  </p>
                  <p className="text-slate-600 text-sm sm:text-base mt-3 font-medium leading-relaxed">
                    We bridge verified independent chartered accountants, corporate attorneys, and compliance specialists directly with scaling enterprises through milestones and transparent workspaces.
                  </p>
                </div>
              </ScrollReveal>

              {/* 3 Metrics Cards */}
              <ScrollReveal delay={200} direction="scale">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2">
                  <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                    <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">Pre-Vetted</div>
                    <div className="text-xs font-semibold text-slate-600 mt-1">Bar & ICAI Verified</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                    <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">24 hrs</div>
                    <div className="text-xs font-semibold text-slate-600 mt-1">Average Turnaround</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                    <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">₹1.5Cr+</div>
                    <div className="text-xs font-semibold text-slate-600 mt-1">Escrow Managed</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Security & Trust Card (5 cols) */}
            <div className="lg:col-span-5">
              <ScrollReveal delay={250} direction="right">
                <div className="h-full bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                  <div>
                    <Lock className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Enterprise Security
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                      Confidentiality, Integrity & Compliance
                    </h3>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed font-medium">
                      Digitally executed mutual NDAs are established before project initiation. Documents and data rooms adhere to ISO 27001 data protection standards.
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {[
                        "Mutual NDAs signed before sensitive data sharing",
                        "End-to-end encrypted contract redlining rooms",
                        "Audit logs for all compliance milestone reviews",
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <Link
                      href="/select-role"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0055F6] text-white font-bold text-sm hover:bg-[#0047D4] transition-all shadow-sm"
                    >
                      Get Started with CounselCore <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Transition into Signature Blue Footer */}
      <div className="w-full relative h-[40px] sm:h-[60px] lg:h-[70px] -mb-1 overflow-hidden pointer-events-none text-[#0055F6]">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-fill text-[#0055F6]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C200,85 380,10 580,20 C760,30 920,85 1120,50 C1280,25 1380,35 1440,40 L1440,100 L0,100 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Footer in CounselCore Signature Blue */}
      <footer className="w-full bg-[#0055F6] text-white pt-8 pb-10 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 pb-8 border-b border-white/20 text-center sm:text-left">
            <div>
              <span className="text-2xl font-black tracking-tight text-white">
                Counsel<span className="text-white/80 ml-[2.5px]">Core</span>
              </span>
              <p className="text-xs text-blue-100 mt-1 max-w-sm">Connecting Corporates with Legal & Business Experts</p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2.5 text-xs font-semibold text-white/90">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
              <a href="#resources" className="hover:text-white transition-colors">Resources</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <Link href="/select-role" className="hover:underline transition-colors">Sign In</Link>
              <Link
                href="/select-role"
                className="px-4 py-1.5 rounded-full bg-white text-[#0055F6] font-bold hover:bg-blue-50 hover:shadow-md transition-all shadow-xs whitespace-nowrap"
              >
                Sign Up
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100 text-center sm:text-left">
            <div>© 2026 CounselCore Inc. All rights reserved.</div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Bar & ICAI Compliance</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
