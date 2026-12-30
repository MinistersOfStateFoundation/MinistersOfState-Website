'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Search, ShieldCheck } from 'lucide-react';
import {
  CIVIC_CONCEPTS,
  CIVIC_SCHEMA_V1,
  buildRashtreeyaUri,
  type LocaleCode,
} from '@/data/site-data';

const LOCALES: { code: LocaleCode; label: string }[] = [
  { code: 'en', label: 'English (EN)' },
  { code: 'ml', label: 'മലയാളം (ML)' },
  { code: 'hi', label: 'हिन्दी (HI)' },
];

export function CivicCodexClient() {
  const [locale, setLocale] = useState<LocaleCode>('en');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CIVIC_CONCEPTS;
    return CIVIC_CONCEPTS.filter(
      (c) =>
        c.slug.toLowerCase().includes(q) ||
        c.constitutionalAnchor.toLowerCase().includes(q) ||
        c.titles.en.toLowerCase().includes(q) ||
        c.titles.ml.toLowerCase().includes(q) ||
        c.titles.hi.toLowerCase().includes(q) ||
        c.summary.en.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="gazette-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Codex Language">
          {LOCALES.map((loc) => {
            const active = loc.code === locale;
            return (
              <button
                key={loc.code}
                type="button"
                onClick={() => setLocale(loc.code)}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors"
                style={
                  active
                    ? {
                        background: 'var(--accent-emerald)',
                        color: 'var(--text-on-accent)',
                        borderColor: 'var(--accent-emerald)',
                      }
                    : {
                        background: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        borderColor: 'var(--border-strong)',
                      }
                }
              >
                {loc.label}
              </button>
            );
          })}
        </div>

        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-secondary)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Article, concept, or slug..."
            aria-label="Filter civic concepts"
            className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm"
            style={{
              background: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((concept) => {
          const deepLink = buildRashtreeyaUri(concept.slug, locale);
          return (
            <article key={concept.slug} className="gazette-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-ledger text-[11px]">
                  <span style={{ color: 'var(--accent-bronze)' }}>{concept.constitutionalAnchor}</span>
                  <span
                    className="px-2 py-0.5 rounded-full border"
                    style={{ borderColor: 'var(--accent-slate)', color: 'var(--accent-slate)' }}
                  >
                    [T] {CIVIC_SCHEMA_V1}
                  </span>
                </div>

                <h2 className="font-gazette text-xl font-bold indic-copy">
                  {concept.titles[locale]}
                </h2>

                <p className="text-sm indic-copy" style={{ color: 'var(--text-secondary)' }}>
                  {concept.summary[locale]}
                </p>
              </div>

              <div className="pt-3 border-t space-y-3" style={{ borderColor: 'var(--border-strong)' }}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-ledger" style={{ color: 'var(--text-secondary)' }}>
                    Sim hook: <code>{concept.gameSystem}</code>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {concept.primarySourceUrls.map((url) => (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline underline-offset-2"
                        style={{ color: 'var(--accent-slate)' }}
                      >
                        <span>{new URL(url).hostname}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-ledger text-[11px]"
                    style={{ color: 'var(--accent-emerald)' }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>One-Way Read-Only · 0 Write-Back</span>
                  </span>

                  <a
                    href={deepLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border"
                    style={{
                      borderColor: 'var(--accent-emerald)',
                      color: 'var(--accent-emerald)',
                      background: 'var(--bg-elevated)',
                    }}
                  >
                    <span>Open in Rashtreeya (Read-Only)</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
