import type { Metadata } from 'next';
import { CivicCodexClient } from '@/components/CivicCodexClient';

export const metadata: Metadata = {
  title: 'Civic Codex (Innvt.CivicConcepts.v1)',
  description:
    'Browse all 16 trilingual (EN / ML / HI) constitutional and parliamentary concepts with primary official sources and strict one-way read-only Rashtreeya links.',
};

export default function CivicCodexPage() {
  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-10 space-y-6">
      <div className="space-y-2 max-w-3xl">
        <div
          className="font-ledger text-xs uppercase tracking-wider"
          style={{ color: 'var(--accent-slate)' }}
        >
          Hard One-Way Epistemic Firewall · Rashtreeya [T] -&gt; Ministers of State
        </div>
        <h1 className="font-gazette text-3xl sm:text-4xl font-bold">
          Trilingual Constitutional Civic Codex
        </h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
          Every systemic rule in the fictional Republic of Samyukta links read-only to real
          constitutional articles and primary government archives in English, Malayalam, and Hindi.
          Ministers of State never writes fictional gameplay state into Rashtreeya vaults.
        </p>
      </div>

      <CivicCodexClient />
    </div>
  );
}
