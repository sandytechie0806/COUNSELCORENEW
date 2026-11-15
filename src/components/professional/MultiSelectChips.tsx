"use client";

import React, { useState } from "react";
import { Plus, X, Check } from "lucide-react";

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
  presetSuggestions = [],
  placeholder = "Type and press Enter...",
  error,
  helperText,
  min = 1,
  max = 10,
}: MultiSelectChipsProps) {
  const [customInput, setCustomInput] = useState("");

  const handleAdd = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    if (selected.includes(trimmed)) return;
    if (selected.length >= max) return;
    onChange([...selected, trimmed]);
    setCustomInput("");
  };

  const handleRemove = (item: string) => {
    onChange(selected.filter((i) => i !== item));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAdd(customInput);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-bold text-slate-800">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {selected.length > 0 && (
          <span className="text-[11px] font-semibold text-slate-400">
            {selected.length} / {max}
          </span>
        )}
      </div>

      {/* Unified Compact Input Container */}
      <div
        className={`w-full min-h-[46px] p-2 bg-white rounded-2xl border text-sm flex flex-wrap items-center gap-1.5 transition-all ${
          error
            ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
            : "border-slate-200 focus-within:border-[#0055F6] focus-within:ring-4 focus-within:ring-[#0055F6]/10"
        }`}
      >
        {/* Selected Chips */}
        {selected.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-[#0055F6] border border-blue-200/80 rounded-xl text-xs font-bold shrink-0 animate-in fade-in"
          >
            <span>{item}</span>
            <button
              type="button"
              onClick={() => handleRemove(item)}
              className="w-3.5 h-3.5 rounded-full hover:bg-blue-200/50 flex items-center justify-center text-blue-600"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {/* Inline Input Field */}
        {selected.length < max && (
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (customInput.trim()) handleAdd(customInput);
            }}
            placeholder={selected.length === 0 ? placeholder : "Add more..."}
            className="flex-1 min-w-[120px] bg-transparent text-xs py-1 px-1.5 focus:outline-none placeholder:text-slate-400 font-medium text-slate-800"
          />
        )}
      </div>

      {/* Quick Suggestion Pills (1-Click Toggle) */}
      {presetSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {presetSuggestions.map((suggestion) => {
            const isAdded = selected.includes(suggestion);
            return (
              <button
                key={suggestion}
                type="button"
                onClick={() => (isAdded ? handleRemove(suggestion) : handleAdd(suggestion))}
                className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 font-semibold ${
                  isAdded
                    ? "bg-[#0055F6] text-white border-[#0055F6] shadow-2xs"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6] hover:bg-white"
                }`}
              >
                {isAdded ? (
                  <Check className="w-2.5 h-2.5 text-white" />
                ) : (
                  <Plus className="w-2.5 h-2.5 text-slate-400" />
                )}
                <span>{suggestion}</span>
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-1 font-medium">{error}</p>
      )}
    </div>
  );
}
