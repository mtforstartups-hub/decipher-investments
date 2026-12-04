'use client';

import { useState } from 'react';
import { Printer, Copy, Check, Settings2 } from 'lucide-react';
import { openCookiePreferences } from '@/components/CookieConsent';

export function LegalActions({ showCookiePreferences }: { showCookiePreferences: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center gap-3 shrink-0">
      {showCookiePreferences && (
        <button
          type="button"
          onClick={openCookiePreferences}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-yellow text-navy hover:bg-yellow/90 text-sm font-bold transition-all shadow-md cursor-pointer"
          title="Manage Cookie Preferences"
        >
          <Settings2 className="w-4 h-4" />
          Cookie Preferences
        </button>
      )}

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all backdrop-blur-sm border border-white/15 cursor-pointer"
        title="Copy link to document"
      >
        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        {copied ? 'Link Copied' : 'Share'}
      </button>

      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all backdrop-blur-sm border border-white/15 cursor-pointer"
        title="Print document"
      >
        <Printer className="w-4 h-4" />
        Print
      </button>
    </div>
  );
}
