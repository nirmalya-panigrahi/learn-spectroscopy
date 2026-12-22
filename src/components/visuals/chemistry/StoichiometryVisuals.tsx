import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { MathInline } from '@/src/components/MathText';
import { SliderControl } from '@/src/components/SliderControl';
import { calculateIhd } from '@/src/utils/physics';

export function IhdVisualizer() {
  const [counts, setCounts] = useState({ C: 6, H: 6, N: 0, O: 0, X: 0, S: 0 });
  const [oxoMode, setOxoMode] = useState(false);

  const res = calculateIhd(counts, oxoMode);
  const maxRef = Math.max(8, counts.C + 2);
  const barPct = Math.max(0, Math.min(100, (res.ihd / maxRef) * 100));

  const update = (k: keyof typeof counts, v: number) =>
    setCounts((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <div>
              <p className="text-xs text-slate-500">Molecular formula</p>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums mt-0.5">
                {res.formulaLabel}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Calculated IHD</p>
              <p
                className={`font-mono text-3xl font-semibold tabular-nums mt-0.5 ${
                  res.isRadical ? 'text-amber-700' : 'text-[#0D7A72]'
                }`}
              >
                {res.ihd.toFixed(res.isRadical ? 1 : 0)}
              </p>
            </div>
          </div>

          {/* Unsaturation SVG bar */}
          <svg viewBox="0 0 420 96" className="w-full h-auto" aria-label="IHD visual scale">
            <text x="0" y="16" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
              Rings + π-bonds equivalent
            </text>
            <rect x="0" y="28" width="420" height="22" rx="6" fill="#E2E8F0" />
            <rect
              x="0"
              y="28"
              width={Math.max(4, (barPct / 100) * 420)}
              height="22"
              rx="6"
              fill={res.isRadical ? '#B45309' : res.ihd < 0 ? '#BE123C' : '#0D7A72'}
            />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => {
              const x = (t / maxRef) * 420;
              if (x > 418) return null;
              return (
                <g key={t}>
                  <line x1={x} y1="50" x2={x} y2="57" stroke="#94A3B8" strokeWidth="1" />
                  <text
                    x={x}
                    y="70"
                    fontSize="10"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, monospace"
                    textAnchor={t === 0 ? 'start' : 'middle'}
                  >
                    {t}
                  </text>
                </g>
              );
            })}
            <text x="0" y="90" fontSize="11" fill="#334155" fontFamily="Plus Jakarta Sans, sans-serif">
              {res.ihd < 0
                ? 'Negative IHD — check adduct or protonation state ([M+H]+, [M+NH4]+).'
                : res.isRadical
                  ? 'Half-integer IHD — odd-electron radical or ion.'
                  : res.ihd === 0
                    ? 'Fully saturated acyclic structure.'
                    : res.ihd >= 4
                      ? 'Consistent with aromatic ring (IHD ≥ 4) or polycyclic cage.'
                      : 'Combines rings and/or π-bonds totaling ' + res.ihd + '.'}
            </text>
          </svg>

          {/* Compact readouts row */}
          <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Monoisotopic mass</span>
              <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
                {res.monoisotopicMass.toFixed(4)} Da
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Nitrogen rule parity</span>
              <span className="font-mono text-sm font-medium text-slate-900">
                {res.nitrogenRuleParity === 'non-integer'
                  ? 'Odd-electron ion'
                  : `${res.nitrogenRuleParity} mass (${counts.N % 2 === 0 ? 'even' : 'odd'} N)`}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Valence model</span>
              <span className="font-mono text-sm font-medium text-slate-900">
                {oxoMode ? 'Explicit oxo flagged' : 'Standard valence'}
              </span>
            </div>
          </div>

          {oxoMode && (counts.S > 0 || counts.O >= 2) && (
            <p className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              Hypervalent note: up to {Math.min(counts.O, counts.S * 2)} formal <MathInline latex="\mathrm{S{=}O}" /> double bonds may sit outside the carbon-skeleton IHD count.
            </p>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <SliderControl id="ihd-c" label="Carbons (C)" value={counts.C} min={0} max={20} onChange={(v) => update('C', v)} />
          <SliderControl id="ihd-h" label="Hydrogens (H)" value={counts.H} min={0} max={40} onChange={(v) => update('H', v)} />
          <SliderControl id="ihd-n" label="Nitrogens (N)" value={counts.N} min={0} max={6} onChange={(v) => update('N', v)} />
          <SliderControl id="ihd-o" label="Oxygens (O)" value={counts.O} min={0} max={6} onChange={(v) => update('O', v)} />
          <SliderControl id="ihd-x" label="Halogens (X)" value={counts.X} min={0} max={4} onChange={(v) => update('X', v)} />
          <SliderControl id="ihd-s" label="Sulfurs (S)" value={counts.S} min={0} max={2} onChange={(v) => update('S', v)} />

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setOxoMode(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${!oxoMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
              >
                Standard valence
              </button>
              <button
                type="button"
                onClick={() => setOxoMode(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${oxoMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
              >
                Oxo check
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setCounts({ C: 6, H: 6, N: 0, O: 0, X: 0, S: 0 });
                setOxoMode(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset (benzene)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type SymOp = 'identity' | 'C2' | 'sigma' | 'inversion';

export function TopicityVisualizer() {
  const [op, setOp] = useState<SymOp>('sigma');
  const [csaStrength, setCsaStrength] = useState(0);

  const splitHz = csaStrength * 34;

  const captionByOp: Record<SymOp, string> = {
    identity: 'Without applying symmetry, every nucleus looks distinct in a flat drawing.',
    C2: 'A proper C₂ rotation exchanges the two diagonal protons → Homotopic (identical in ALL solvents).',
    sigma: 'A mirror plane σ swaps Ha and Hb into mirror-image positions → Enantiotopic (splits only in chiral media).',
    inversion: 'An inversion center i swaps opposite ring atoms → Enantiotopic pairing; centrosymmetric orbits merge.',
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 220" className="w-full h-auto" aria-label="Symmetry orbit schematic and NMR peak splitting">
          {/* Left: Prochiral CH2X2 / cyclopropane schematic */}
          <text x="105" y="20" fontSize="11" fill="#64748B" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Prochiral methylene center
          </text>

          {/* Symmetry element overlay */}
          {op === 'sigma' && (
            <line x1="105" y1="36" x2="105" y2="188" stroke="#0D7A72" strokeWidth="1.5" strokeDasharray="5 4" />
          )}
          {op === 'C2' && (
            <g>
              <line x1="25" y1="112" x2="185" y2="112" stroke="#0D7A72" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="182" y="104" fontSize="10" fill="#0D7A72" fontFamily="IBM Plex Mono, monospace" textAnchor="end">C₂</text>
            </g>
          )}
          {op === 'inversion' && (
            <g>
              <circle cx="105" cy="112" r="24" fill="none" stroke="#0D7A72" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="105" cy="112" r="3.5" fill="#0D7A72" />
              <text x="115" y="128" fontSize="10" fill="#0D7A72" fontFamily="IBM Plex Mono, monospace">i</text>
            </g>
          )}

          {/* Bonds */}
          <line x1="105" y1="112" x2="55" y2="66" stroke="#334155" strokeWidth="2" />
          <line x1="105" y1="112" x2="155" y2="66" stroke="#334155" strokeWidth="2" />
          <line x1="105" y1="112" x2="62" y2="162" stroke="#334155" strokeWidth="2" />
          <line x1="105" y1="112" x2="148" y2="162" stroke="#334155" strokeWidth="2" />

          {/* Central Carbon */}
          <circle cx="105" cy="112" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <text x="105" y="116" fontSize="11" fontWeight="600" fill="#0F172A" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">C</text>

          {/* Ha and Hb */}
          <circle cx="55" cy="66" r="16" fill={op === 'identity' ? '#FFFFFF' : '#EBF6F5'} stroke="#0D7A72" strokeWidth="2" />
          <text x="55" y="70" fontSize="11" fontWeight="600" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Ha</text>

          <circle cx="155" cy="66" r="16" fill={op === 'identity' ? '#FFFFFF' : splitHz > 2 ? '#FEF3C7' : '#EBF6F5'} stroke={splitHz > 2 ? '#B45309' : '#0D7A72'} strokeWidth="2" />
          <text x="155" y="70" fontSize="11" fontWeight="600" fill={splitHz > 2 ? '#B45309' : '#0D7A72'} textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Hb</text>

          {/* Substituents */}
          <circle cx="62" cy="162" r="15" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          <text x="62" y="166" fontSize="10" fill="#334155" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">R₁</text>
          <circle cx="148" cy="162" r="15" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          <text x="148" y="166" fontSize="10" fill="#334155" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">R₂</text>

          {/* Right: Resulting 1H NMR spectrum preview */}
          <line x1="220" y1="168" x2="404" y2="168" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="312" y="20" fontSize="11" fill="#64748B" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            ¹H NMR signal ({csaStrength > 0.02 ? 'chiral solvent' : 'achiral solvent'})
          </text>

          {splitHz < 1.5 ? (
            <g>
              <line x1="312" y1="168" x2="312" y2="56" stroke="#0D7A72" strokeWidth="3" strokeLinecap="round" />
              <text x="312" y="46" fontSize="10" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                2H singlet (same δ)
              </text>
            </g>
          ) : (
            <g>
              <line x1={312 - splitHz} y1="168" x2={312 - splitHz} y2="96" stroke="#0D7A72" strokeWidth="2.8" strokeLinecap="round" />
              <line x1={312 + splitHz} y1="168" x2={312 + splitHz} y2="96" stroke="#B45309" strokeWidth="2.8" strokeLinecap="round" />
              <text x={312 - splitHz} y="86" fontSize="10" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Ha</text>
              <text x={312 + splitHz} y="86" fontSize="10" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Hb</text>
              <text x="312" y="46" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                Δδ = {(splitHz * 0.012).toFixed(2)} ppm
              </text>
            </g>
          )}
          <text x="312" y="190" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            Chemical shift δ (ppm)
          </text>
        </svg>
        <p className="mt-3 text-xs text-slate-600 leading-relaxed">{captionByOp[op]}</p>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Symmetry operation probe</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['identity', 'Identity (E)'],
                ['C2', 'C₂ axis'],
                ['sigma', 'Mirror plane (σ)'],
                ['inversion', 'Inversion (i)'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setOp(key)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  op === key
                    ? 'bg-[#EBF6F5] border-[#0D7A72] text-[#0D7A72]'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <SliderControl
          id="csa-slider"
          label="Chiral shift reagent (CSA) perturbation"
          value={csaStrength}
          min={0}
          max={1}
          step={0.05}
          displayValue={csaStrength.toFixed(2)}
          onChange={setCsaStrength}
        />

        <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
          <p>
            <strong>Key check:</strong> Homotopic pairs remain equivalent even at CSA = 1.0. Enantiotopic pairs split proportionally to reagent chirality because their complexes become diastereomeric.
          </p>
        </div>
      </div>
    </div>
  );
}
