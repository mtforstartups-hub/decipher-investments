'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import type { Heading } from '@/data/legal';

export function LegalTableOfContents({ headings }: { headings: Heading[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const filteredHeadings = useMemo(() => {
    if (!searchQuery.trim()) return headings;
    const q = searchQuery.toLowerCase();
    return headings.filter((h) => h.text.toLowerCase().includes(q));
  }, [headings, searchQuery]);

  return (
    <div className="flex-1 min-h-0 flex flex-col p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-xs">
      {/* Search in document */}
      <div className="relative mb-3 shrink-0">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search terms or sections..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy text-slate-800 placeholder:text-slate-400"
        />
      </div>

      {/* Header Row + Mobile Toggle */}
      <div className="flex items-center justify-between shrink-0">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Table of Contents ({filteredHeadings.length})
        </h3>
        <button
          type="button"
          onClick={() => setMobileTocOpen(!mobileTocOpen)}
          className="lg:hidden p-1 text-slate-500 hover:text-navy flex items-center gap-1 text-xs font-semibold cursor-pointer"
        >
          {mobileTocOpen ? 'Hide' : 'Show'}
          {mobileTocOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav list - Collapsible on mobile, always visible on lg */}
      <nav
        className={`flex-1 min-h-0 overflow-y-auto pr-1 space-y-1 scrollbar-thin transition-all ${
          mobileTocOpen ? 'block max-h-64 mt-3 pt-2 border-t border-slate-200' : 'hidden lg:block lg:mt-3'
        }`}
      >
        {filteredHeadings.map((h, i) => (
          <a
            key={h.id || i}
            href={`#${h.id}`}
            onClick={() => setMobileTocOpen(false)}
            className={`block py-1.5 px-3 rounded-lg text-xs md:text-sm transition-colors ${
              h.level === 1
                ? 'font-bold text-navy bg-slate-200/60'
                : h.level === 2
                ? 'font-medium text-slate-700 hover:text-navy hover:bg-slate-200/40 pl-4'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/30 pl-7 text-xs'
            }`}
          >
            {h.text}
          </a>
        ))}

        {filteredHeadings.length === 0 && (
          <p className="text-xs text-slate-400 py-4 text-center">
            No matching sections found.
          </p>
        )}
      </nav>
    </div>
  );
}
