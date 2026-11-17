import Link from "next/link";
import { ArrowLeft, Building2, Briefcase, ArrowRight } from "lucide-react";

export default function CorporatePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Navbar */}
      <header className="w-full px-4 sm:px-12 lg:px-16 py-4 sm:py-5 bg-white border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center select-none">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-black">
            Counsel<span className="text-[#0055F6]">Core</span>
          </span>
        </Link>
        <Link
          href="/select-role"
          className="text-xs font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Role Selection</span>
        </Link>
      </header>

      {/* Main Under Development Notice Card */}
      <main className="w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex flex-col justify-center items-center text-center">
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-slate-200/90 shadow-2xs flex flex-col items-center">
          <Building2 className="w-12 h-12 text-[#0055F6] mb-4" strokeWidth={1.8} />

          <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6] mb-3">
            Corporate Enterprise Portal
          </p>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
            Portal Under Development
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-medium">
            Corporate Portal is currently under development. Please visit the Professional Portal for now.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
            {/* Back button returns to Select Role page */}
            <Link
              href="/select-role"
              className="w-full sm:flex-1 py-3 px-5 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Select Role</span>
            </Link>

            {/* Link to Professional Portal */}
            <Link
              href="/onboarding/profile"
              className="w-full sm:flex-1 py-3 px-5 rounded-2xl bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white font-bold text-xs transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <span>Visit Professional Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs text-slate-400 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}
