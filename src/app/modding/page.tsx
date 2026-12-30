import type { Metadata } from 'next';
import { CheckCircle2, Download, FileJson, ShieldAlert, Terminal } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Scenario & Federation Modding SDK',
  description:
    'Declarative pure-JSON Innvt.MosScenarioMod.v1 schema, reference federation packs, mathematical invariants, and CLI validator for Ministers of State.',
};

const INVARIANTS = [
  'Zero executable scripts — 100% declarative JSON validated fail-closed by mos-data::ScenarioModV1.',
  'Bicameral seat conservation: sum(states.jan_sabha_seats) === sum(factions.jan_sabha_seats) and same for Rajya Parishad.',
  'Strict majority thresholds: total / 2 < majority <= total for both chambers.',
  'Horizontal Finance Commission weights across non-UT states sum to 1.0 ± 0.001 on all 5 factors.',
  'Unique state & faction IDs, valid semver, kebab-case mod_id, finite positive GSDP index, and ideology vectors in [-1.0, 1.0].',
];

const CONTRACTS = [
  {
    title: 'JSON Schema (Draft 2020-12)',
    file: '/contracts/scenario-mod-v1.schema.json',
    name: 'scenario-mod-v1.schema.json',
    desc: 'Strict schema specification for Innvt.MosScenarioMod.v1.',
  },
  {
    title: 'Republic of Samyukta Baseline (9 Units)',
    file: '/contracts/republic-of-samyukta-core-v1.json',
    name: 'republic-of-samyukta-core-v1.json',
    desc: 'Canonical 8 archetype States + Indraprastha NCT (540 / 240 seats, 5 symmetrical factions).',
  },
  {
    title: 'Southern Maritime Confederation (4 States)',
    file: '/contracts/sample-scenario-mod-v1.json',
    name: 'sample-scenario-mod-v1.json',
    desc: 'Compact 4-state, 200 / 80 seat example pack playable live inside G01 Title Hub.',
  },
];

export default function ModdingPage() {
  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-2 max-w-3xl">
        <div
          className="font-ledger text-xs uppercase tracking-wider"
          style={{ color: 'var(--accent-bronze)' }}
        >
          Schema: Innvt.MosScenarioMod.v1 · Zero Embedded Scripts
        </div>
        <h1 className="font-gazette text-3xl sm:text-4xl font-bold">
          Scenario &amp; Federation Modding SDK
        </h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
          Design custom parliamentary federations for classrooms, workshops, and community play
          using a strict Draft 2020-12 JSON schema validated deterministically in pure Rust.
        </p>
      </div>

      <section className="grid md:grid-cols-3 gap-5">
        {CONTRACTS.map((c) => (
          <article key={c.name} className="gazette-card rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <FileJson className="w-6 h-6" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              <h2 className="font-gazette text-lg font-bold">{c.title}</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {c.desc}
              </p>
            </div>
            <a
              href={c.file}
              download={c.name}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--accent-emerald)',
                color: 'var(--accent-emerald)',
              }}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download {c.name}</span>
            </a>
          </article>
        ))}
      </section>

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="gazette-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" style={{ color: 'var(--accent-bronze)' }} aria-hidden="true" />
            <h2 className="font-gazette text-xl font-bold">Fail-Closed Constitutional Invariants</h2>
          </div>
          <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {INVARIANTS.map((inv) => (
              <li key={inv} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: 'var(--accent-emerald)' }}
                  aria-hidden="true"
                />
                <span>{inv}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="gazette-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
            <h2 className="font-gazette text-xl font-bold">CLI Export &amp; Validation Workflow</h2>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Run <code>mos-sim-cli</code> offline to validate both schema invariants and a full
            20-quarter deterministic smoke simulation before distributing any scenario pack:
          </p>
          <pre
            className="font-ledger text-xs p-4 rounded-xl border overflow-x-auto leading-relaxed"
            style={{
              background: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >{`cd Repositories/Game

# 1. Export canonical Republic of Samyukta template
cargo run -p mos-sim-cli --offline --locked -- \\
  --export-default-mod my-federation.json

# 2. Validate invariants + 20-quarter deterministic smoke
cargo run -p mos-sim-cli --offline --locked -- \\
  --validate-mod ../../Docs/contracts/sample-scenario-mod-v1.json`}</pre>
        </div>
      </section>
    </div>
  );
}
