"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";

export default function LandingPage() {
  const [activeSection, setActiveSection] = useState<
    "home" | "features" | "solutions" | "resources" | "about"
  >("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for sticky navbar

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

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans relative selection:bg-[#0055F6] selection:text-white overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-10 py-3.5 sm:py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center select-none group shrink-0">
            <span className="text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight text-black">
              Counsel<span className="text-[#0055F6]">Core</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[14.5px] font-medium text-slate-800">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home");
              }}
              className={`relative py-1 transition-colors ${
                activeSection === "home"
                  ? "text-[#0055F6] font-semibold"
                  : "text-slate-700 hover:text-[#0055F6]"
              }`}
            >
              Home
              {activeSection === "home" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0055F6] rounded-full transition-all" />
              )}
            </a>

            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("features");
              }}
              className={`relative py-1 transition-colors ${
                activeSection === "features"
                  ? "text-[#0055F6] font-semibold"
                  : "text-slate-700 hover:text-[#0055F6]"
              }`}
            >
              Features
              {activeSection === "features" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0055F6] rounded-full transition-all" />
              )}
            </a>

            <a
              href="#solutions"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("solutions");
              }}
              className={`relative py-1 transition-colors ${
                activeSection === "solutions"
                  ? "text-[#0055F6] font-semibold"
                  : "text-slate-700 hover:text-[#0055F6]"
              }`}
            >
              Solutions
              {activeSection === "solutions" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0055F6] rounded-full transition-all" />
              )}
            </a>

            <a
              href="#resources"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("resources");
              }}
              className={`relative py-1 transition-colors ${
                activeSection === "resources"
                  ? "text-[#0055F6] font-semibold"
                  : "text-slate-700 hover:text-[#0055F6]"
              }`}
            >
              Resources
              {activeSection === "resources" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0055F6] rounded-full transition-all" />
              )}
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("about");
              }}
              className={`relative py-1 transition-colors ${
                activeSection === "about"
                  ? "text-[#0055F6] font-semibold"
                  : "text-slate-700 hover:text-[#0055F6]"
              }`}
            >
              About
              {activeSection === "about" && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0055F6] rounded-full transition-all" />
              )}
            </a>
          </nav>

          {/* Right CTA Buttons & Mobile Hamburger Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/select-role"
              className="px-3 sm:px-5 lg:px-6 py-1.5 sm:py-2 rounded-full border border-black text-black text-xs sm:text-[13.5px] font-semibold hover:bg-slate-50 transition-all shadow-none whitespace-nowrap"
            >
              Log In
            </Link>
            <Link
              href="/select-role"
              className="px-3.5 sm:px-5 lg:px-6 py-1.5 sm:py-2 rounded-full bg-[#0055F6] text-white text-xs sm:text-[13.5px] font-semibold hover:bg-[#0047D4] transition-all flex items-center gap-1 sm:gap-1.5 shadow-sm shadow-blue-500/20 whitespace-nowrap"
            >
              <span>Get Started</span> <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 shrink-0" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors ml-0.5 shrink-0"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-slate-900" /> : <Menu className="w-5 h-5 text-slate-900" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur-lg px-5 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200 shadow-xl">
            <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-700">
              <button
                onClick={() => handleNavClick("home")}
                className={`text-left px-3 py-2 rounded-xl transition-colors ${
                  activeSection === "home" ? "bg-blue-50 text-[#0055F6] font-bold" : "hover:bg-slate-50"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick("features")}
                className={`text-left px-3 py-2 rounded-xl transition-colors ${
                  activeSection === "features" ? "bg-blue-50 text-[#0055F6] font-bold" : "hover:bg-slate-50"
                }`}
              >
                Features
              </button>
              <button
                onClick={() => handleNavClick("solutions")}
                className={`text-left px-3 py-2 rounded-xl transition-colors ${
                  activeSection === "solutions" ? "bg-blue-50 text-[#0055F6] font-bold" : "hover:bg-slate-50"
                }`}
              >
                Solutions
              </button>
              <button
                onClick={() => handleNavClick("resources")}
                className={`text-left px-3 py-2 rounded-xl transition-colors ${
                  activeSection === "resources" ? "bg-blue-50 text-[#0055F6] font-bold" : "hover:bg-slate-50"
                }`}
              >
                Resources
              </button>
              <button
                onClick={() => handleNavClick("about")}
                className={`text-left px-3 py-2 rounded-xl transition-colors ${
                  activeSection === "about" ? "bg-blue-50 text-[#0055F6] font-bold" : "hover:bg-slate-50"
                }`}
              >
                About
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link
                href="/select-role"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-full border border-black text-black text-center text-xs font-bold hover:bg-slate-50 transition-all"
              >
                Log In
              </Link>
              <Link
                href="/select-role"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-full bg-[#0055F6] text-white text-center text-xs font-bold hover:bg-[#0047D4] transition-all shadow-sm"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Full-Width Edge-to-Edge Hero Section (No Boxed Card) */}
      <main
        id="home"
        className="relative w-full min-h-[520px] sm:min-h-[640px] lg:min-h-[760px] flex items-center overflow-hidden bg-white scroll-mt-20 border-b border-slate-100"
      >
        {/* Full-Screen 4K Master Background Image (Edge-to-Edge, Zero Pixel Drop) */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
          <Image
            src="/images/hero-corridor-4k.jpg"
            alt="Professionals Discussing in a Modern Office Corridor"
            fill
            priority
            unoptimized
            className="object-cover object-right sm:object-center"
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
          <div className="sm:hidden absolute inset-0 bg-white/85 backdrop-blur-[2px]" />
        </div>

        {/* Content Container (Left-Aligned over the frosted glass area) */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-16 py-12 sm:py-20 flex flex-col justify-center items-start text-left">
          <div className="max-w-xl lg:max-w-2xl space-y-3.5 sm:space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-[68px] font-black tracking-tight text-[#0055F6] uppercase leading-[1.08] break-words">
              COUNSEL CORE
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl font-medium text-slate-800 leading-snug">
              Connect legal professional and corporate
            </p>

            <div className="w-36 sm:w-64 h-[2px] bg-slate-400/80 my-2.5 sm:my-5" />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
              <Link
                href="/select-role"
                className="w-full sm:w-auto px-7 sm:px-9 py-3 sm:py-3.5 rounded-full border-2 border-[#0055F6] bg-white/90 text-[#0055F6] font-bold text-xs sm:text-[15px] hover:bg-[#0055F6] hover:text-white transition-all shadow-xs active:scale-[0.98] uppercase tracking-wider text-center"
              >
                GET START
              </Link>

              <Link
                href="/select-role"
                className="w-full sm:w-auto px-7 sm:px-9 py-3 sm:py-3.5 rounded-full bg-[#0055F6] text-white font-bold text-xs sm:text-[15px] hover:bg-[#0047D4] transition-all shadow-md shadow-blue-500/25 active:scale-[0.98] uppercase tracking-wider text-center"
              >
                SIGN UP
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* 1. FEATURES SECTION */}
      <section id="features" className="w-full bg-white py-20 px-6 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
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

          {/* 4 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  100% Verified Counsel
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium leading-relaxed">
                  Every legal advisor & CA passes strict Bar Council and ICAI credentials verification.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#0055F6]">
                Zero Risk Guarantee
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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
                100% Payment Security
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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
          </div>
        </div>
      </section>

      {/* 2. SOLUTIONS SECTION */}
      <section id="solutions" className="w-full bg-[#FAFCFF] py-20 px-6 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-2">
              Tailored Solutions
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
              One Network. Built for Both Sides.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 font-medium leading-relaxed">
              Designed specifically to serve enterprise corporate teams and certified legal/financial professionals.
            </p>
          </div>

          {/* Dual Solutions Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Corporate Side */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  For Corporates & Enterprises
                </span>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">
                  Instant Legal Capacity Without Full-Time Overhead
                </h3>
                <p className="text-sm text-slate-600 mt-3 font-medium leading-relaxed">
                  Hire top corporate attorneys, chartered accountants, and compliance officers on demand for contracts, filings, M&A, and regulatory audits.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Pre-vetted specialists in Corporate Law, MCA, GST & SEBI",
                    "Rapid 24–48 hour turnaround for contract reviews",
                    "Milestone-based escrow with zero surprise retainers",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/corporate"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0055F6] text-white text-sm font-bold hover:bg-[#0047D4] transition-all shadow-sm"
                >
                  Hire Corporate Counsel <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Legal Professional Side */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  For Legal & Financial Professionals
                </span>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">
                  High-Value Retainers & Direct Enterprise Deals
                </h3>
                <p className="text-sm text-slate-600 mt-3 font-medium leading-relaxed">
                  Monetize your expertise. Receive direct retainers from funded startups and enterprises with zero business development hassle.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Direct invites matching your exact practice and experience",
                    "Guaranteed escrow payouts deposited directly to bank",
                    "100% verified profile badge to win high-budget engagements",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0055F6] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  href="/onboarding/profile"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0055F6] text-white text-sm font-bold hover:bg-[#0047D4] transition-all shadow-sm"
                >
                  Join as Verified Counsel <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESOURCES SECTION */}
      <section id="resources" className="w-full bg-white py-20 px-6 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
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

          {/* 3 Resources Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Resource 1 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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

            {/* Resource 2 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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

            {/* Resource 3 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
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
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="w-full bg-[#FAFCFF] py-20 px-6 border-t border-slate-100 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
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

              {/* 3 Metrics Cards (Responsive 1-col on small mobile, 3-col on tablet/desktop) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2">
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">100%</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Verified Credentials</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">24 hrs</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Average Turnaround</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">₹4.5Cr+</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">Escrow Secured</div>
                </div>
              </div>
            </div>

            {/* Right Security & Trust Card (5 cols) - Pure White, Clean Border */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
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
                Counsel<span className="text-white/80">Core</span>
              </span>
              <p className="text-xs text-blue-100 mt-1 max-w-sm">Connecting Corporates with Legal & Business Experts</p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-xs font-semibold text-white/90">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
              <a href="#resources" className="hover:text-white transition-colors">Resources</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <Link href="/select-role" className="hover:underline transition-colors">Sign In</Link>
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
