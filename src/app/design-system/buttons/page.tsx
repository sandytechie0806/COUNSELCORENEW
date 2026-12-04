"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2, ArrowRight, Download, Filter } from "lucide-react";
import Button from "@/components/ui/Button";
import ActionButton from "@/components/ui/ActionButton";

export default function ButtonDesignSystemPreviewPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleSimulatedSubmit = () => {
    setIsLoading(true);
    setClickCount((prev) => prev + 1);
    setTimeout(() => setIsLoading(false), 1200);
  };

  return (
    <main className="min-h-screen bg-[#F5F7FA] py-10 px-4 sm:px-8 text-slate-900">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              CounselCore Button Design System
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Standardized sizes, pill vs rounded shapes, variants, focus rings, disabled &amp; loading states.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="md" shape="pill" leftIcon={<Filter />}>
              Filter
            </Button>
            <Button
              variant="primary"
              size="md"
              shape="pill"
              leftIcon={<Plus />}
              onClick={() => setClickCount((prev) => prev + 1)}
            >
              Post Requirement
            </Button>
          </div>
        </header>

        {/* 1. Variants */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">1. Variants (Medium, Rounded Rectangle)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Used inside cards, tables, and modals (`shape=&quot;rounded&quot;`).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="destructive" leftIcon={<Trash2 />}>
              Destructive
            </Button>
            <Button variant="destructive-outline" leftIcon={<Trash2 />}>
              Decline
            </Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </section>

        {/* 2. Pill Shape for Main Page Actions */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">2. Main Page Action Buttons (Pill Shape)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Used for top-level page headers, hero CTAs, and primary form submissions (`shape=&quot;pill&quot;`).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" shape="pill" leftIcon={<Save />}>
              Save Changes
            </Button>
            <Button variant="outline" size="lg" shape="pill" leftIcon={<Download />}>
              Export Report
            </Button>
            <Button variant="secondary" size="md" shape="pill" rightIcon={<ArrowRight />}>
              Continue
            </Button>
            <Button variant="ghost" size="md" shape="pill">
              Cancel
            </Button>
          </div>
        </section>

        {/* 3. Sizes */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">3. Standardized Sizes (Small, Medium, Large)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              `sm` (min 36px), `md` (min 40px), `lg` (min 44px) with consistent icon sizing &amp; gaps.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="sm" leftIcon={<Plus />}>
              Small (sm)
            </Button>
            <Button variant="primary" size="md" leftIcon={<Plus />}>
              Medium (md)
            </Button>
            <Button variant="primary" size="lg" leftIcon={<Plus />}>
              Large (lg)
            </Button>
          </div>
        </section>

        {/* 4. Interactive States: Loading, Disabled, Keyboard Focus */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              4. Disabled, Loading (`ActionButton`) &amp; Focus States
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Interactive clicks recorded: <span className="font-bold text-slate-900">{clickCount}</span>. Tab through buttons to verify focus rings.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton
              variant="primary"
              size="md"
              shape="pill"
              pending={isLoading}
              pendingLabel="Saving..."
              leftIcon={<Save />}
              onClick={handleSimulatedSubmit}
            >
              Test Loading State
            </ActionButton>
            <Button variant="primary" disabled>
              Disabled Primary
            </Button>
            <Button variant="outline" disabled>
              Disabled Outline
            </Button>
            <Button variant="destructive" disabled>
              Disabled Destructive
            </Button>
          </div>
        </section>

        {/* 5. Sample Card & Modal Footer Layout */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Sample Card Actions</h3>
              <p className="text-xs text-slate-500 mt-1">
                Consistent `sm` + `rounded` buttons for inline card and table rows.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
              <Button variant="primary" size="sm">
                View Profile
              </Button>
              <Button variant="outline" size="sm">
                Shortlist
              </Button>
              <Button variant="destructive-outline" size="sm">
                Decline
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Sample Modal Footer</h3>
              <p className="text-xs text-slate-500 mt-1">
                Consistent `md` + `rounded` buttons for modal confirmations.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button variant="ghost" size="md">
                Cancel
              </Button>
              <Button variant="outline" size="md">
                Save Draft
              </Button>
              <Button variant="primary" size="md">
                Confirm &amp; Submit
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
