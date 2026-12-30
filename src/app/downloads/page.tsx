import type { Metadata } from 'next';
import { CheckCircle2, Clock, Lock, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import { RELEASE_ARTIFACTS, SITE_VERSION, STOREFRONT_CHANNELS } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Downloads & Storefronts',
  description:
    'Distribution roadmap for Steam, Apple App Store, Google Play Store, and verified Standalone offline builds (macOS, Linux / Omega OS, Windows) with SHA-256 & CNSA 2.0 integrity checks.',
};

export default function DownloadsPage() {
  const stores = STOREFRONT_CHANNELS.filter((c) => c.id !== 'standalone');

  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-10 space-y-12">
      <div className="space-y-2 max-w-3xl">
        <div
          className="font-ledger text-xs uppercase tracking-wider"
          style={{ color: 'var(--accent-emerald)' }}
        >
          Release v{SITE_VERSION} · Native Desktop &amp; Mobile · Apache-2.0 · 0 Telemetry
        </div>
        <h1 className="font-gazette text-3xl sm:text-4xl font-bold">
          Storefronts &amp; Standalone Offline Releases
        </h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
          Ministers of State is a dedicated native game publishing on{' '}
          <strong style={{ color: 'var(--text-primary)' }}>
            Steam, Apple App Store, Google Play Store, and as Standalone offline packages
          </strong>
          . Every standalone artifact is compiled offline from locked Rust dependencies
          (<code>#![forbid(unsafe_code)]</code>), scanned for banned tokens
          (<code>BUNDLE_BANNED_HITS=0</code>), and verified with SHA-256 &amp; NSA CNSA 2.0
          release manifests.
        </p>
      </div>

      {/* Upcoming Storefront Listings (Honestly Marked Coming Soon — Zero Fake Links) */}
      <section aria-label="Official Storefront Channels" className="space-y-4">
        <div>
          <h2 className="font-gazette text-2xl font-bold">Official Storefronts (Pre-Launch)</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Store listings open at public release following platform signing and editorial sign-off.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {stores.map((store) => (
            <article key={store.id} className="gazette-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <MonitorSmartphone
                    className="w-5 h-5"
                    style={{ color: 'var(--accent-bronze)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-ledger border"
                    style={{ borderColor: 'var(--accent-bronze)', color: 'var(--accent-bronze)' }}
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{store.badge}</span>
                  </span>
                </div>
                <h3 className="font-gazette text-xl font-bold">{store.name}</h3>
                <div className="font-ledger text-xs" style={{ color: 'var(--accent-slate)' }}>
                  {store.targets}
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {store.summary}
                </p>
              </div>
              <div
                className="px-3 py-2 rounded-lg border font-ledger text-[11px]"
                style={{
                  background: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                Listing URL published at launch · IARC 3+ / ESRB E target
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Standalone Offline Artifacts */}
      <section aria-label="Standalone Offline Builds" className="space-y-4">
        <div>
          <h2 className="font-gazette text-2xl font-bold">
            Standalone Offline Packages &amp; SHA-256 Digests
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            DRM-free native desktop and Omega OS bundles with deterministic checksums and CNSA 2.0 release verification.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {RELEASE_ARTIFACTS.map((rel) => {
            const isVerified = rel.status === 'verified';
            return (
              <article key={rel.id} className="gazette-card rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ledger text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {rel.architecture}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-ledger border"
                      style={
                        isVerified
                          ? { borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' }
                          : { borderColor: 'var(--accent-bronze)', color: 'var(--accent-bronze)' }
                      }
                    >
                      {isVerified ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isVerified ? 'VERIFIED' : 'STAGED'}</span>
                    </span>
                  </div>

                  <h3 className="font-gazette text-xl font-bold">{rel.platform}</h3>
                  <div className="font-ledger text-xs" style={{ color: 'var(--accent-bronze)' }}>
                    {rel.filename} · {rel.sizeLabel}
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {rel.notes}
                  </p>
                </div>

                <div
                  className="p-3 rounded-xl border font-ledger text-[11px] break-all"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ color: 'var(--text-primary)' }}>SHA-256: </span>
                  {rel.sha256}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Supply-Chain & Verification */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div className="gazette-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
            <h2 className="font-gazette text-xl font-bold">Open-Source Supply-Chain &amp; CNSA 2.0 Audit</h2>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Deterministically audited via <code>cargo metadata --offline --locked</code> across the
            entire 6-crate workspace and Bevy <code>0.20.1</code> graph:
          </p>
          <ul className="space-y-1.5 text-sm font-ledger" style={{ color: 'var(--text-primary)' }}>
            <li>583 third-party crates audited · 0 mandatory copyleft (GPL/AGPL/LGPL)</li>
            <li>r-efi 7.2.0 formally elected under permissive Apache-2.0 terms</li>
            <li>CNSA 2.0 release baseline: ML-DSA-87 / SLH-DSA signatures &amp; SHA-384/512</li>
            <li>0 cloud telemetry · Data Not Collected · IARC 3+ / ESRB E target</li>
          </ul>
        </div>

        <div className="gazette-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5" style={{ color: 'var(--accent-bronze)' }} aria-hidden="true" />
            <h2 className="font-gazette text-xl font-bold">Verify Standalone Packages Locally</h2>
          </div>
          <pre
            className="font-ledger text-xs p-4 rounded-xl border overflow-x-auto leading-relaxed"
            style={{
              background: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >{`# Verify SHA-256 checksums on macOS / Linux
shasum -a 256 -c SHA256SUMS.txt

# Offline integrity & soak check (zero window required)
./MinisterOfState.app/Contents/MacOS/mos-app --headless-smoke
./MinisterOfState.app/Contents/MacOS/mos-app --soak-smoke 200`}</pre>
        </div>
      </section>
    </div>
  );
}
