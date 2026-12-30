'use client';

import Image from 'next/image';
import { useState } from 'react';
import { VERIFIED_SCREENSHOTS } from '@/data/site-data';

export function ScreenshotGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = VERIFIED_SCREENSHOTS[activeIndex] ?? VERIFIED_SCREENSHOTS[0];

  return (
    <div className="gazette-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span
            className="font-ledger text-xs uppercase tracking-wider"
            style={{ color: 'var(--accent-bronze)' }}
          >
            Live Apple Silicon Metal GPU Captures · 109.55 FPS · 0 Missing Glyphs
          </span>
          <h3 className="font-gazette text-xl font-bold mt-0.5">{current.title}</h3>
        </div>
        <div className="flex items-center gap-2 font-ledger text-xs">
          <span
            className="px-2.5 py-1 rounded-full border"
            style={{ borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' }}
          >
            {current.screenCode}
          </span>
          <span
            className="px-2.5 py-1 rounded-full border"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-secondary)' }}
          >
            {current.localeBadge} · {current.themeBadge}
          </span>
        </div>
      </div>

      <div
        className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border"
        style={{ borderColor: 'var(--border-strong)', background: '#0b0f0e' }}
      >
        <Image
          src={current.file}
          alt={current.title}
          fill
          className="object-contain"
          sizes="(max-width: 1280px) 100vw, 1120px"
          priority={activeIndex === 0}
        />
      </div>

      <p className="text-sm mt-3 mb-4" style={{ color: 'var(--text-secondary)' }}>
        {current.caption}
      </p>

      <div
        role="tablist"
        aria-label="Verified Game Screenshots"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
      >
        {VERIFIED_SCREENSHOTS.map((shot, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIndex(idx)}
              className="text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer"
              style={
                selected
                  ? {
                      background: 'var(--accent-emerald)',
                      color: 'var(--text-on-accent)',
                      borderColor: 'var(--accent-emerald)',
                    }
                  : {
                      background: 'var(--bg-elevated)',
                      color: 'var(--text-secondary)',
                      borderColor: 'var(--border-strong)',
                    }
              }
            >
              <div className="font-ledger font-semibold">{shot.screenCode}</div>
              <div className="truncate opacity-90">{shot.localeBadge}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
