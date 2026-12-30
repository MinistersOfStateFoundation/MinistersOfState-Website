import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Download,
  Globe2,
  Landmark,
  Layers,
  MonitorSmartphone,
  Scale,
  Shield,
} from 'lucide-react';
import { ScreenshotGallery } from '@/components/ScreenshotGallery';
import { STOREFRONT_CHANNELS } from '@/data/site-data';

const PILLARS = [
  {
    icon: Cpu,
    accent: 'var(--accent-emerald)',
    title: '100% Pure-Rust Bevy 0.20.1 Engine',
    body: 'Six modular crates under #![forbid(unsafe_code)] with deterministic SplitMix64 simulation, IEEE CRC-32 save archives, procedural chamber audio, and zero proprietary engine runtimes.',
  },
  {
    icon: Landmark,
    accent: 'var(--accent-bronze)',
    title: 'Republic of Samyukta Federalism',
    body: 'Navigate 8 archetype States + Indraprastha NCT, live 6-factor 16th Finance Commission horizontal devolution sliders, 540-seat Jan Sabha & 240-seat Rajya Parishad votes, and Article 110 bill routes.',
  },
  {
    icon: Shield,
    accent: 'var(--accent-slate)',
    title: 'In-Process Ava Core & MemKernel (U > T > A)',
    body: 'Twelve persistent Cabinet personas with hardware-style trust rings (64 KiB cap/persona, 1.00 MiB bank ceiling, AMK1 snapshots) ensuring media spin [A] never overwrites verified receipts [T] or rules [U].',
  },
  {
    icon: Globe2,
    accent: 'var(--accent-emerald)',
    title: 'Trilingual EN · മലയാളം · हिन्दी Shaping',
    body: 'Native Linebender parley + harfrust + swash OpenType shaping across 20 full campaign quarters, 57 UI keys, and 16 civic concepts—verified at 109.55 FPS with zero missing glyphs.',
  },
  {
    icon: Scale,
    accent: 'var(--accent-crimson)',
    title: 'Strictly Non-Partisan & Ethical Compass',
    body: 'Five symmetrical, steel-manned political factions and a secular Sreyas vs. Preyas stewardship compass backed by 1,000-campaign (20,000-quarter) Monte Carlo balance CI.',
  },
  {
    icon: BookOpen,
    accent: 'var(--accent-slate)',
    title: 'One-Way Rashtreeya Civic Codex Firewall',
    body: 'Every game mechanic links strictly one-way to primary constitutional sources and read-only rashtreeya://concept/<slug> references with zero write-back and zero gameplay dependency.',
  },
];

const METRICS = [
  { label: 'Metal GPU Frame Rate', value: '109.55 FPS', sub: 'p95 16.0 ms · 0 ☒ boxes' },
  { label: 'Unfiltered Test Suite', value: '40 / 40 PASS', sub: '0 clippy warnings · 0 unsafe' },
  { label: 'Monte Carlo Balance CI', value: '20,000 Qtrs', sub: '1,000 campaigns · 0 NaNs' },
  { label: 'License Supply Chain', value: '583 Crates', sub: '0 mandatory copyleft' },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero */}
      <section className="gazette-card rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2 font-ledger text-xs">
              <span
                className="px-3 py-1 rounded-full border"
                style={{ borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' }}
              >
                PURE RUST · BEVY 0.20.1 · APACHE-2.0
              </span>
              <span
                className="px-3 py-1 rounded-full border"
                style={{ borderColor: 'var(--accent-bronze)', color: 'var(--accent-bronze)' }}
              >
                OFFLINE-FIRST · 0 CLOUD · 0 TELEMETRY
              </span>
              <span
                className="px-3 py-1 rounded-full border"
                style={{ borderColor: 'var(--accent-slate)', color: 'var(--accent-slate)' }}
              >
                EN · മലയാളം · हिन्दी
              </span>
            </div>

            <h1 className="font-gazette text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Govern a Parliamentary Federation Without Losing Its Constitution.
            </h1>

            <p className="text-base sm:text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              Step from Ward Organizer to Minister of State and Union Cabinet in the fictionalized{' '}
              <strong style={{ color: 'var(--text-primary)' }}>Republic of Samyukta</strong>.
              Balance Finance Commission devolution, parliamentary floor votes, six-pillar party
              democratisation, and AI-backed Cabinet hearings powered locally by Ava Core &amp;
              MemKernel.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/downloads"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-opacity hover:opacity-90"
                style={{
                  background: 'var(--accent-emerald)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>Storefronts &amp; Standalone Releases</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/modding"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base border transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                }}
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Modding SDK</span>
              </Link>

              <Link
                href="/civic-codex"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm border transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Civic Codex</span>
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-4 flex flex-col items-center justify-center text-center p-6 rounded-2xl border"
            style={{
              background: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <Image
              src="/MinisterOfState.svg"
              alt="Official Seal of Ministers of State"
              width={132}
              height={132}
              priority
            />
            <div className="font-gazette text-lg font-bold mt-4">Official Constitutional Gazette</div>
            <p className="text-xs mt-1.5" style={{ color: 'var(--text-secondary)' }}>
              540 Jan Sabha · 240 Rajya Parishad · 8 Archetype States + Indraprastha NCT · 20-Quarter Campaign
            </p>
            <div className="w-full gazette-rule my-4 py-2 font-ledger text-xs flex justify-between">
              <span style={{ color: 'var(--accent-bronze)' }}>[U] CONSTITUTION</span>
              <span style={{ color: 'var(--accent-slate)' }}>[T] RECEIPTS</span>
              <span style={{ color: 'var(--accent-ring-a)' }}>[A] SPIN</span>
            </div>
            <Link
              href="/civic-codex"
              className="text-xs font-semibold inline-flex items-center gap-1"
              style={{ color: 'var(--accent-emerald)' }}
            >
              <span>Explore 16 Trilingual Civic Concepts</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Distribution Platforms: Steam, Apple App Store, Google Play Store & Standalone */}
      <section aria-label="Distribution Platforms" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div
              className="font-ledger text-xs uppercase tracking-wider"
              style={{ color: 'var(--accent-bronze)' }}
            >
              Native Desktop &amp; Mobile Distribution · No Browser Runtime Required
            </div>
            <h2 className="font-gazette text-2xl sm:text-3xl font-bold mt-1">
              Publishing on Steam, App Store, Google Play &amp; Standalone
            </h2>
          </div>
          <Link
            href="/downloads"
            className="text-sm font-semibold inline-flex items-center gap-1.5"
            style={{ color: 'var(--accent-emerald)' }}
          >
            <span>Release Verification &amp; Checksums</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STOREFRONT_CHANNELS.map((ch) => {
            const isPreview = ch.badge === 'DEV PREVIEW';
            return (
              <article key={ch.id} className="gazette-card rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <MonitorSmartphone
                      className="w-5 h-5"
                      style={{ color: isPreview ? 'var(--accent-emerald)' : 'var(--accent-bronze)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-ledger text-[11px] px-2.5 py-0.5 rounded-full border"
                      style={
                        isPreview
                          ? { borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' }
                          : { borderColor: 'var(--accent-bronze)', color: 'var(--accent-bronze)' }
                      }
                    >
                      {ch.badge}
                    </span>
                  </div>
                  <h3 className="font-gazette text-lg font-bold">{ch.name}</h3>
                  <div className="font-ledger text-[11px]" style={{ color: 'var(--accent-slate)' }}>
                    {ch.targets}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {ch.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Verified Engineering Telemetry Bar */}
      <section aria-label="Verified Build Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((m) => (
          <div key={m.label} className="gazette-card rounded-2xl p-5">
            <div
              className="font-ledger text-xs uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              {m.label}
            </div>
            <div
              className="font-gazette text-2xl sm:text-3xl font-bold mt-1"
              style={{ color: 'var(--accent-emerald)' }}
            >
              {m.value}
            </div>
            <div className="font-ledger text-xs mt-1" style={{ color: 'var(--accent-bronze)' }}>
              {m.sub}
            </div>
          </div>
        ))}
      </section>

      {/* Verified GPU Screenshots */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-gazette text-2xl sm:text-3xl font-bold">
              Inside the Constitutional Gazette Desk
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Unretouched Retina renders captured directly from the signed pure-Rust Bevy 0.20.1 native release bundle.
            </p>
          </div>
          <Link
            href="/downloads"
            className="text-sm font-semibold inline-flex items-center gap-1.5"
            style={{ color: 'var(--accent-emerald)' }}
          >
            <span>Inspect Standalone Builds</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <ScreenshotGallery />
      </section>

      {/* Core Pillars */}
      <section className="space-y-6">
        <div>
          <h2 className="font-gazette text-2xl sm:text-3xl font-bold">
            Built for Systemic Depth, Civic Rigor &amp; Offline Sovereignty
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Every subsystem is deterministic, auditable, WCAG 2.1 AA/AAA accessible, and built natively in Rust for Steam, Apple App Store, Google Play Store, and Standalone desktop/Omega OS distributions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="gazette-card rounded-2xl p-6 flex flex-col gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: pillar.accent,
                  }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-gazette text-lg font-bold">{pillar.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pillar.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
