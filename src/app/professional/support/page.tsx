"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  FileQuestion,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
} from "@/components/ui/Icons";
import { useToast } from "@/components/common/Toast";
import { useSimulatedLoading, useAsyncAction } from "@/hooks/useLoading";
import { ProfessionalSupportSkeleton } from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function ProfessionalSupportPage() {
  const { showToast } = useToast();
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketCategory, setTicketCategory] = useState("Verification");
  const [ticketMessage, setTicketMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const isPageLoading = useSimulatedLoading("professional-support");

  const { run: runTicketSubmit, pending: isSubmitting } = useAsyncAction(
    async () => {
      setSubmitted(true);
      showToast("Support ticket submitted! Reference: #CC-SUP-8492");
      setTimeout(() => {
        setTicketSubject("");
        setTicketMessage("");
        setSubmitted(false);
      }, 4000);
    }
  );

  const faqs = [
    {
      q: "How long does document verification take?",
      a: "Our compliance and verification team typically reviews identity and professional registration documents within 24 to 48 business hours.",
    },
    {
      q: "How are project milestone payments transferred?",
      a: "Payments are held in escrow once corporate agreements are signed. When milestones are approved, payouts are automatically released to your connected bank account.",
    },
    {
      q: "Can I apply to multiple corporate projects simultaneously?",
      a: "Yes! There are no restrictions on how many proposals you can submit. Corporates can review your proposal, schedule an interview, or directly accept your quote.",
    },
    {
      q: "What should I do if my verification document is rejected?",
      a: "You can view the rejection reason in the Verification portal, re-upload a clearer PDF or scan, and resubmit for immediate re-verification.",
    },
  ];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) return;
    void runTicketSubmit();
  };

  if (isPageLoading) {
    return <ProfessionalSupportSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Support Center
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
          Need help with verification, agreements, or payouts? We&apos;re here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Side: Create a Ticket */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-5 h-5 text-[#0055F6]" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Submit a Support Ticket</h2>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mb-6">
            Our dedicated expert support team responds within 2 hours.
          </p>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-base font-bold text-emerald-900">Ticket Submitted Successfully!</h3>
              <p className="text-xs font-semibold text-emerald-700">
                Ticket Reference: #CC-SUP-8492. Check your registered email for updates.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 mb-1.5 block">
                  Category
                </label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-[#0055F6] outline-none"
                >
                  <option value="Verification">Document Verification & Status</option>
                  <option value="Billing">Billing, Payouts & Escrow</option>
                  <option value="Agreements">Project Agreements & Contracts</option>
                  <option value="Account">Profile & Account Settings</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 mb-1.5 block">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Query regarding CA COP certificate verification"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 mb-1.5 block">
                  Message Description
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your issue or query in detail..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-[#0055F6] outline-none"
                ></textarea>
              </div>

              <ActionButton
                type="submit"
                pending={isSubmitting}
                pendingLabel="Submitting..."
                className="w-full py-3 rounded-full bg-[#0055F6] text-white text-sm font-bold hover:bg-[#0047D4] transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 disabled:opacity-80"
              >
                <Send className="w-4 h-4" /> Submit Ticket
              </ActionButton>
            </form>
          )}
        </div>

        {/* Right Side: FAQs & Direct Contact */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Contact Info */}
          <div className="bg-slate-900 text-white rounded-2xl p-7 border border-slate-800 shadow-xs">
            <h3 className="text-base font-bold mb-1">Direct Priority Assistance</h3>
            <p className="text-xs text-slate-400 font-medium mb-4">
              Available Monday - Saturday, 9:00 AM - 7:00 PM IST
            </p>

            <div className="space-y-3 text-sm font-semibold">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.8} />
                <span className="text-slate-200">support@counselcore.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.8} />
                <span className="text-slate-200">+91 800 234 5678</span>
              </div>
            </div>
          </div>

          {/* FAQs List */}
          <div className="bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-[#0055F6]" /> Frequently Asked Questions
            </h3>

            <div className="divide-y divide-slate-100">
              {faqs.map((faq, i) => (
                <div key={i} className="py-3">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full flex items-center justify-between text-left text-xs font-bold text-slate-800 gap-2 hover:text-[#0055F6] transition-colors"
                  >
                    <span>{faq.q}</span>
                    {expandedFaq === i ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                    )}
                  </button>
                  {expandedFaq === i && (
                    <p className="mt-2 text-xs font-medium text-slate-500 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

