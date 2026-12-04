import Link from 'next/link';
import { FileText, Shield, Clock, ChevronRight, HelpCircle, ExternalLink } from 'lucide-react';
import { legalDocuments, legalDocSlugs, getLegalDocument } from '@/data/legal';
import { LegalActions } from '@/components/LegalActions';
import { LegalTableOfContents } from '@/components/LegalTableOfContents';
import { CopyrightYear } from '@/components/CopyrightYear';

export function LegalDocumentView({ slug }: { slug: string }) {
  const doc = getLegalDocument(slug) || legalDocuments['privacy-policy'];

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* HERO BANNER */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-gradient-to-b from-slate-900 to-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow/20 text-yellow border border-yellow/30 text-xs font-semibold uppercase tracking-wider mb-6">
                <Shield className="w-3.5 h-3.5" />
                Legal & Governance
              </div>

              <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-4 text-white">
                {doc.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 font-medium">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow" />
                  Effective Date: {doc.effectiveDate}
                </span>
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-yellow" />
                  Source: {doc.filename}
                </span>
              </div>
            </div>

            <LegalActions showCookiePreferences={doc.id === 'cookies-tracking-policy'} />
          </div>

          {/* DOCUMENT TABS */}
          <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-white/10">
            {legalDocSlugs.map((item) => {
              const isActive =
                item.path === `/legal/${slug}` ||
                (slug === 'privacy-policy' && item.path === '/privacy') ||
                (slug === 'tos' && item.path === '/terms') ||
                (slug === 'cookies-tracking-policy' && item.path === '/cookies');

              return (
                <Link
                  key={item.id}
                  href={item.path}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-yellow text-navy shadow-md font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTENT & NAVIGATION GRID */}
      <section className="py-16 md:py-24 bg-white">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* SIDEBAR NAVIGATION */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] flex flex-col gap-4 mb-8 lg:mb-0">
              <LegalTableOfContents headings={doc.headings} />

              {/* QUICK ASSISTANCE BOX (Desktop) */}
              <div className="hidden lg:block shrink-0 p-5 rounded-2xl bg-navy text-white space-y-3">
                <div className="flex items-center gap-2.5 text-yellow">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <h4 className="font-bold text-xs uppercase tracking-wider">Have Questions?</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  For legal inquiries or clarifications regarding these terms, contact our compliance team.
                </p>
                <a
                  href="mailto:connect@decipherinvestments.com"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-yellow hover:underline"
                >
                  connect@decipherinvestments.com
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </aside>

            {/* MAIN DOCUMENT BODY */}
            <div className="lg:col-span-8 bg-white">
              <article
                className="legal-prose max-w-none"
                dangerouslySetInnerHTML={{ __html: doc.html }}
              />

              {/* QUICK ASSISTANCE BOX (Mobile - at end of contents) */}
              <div className="lg:hidden mt-12 p-6 rounded-2xl bg-navy text-white space-y-3">
                <div className="flex items-center gap-2.5 text-yellow">
                  <HelpCircle className="w-5 h-5 shrink-0" />
                  <h4 className="font-bold text-xs uppercase tracking-wider">Have Questions?</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  For legal inquiries or clarifications regarding these terms, contact our compliance team.
                </p>
                <a
                  href="mailto:connect@decipherinvestments.com"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-yellow hover:underline"
                >
                  connect@decipherinvestments.com
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* FOOTER NOTICE */}
              <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-500">
                <p>© <CopyrightYear /> Decipher Investment Advisors LLP. All rights reserved.</p>
                <Link href="/contact" className="font-semibold text-navy hover:text-yellow transition-colors flex items-center gap-1">
                  Contact Legal Department <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
