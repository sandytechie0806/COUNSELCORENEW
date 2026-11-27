"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ProfessionalRole,
  PROFESSIONAL_ROLES,
} from "@/lib/types/profile";
import { Search, ChevronDown, Check, Briefcase, X } from "@/components/ui/Icons";

interface SearchableRoleSelectProps {
  value: ProfessionalRole | "";
  onChange: (role: ProfessionalRole) => void;
  error?: string;
  disabled?: boolean;
}

export default function SearchableRoleSelect({
  value,
  onChange,
  error,
  disabled = false,
}: SearchableRoleSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [isOpen]);

  const filteredRoles = PROFESSIONAL_ROLES.filter((role) => {
    const q = searchQuery.toLowerCase();
    return (
      role.label.toLowerCase().includes(q) ||
      role.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-bold text-slate-800 mb-1.5">
        Select Your Professional Role <span className="text-red-500">*</span>
      </label>

      {/* Simple, Standard Input Trigger Button matching other inputs */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between pl-10 pr-4 py-3 bg-white rounded-2xl border text-left text-sm transition-all relative ${
          error
            ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
            : isOpen
            ? "border-[#0055F6] ring-4 ring-[#0055F6]/10"
            : "border-slate-200 hover:border-slate-300"
        } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
      >
        <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        
        <span className={value ? "font-semibold text-slate-900 truncate" : "text-slate-400 truncate"}>
          {value || "Select your professional role..."}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 ml-2 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#0055F6]" : ""
          }`}
        />
      </button>

      {/* Searchable Dropdown Popup */}
      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          {/* Simple Search Input */}
          <div className="p-2.5 border-b border-slate-100 bg-slate-50/80">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role (e.g. Advocate, CA, CS...)"
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0055F6] font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Simple Role List */}
          <div className="max-h-60 overflow-y-auto overscroll-contain p-1.5 space-y-0.5">
            {filteredRoles.length === 0 ? (
              <div className="py-4 text-center text-xs text-slate-400">
                No matching role found
              </div>
            ) : (
              filteredRoles.map((roleOpt) => {
                const isSelected = value === roleOpt.id;

                return (
                  <div
                    key={roleOpt.id}
                    onClick={() => {
                      onChange(roleOpt.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-blue-50 text-[#0055F6] font-bold"
                        : "text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="truncate">{roleOpt.label}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({roleOpt.category})
                      </span>
                    </div>

                    {isSelected && (
                      <Check className="w-4 h-4 text-[#0055F6] shrink-0" />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>
      )}
    </div>
  );
}
