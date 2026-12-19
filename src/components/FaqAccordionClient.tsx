"use client";

import React, { useState } from "react";
import { ChevronDown, Search, HelpCircle } from "lucide-react";
import type { FaqItem } from "@/db/schema";

const CATEGORY_ORDER = [
  "All Categories",
  "About the NGO",
  "Programmes and Campaigns",
  "Internships and Volunteering",
  "Donations",
  "General",
];

export default function FaqAccordionClient({ faqs }: { faqs: FaqItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<number, boolean>>({
    [faqs[0]?.id ?? 1]: true,
  });

  const toggleItem = (id: number) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = faqs.filter((item) => {
    const matchesCat =
      activeCategory === "All Categories" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  // Group filtered FAQs by category for clean structured presentation
  const grouped = filtered.reduce<Record<string, FaqItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div>
      {/* Search + Category Filter Controls */}
      <div className="mb-10 space-y-5">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions about Advocate of JSD Council, internships, donations..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0b1f4d]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#0b1f4d] text-[#f5d98e]"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Accordions */}
      {Object.keys(grouped).length === 0 ? (
        <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-10 text-center">
          <HelpCircle className="w-8 h-8 text-[#b8861b] mx-auto mb-2" />
          <p className="text-base font-serif font-bold text-[#0b1f4d]">
            No matching questions found.
          </p>
          <p className="text-sm text-slate-600 mt-1">
            Try clearing your search or selecting &ldquo;All Categories&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h2 className="text-xl font-serif font-bold text-[#0b1f4d] mb-4 pb-2 border-b-2 border-[#d4a024]/40">
                {category}
              </h2>
              <div className="space-y-3">
                {items.map((item) => {
                  const isOpen = Boolean(openIds[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#0b1f4d]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#b8861b] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
