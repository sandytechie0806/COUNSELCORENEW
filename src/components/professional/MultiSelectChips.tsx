"use client";

import React, { useState, useRef, useEffect } from "react";
import { Plus, X, Check, ChevronDown, Search } from "@/components/ui/Icons";

export const MASTER_PRACTICE_AREAS = [
  "Corporate Law",
  "Commercial Contracts & Redlining",
  "Mergers & Acquisitions (M&A)",
  "Direct Taxation & IT Appeals",
  "GST Advisory & Compliance",
  "Statutory Audit & Assurance",
  "Internal Audit & Internal Controls",
  "ROC Filings & Secretarial Audit",
  "SEBI Regulations & LODR Compliance",
  "Intellectual Property & Trademarks",
  "Patent Prosecution & Drafting",
  "NCLT & Insolvency Proceedings (IBC)",
  "Labour & Employment Law",
  "Banking & Project Finance",
  "Real Estate & Conveyancing",
  "Commercial Arbitration & Dispute Resolution",
  "White Collar Crime & Anti-Corruption",
  "Competition & Antitrust Law",
  "Environmental Law & ESG Compliance",
  "FEMA & Cross-Border Structuring",
  "Transfer Pricing & International Tax",
  "Tax Litigation & Appellate Advocacy",
  "Legal Due Diligence",
  "Corporate Governance & Board Advisory",
  "Valuation Advisory under Companies Act & IBC",
  "Forensic Audit & Fraud Investigation",
  "Data Privacy, DPDP Act & GDPR",
  "Venture Capital & Private Equity Deals",
  "Contract Drafting & Vendor Retainers",
  "Startup Structuring & ESOP Design",
  "Customs, Tariffs & Foreign Trade",
  "Joint Ventures & Shareholder Agreements",
  "Appellate Advocacy & High Court Matters",
  "MSME Compliance & Dispute Resolution",
  "Consumer Protection & Product Liability",
  "Cyber Law, Fintech & Digital Lending",
  "Maritime & Shipping Law",
  "Insurance Regulatory Law (IRDAI)",
  "Infrastructure & Renewable Energy Projects",
  "Shareholder Dispute Settlement",
  "POSH Act Compliance & Internal Committee",
  "Public Procurement & Government Tenders",
];

interface MultiSelectChipsProps {
  label: string;
  required?: boolean;
  selected: string[];
  onChange: (items: string[]) => void;
  presetSuggestions?: string[];
  placeholder?: string;
  error?: string;
  helperText?: string;
  min?: number;
  max?: number;
}

export default function MultiSelectChips({
  label,
  required,
  selected = [],
  onChange,
  presetSuggestions = MASTER_PRACTICE_AREAS,
  placeholder = "Search or type to add...",
  error,
  helperText,
  max = 25,
}: MultiSelectChipsProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const pool = presetSuggestions.length > 0 ? presetSuggestions : MASTER_PRACTICE_AREAS;

  const filteredOptions = pool.filter(
    (item) =>
      !selected.includes(item) &&
      item.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleAdd = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    if (selected.includes(trimmed)) return;
    if (selected.length >= max) return;
    onChange([...selected, trimmed]);
    setQuery("");
  };

  const handleRemove = (item: string) => {
    onChange(selected.filter((i) => i !== item));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (query.trim()) {
        handleAdd(query);
      } else if (filteredOptions.length > 0) {
        handleAdd(filteredOptions[0]);
      }
    } else if (e.key === "Backspace" && !query && selected.length > 0) {
      handleRemove(selected[selected.length - 1]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="w-full relative">
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-bold text-slate-800">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {selected.length > 0 && (
          <span className="text-xs font-semibold text-slate-500">
            {selected.length} / {max} selected
          </span>
        )}
      </div>

      {/* Searchable Combobox Container */}
      <div
        onClick={() => {
          inputRef.current?.focus();
          setIsOpen(true);
        }}
        className={`w-full min-h-[48px] p-2 bg-white rounded-2xl border text-sm flex flex-wrap items-center gap-1.5 transition-all cursor-text ${
          error
            ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
            : isOpen
            ? "border-[#0055F6] ring-4 ring-[#0055F6]/10"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        {/* Selected Chips: Shown ONLY ONCE right inside the field */}
        {selected.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#0055F6] border border-blue-200/90 rounded-xl text-xs font-bold shrink-0 animate-in fade-in"
          >
            <span>{item}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(item);
              }}
              className="w-4 h-4 rounded-full hover:bg-blue-200/60 flex items-center justify-center text-[#0055F6]"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {/* Input */}
        {selected.length < max && (
          <div className="flex-1 min-w-[140px] flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              placeholder={selected.length === 0 ? placeholder : "Type or choose more..."}
              className="w-full bg-transparent text-xs sm:text-sm py-1 px-1.5 focus:outline-none placeholder:text-slate-400 font-medium text-slate-800"
            />
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className="text-slate-400 hover:text-slate-600 p-1"
        >
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Helper text if any */}
      {helperText && !error && (
        <p className="text-xs text-slate-500 mt-1">{helperText}</p>
      )}

      {/* Error message */}
      {error && (
        <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>
      )}

      {/* Dropdown Options Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 max-h-60 overflow-y-auto p-1.5 divide-y divide-slate-50 animate-in fade-in slide-in-from-top-1 duration-150">
          {query.trim() && !pool.some((p) => p.toLowerCase() === query.trim().toLowerCase()) && (
            <button
              type="button"
              onClick={() => handleAdd(query)}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[#0055F6] bg-blue-50/70 hover:bg-blue-100/70 flex items-center gap-2 mb-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add custom tag &quot;<strong>{query.trim()}</strong>&quot;</span>
            </button>
          )}

          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleAdd(option)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-between transition-colors"
              >
                <span>{option}</span>
                <Plus className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ))
          ) : (
            !query.trim() && (
              <p className="p-3 text-xs text-slate-500 text-center">
                All suggestions selected. You can also type custom specializations.
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}
