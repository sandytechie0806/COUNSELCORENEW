"use client";

import React, { useState, useRef, useEffect } from "react";
import { Phone, ChevronDown, Search } from "@/components/ui/Icons";
import { getAllDialCodes, getDialCodeForCountry, DialCodeOption } from "@/lib/locationData";

interface PhoneDialInputProps {
  phone: string;
  dialCode?: string;
  selectedCountry?: string;
  onChangePhone: (phone: string) => void;
  onChangeDialCode: (dialCode: string) => void;
  error?: string;
  isVerified?: boolean;
  onOpenVerify?: () => void;
}

export default function PhoneDialInput({
  phone,
  dialCode = "+91",
  selectedCountry = "India",
  onChangePhone,
  onChangeDialCode,
  error,
  isVerified = false,
  onOpenVerify,
}: PhoneDialInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dialCodes = getAllDialCodes();

  // Auto-sync dial code when selectedCountry changes
  useEffect(() => {
    if (selectedCountry) {
      const match = getDialCodeForCountry(selectedCountry);
      if (match && match.dialCode !== dialCode) {
        onChangeDialCode(match.dialCode);
      }
    }
  }, [selectedCountry]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentOption =
    dialCodes.find((d) => d.dialCode === dialCode) ||
    getDialCodeForCountry(selectedCountry);

  const filteredDialCodes = dialCodes.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.dialCode.includes(search) ||
      item.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full">
      <label className="block text-sm font-bold text-slate-800 mb-1.5">
        Mobile Number <span className="text-red-500">*</span>
      </label>
      <div className="relative flex items-center">
        {/* Dial Code Selector Button */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="h-[46px] px-3 bg-slate-50 border border-r-0 border-slate-200 rounded-l-2xl text-xs font-bold text-slate-800 flex items-center gap-1.5 hover:bg-slate-100 transition-colors shrink-0"
          >
            <span className="text-base">{currentOption.flag}</span>
            <span>{currentOption.dialCode}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Searchable Dial Code Dropdown */}
          {isOpen && (
            <div className="absolute left-0 top-full mt-1.5 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 space-y-1.5 animate-in fade-in slide-in-from-top-1">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search country or code..."
                  className="w-full pl-8 pr-2.5 py-1.5 bg-slate-50 rounded-xl text-xs border border-slate-200 focus:outline-none focus:border-[#0055F6]"
                  autoFocus
                />
              </div>

              <div className="max-h-48 overflow-y-auto divide-y divide-slate-50">
                {filteredDialCodes.slice(0, 40).map((item) => (
                  <button
                    key={`${item.code}-${item.dialCode}`}
                    type="button"
                    onClick={() => {
                      onChangeDialCode(item.dialCode);
                      setIsOpen(false);
                      setSearch("");
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between hover:bg-slate-100 transition-colors ${
                      item.dialCode === dialCode ? "bg-blue-50 text-[#0055F6] font-bold" : "text-slate-700 font-medium"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate pr-2">
                      <span>{item.flag}</span>
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="font-mono text-slate-500 shrink-0">{item.dialCode}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Phone Input */}
        <input
          type="tel"
          value={phone}
          onChange={(e) => onChangePhone(e.target.value.replace(/\D/g, ""))}
          placeholder={dialCode === "+91" ? "10-digit mobile number" : "Mobile / phone number"}
          className={`w-full min-h-[46px] px-3.5 pr-20 bg-white rounded-r-2xl border text-sm focus:outline-none transition-all ${
            error
              ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
              : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
          }`}
        />

        {/* Verification Status / Button */}
        {onOpenVerify && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            {isVerified ? (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                Verified
              </span>
            ) : (
              <button
                type="button"
                onClick={onOpenVerify}
                className="text-xs font-bold text-[#0055F6] hover:bg-blue-50 px-2 py-0.5 rounded-lg transition-colors"
              >
                Verify
              </button>
            )}
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>}
    </div>
  );
}
