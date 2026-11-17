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
} from "lucide-react";

export default function LandingPage() {
  const [activeSection, setActiveSection] = useState<
    "home" | "features" | "solutions" | "resources" | "about"
  >("home");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 80);

      const sections = [
        { id: "about", offsetTop: document.getElementById("about")?.offsetTop || Infinity },
        { id: "resources", offsetTop: document.getElementById("resources")?.offsetTop || Infinity },
        { id: "solutions", offsetTop: document.getElementById("solutions")?.offsetTop || Infinity },
        { id: "features", offsetTop: document.getElementById("features")?.offsetTop || Infinity },
        { id: "home", offsetTop: 0 },
      ];

      for (const section of sections) {
        if (scrollPosition + 200 >= section.offsetTop) {
          setActiveSection(section.id as any);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans relative selection:bg-[#0055F6] selection:text-white">
      {/* Sticky Top Navbar (appears smoothly when scrolling down past the hero) */}
      <header
        className={`fixed top-0 left-0 right-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 z-50 transition-all duration-300 ${
          isScrolled
            ? "translate-y-0 opacity-100 shadow-xs"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center select-none group">
            <span className="text-2xl sm:text-[26px] font-black tracking-tight text-black">
              Counsel<span className="text-[#0055F6]">Core</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-[14.5px] font-medium text-slate-800">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("home");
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
              onClick={() => setActiveSection("features")}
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
              onClick={() => setActiveSection("solutions")}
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
              onClick={() => setActiveSection("resources")}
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
              onClick={() => setActiveSection("about")}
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

          {/* Right CTA Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/select-role"
              className="px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-full border border-black text-black text-xs sm:text-[13.5px] font-semibold hover:bg-slate-50 transition-all shadow-none"
            >
              Log In
            </Link>
            <Link
              href="/select-role"
              className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-[#0055F6] text-white text-xs sm:text-[13.5px] font-semibold hover:bg-[#0047D4] transition-all flex items-center gap-1 sm:gap-1.5 shadow-sm shadow-blue-500/20"
            >
              <span>Get Started</span> <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Section with Exact New Design */}
      <main id="home" className="w-full relative z-10 scroll-mt-20">
        <div className="w-full max-w-[1440px] mx-auto px-0 sm:px-4 lg:px-8 pt-0 sm:pt-4 pb-6 sm:pb-12">
          <div className="relative w-full aspect-[1024/576] sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-xs border-0 sm:border border-slate-100 bg-white">
            <Image
              src="/images/landing-hero-new.jpg"
              alt="Counsel Core - Connect legal professional and corporate"
              fill
              priority
              unoptimized
              className="object-cover object-center select-none"
            />

            {/* Top Nav Clickable Overlays (matching exact coordinates in the image) */}
            <a
              href="#home"
              title="Home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("home");
              }}
              className="absolute left-[31%] top-[4%] w-[6%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />
            <a
              href="#features"
              title="Feature"
              onClick={() => setActiveSection("features")}
              className="absolute left-[39%] top-[4%] w-[8%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />
            <a
              href="#solutions"
              title="Solution"
              onClick={() => setActiveSection("solutions")}
              className="absolute left-[49%] top-[4%] w-[8.5%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />
            <a
              href="#resources"
              title="Resources"
              onClick={() => setActiveSection("resources")}
              className="absolute left-[60%] top-[4%] w-[9%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />
            <a
              href="#about"
              title="About"
              onClick={() => setActiveSection("about")}
              className="absolute left-[71%] top-[4%] w-[6.5%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />
            <Link
              href="/select-role"
              title="Sign Up"
              className="absolute left-[87%] top-[4%] w-[7%] h-[7%] cursor-pointer z-20 rounded-md hover:bg-white/10 transition-colors"
            />

            {/* Hero CTA Clickable Overlays */}
            {/* 1. GET START Button */}
            <Link
              href="/select-role"
              title="Get Started"
              className="absolute left-[7.2%] top-[45.2%] w-[13.2%] h-[7%] cursor-pointer z-20 rounded-full hover:ring-2 hover:ring-[#0055F6]/40 transition-all"
            />

            {/* 2. SIGN UP Button */}
            <Link
              href="/select-role"
              title="Sign Up"
              className="absolute left-[21.6%] top-[45.2%] w-[11.2%] h-[7%] cursor-pointer z-20 rounded-full hover:ring-2 hover:ring-white/40 transition-all"
            />
          </div>

          {/* Mobile Quick Action Buttons (Touch Friendly on Phones) */}
          <div className="flex sm:hidden items-center justify-center gap-3 px-4 mt-3">
            <Link
              href="/select-role"
              className="flex-1 py-2.5 px-4 text-center rounded-full border border-[#0055F6] text-[#0055F6] font-bold text-xs uppercase active:bg-blue-50"
            >
              Get Start
            </Link>
            <Link
              href="/select-role"
              className="flex-1 py-2.5 px-4 text-center rounded-full bg-[#0055F6] text-white font-bold text-xs uppercase active:bg-[#0047D4] shadow-xs"
            >
              Sign Up
            </Link>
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

              {/* 3 Metrics Cards (Pure White, Neutral Border) */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">100%</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">Verified Credentials</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">24 hrs</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">Average Turnaround</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0055F6]">₹4.5Cr+</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">Escrow Secured</div>
                </div>
              </div>
            </div>

            {/* Right Security & Trust Card (5 cols) - Pure White, Clean Border */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-8 sm:p-10 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
              <div>
                <Lock className="w-6 h-6 text-[#0055F6] mb-4" strokeWidth={1.8} />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Enterprise Security
                </span>
                <h3 className="text-2xl font-black text-slate-900 leading-snug">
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
      <div className="w-full relative h-[50px] sm:h-[70px] -mb-1 overflow-hidden pointer-events-none text-[#0055F6]">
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
      <footer className="w-full bg-[#0055F6] text-white pt-8 pb-10 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-white/20">
            <div>
              <span className="text-2xl font-black tracking-tight text-white">
                Counsel<span className="text-white/80">Core</span>
              </span>
              <p className="text-xs text-blue-100 mt-1">Connecting Corporates with Legal & Business Experts</p>
            </div>

            <div className="flex items-center gap-6 text-xs font-semibold text-white/90">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
              <a href="#resources" className="hover:text-white transition-colors">Resources</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <Link href="/select-role" className="hover:underline transition-colors">Sign In</Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100">
            <div>© 2026 CounselCore Inc. All rights reserved.</div>
            <div className="flex items-center gap-6">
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
