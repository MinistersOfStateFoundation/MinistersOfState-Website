'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Download, Layers, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import type { ReactNode } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', icon: ShieldCheck },
  { href: '/civic-codex', label: 'Civic Codex', icon: BookOpen },
  { href: '/modding', label: 'Modding SDK', icon: Layers },
  { href: '/downloads', label: 'Downloads', icon: Download },
];

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md"
        style={{ background: 'var(--accent-emerald)', color: 'var(--text-on-accent)' }}
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          background: 'var(--bg-surface-glass)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/MinisterOfState.svg"
              alt="Ministers of State Parliamentary Seal"
              width={32}
              height={32}
              priority
            />
            <div className="flex flex-col leading-tight">
              <span className="font-gazette text-base sm:text-lg font-bold tracking-tight">
                Ministers of State
              </span>
              <span
                className="font-ledger text-[10px] uppercase tracking-wider"
                style={{ color: 'var(--accent-bronze)' }}
              >
                Republic of Samyukta · v0.2.0
              </span>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={
                    active
                      ? {
                          background: 'var(--accent-emerald)',
                          color: 'var(--text-on-accent)',
                        }
                      : {
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Gazette Parchment Light Mode'
                  : 'Switch to Cabinet Obsidian Dark Mode'
              }
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--border-strong)',
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
              }}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" style={{ color: 'var(--accent-bronze)' }} />
                  <span className="hidden sm:inline">Parchment</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" style={{ color: 'var(--accent-slate)' }} />
                  <span className="hidden sm:inline">Obsidian</span>
                </>
              )}
            </button>

            <Link
              href="/downloads"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                background: 'var(--accent-emerald)',
                color: 'var(--text-on-accent)',
              }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Get the Game</span>
            </Link>
          </div>
        </div>

        <nav
          aria-label="Mobile Navigation"
          className="flex md:hidden items-center gap-1 overflow-x-auto px-4 pb-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 px-3 py-1.5 rounded-md text-xs font-medium"
                style={
                  active
                    ? { background: 'var(--accent-emerald)', color: 'var(--text-on-accent)' }
                    : { color: 'var(--text-secondary)', background: 'var(--bg-elevated)' }
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main id="main-content" className="flex-1 flex flex-col">
        {children}
      </main>

      <footer
        className="border-t mt-16"
        style={{
          background: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <div className="font-gazette font-bold text-base mb-2">
              Ministers of State · Innvt Ecosystem
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              100% Pure-Rust Bevy 0.20.1 parliamentary governance simulation powered by
              in-process Ava Core &amp; MemKernel (U &gt; T &gt; A). Publishing natively on Steam,
              Apple App Store, Google Play Store, and Standalone — strictly non-partisan,
              offline-first, and open-source under Apache-2.0.
            </p>
          </div>
          <div>
            <div
              className="font-ledger text-xs uppercase tracking-wider mb-2"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Constitutional &amp; Security Guarantees
            </div>
            <ul className="space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
              <li>Zero Telemetry · Data Not Collected</li>
              <li>#![forbid(unsafe_code)] · 583 Audited Crates (0 Copyleft)</li>
              <li>One-Way Read-Only Rashtreeya Civic Codex Firewall</li>
              <li>NSA CNSA 2.0 Post-Quantum TLS 1.3 &amp; Signed Releases</li>
            </ul>
          </div>
          <div className="md:text-right flex flex-col justify-between gap-3">
            <div className="flex md:justify-end flex-wrap gap-3 text-xs font-medium">
              <Link href="/" style={{ color: 'var(--text-secondary)' }}>
                Overview
              </Link>
              <Link href="/civic-codex" style={{ color: 'var(--text-secondary)' }}>
                Civic Codex
              </Link>
              <Link href="/modding" style={{ color: 'var(--text-secondary)' }}>
                Modding SDK
              </Link>
              <Link href="/downloads" style={{ color: 'var(--accent-emerald)' }}>
                Downloads
              </Link>
            </div>
            <p className="font-ledger text-xs" style={{ color: 'var(--text-secondary)' }}>
              MinistersOfStateFoundation · Apache-2.0 · v0.2.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
