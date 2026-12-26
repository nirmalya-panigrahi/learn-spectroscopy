import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';

export function BeerLambertVisualizer() {
  const [concMm, setConcMm] = useState(0.5);
  const [epsilon, setEpsilon] = useState(1800);
  const [strayPct, setStrayPct] = useState(0.5);

  const pathCm = 1.0;
  const trueA = epsilon * (concMm / 1000) * pathCm;
  const s = strayPct / 100;
  const measT = (10 ** -trueA + s) / (1 + s);
  const measA = -Math.log10(Math.max(1e-6, measT));
  const tau = trueA * Math.LN10;
  const aMax = s > 0 ? Math.log10(1 + 1 / s) : Infinity;

  const { idealPath, measPath } = useMemo(() => {
    const iPts: string[] = [];
    const mPts: string[] = [];
    const maxC = 2.0;
    for (let i = 0; i <= 80; i++) {
      const c = (i / 80) * maxC;
      const ai = epsilon * (c / 1000) * pathCm;
      const am = -Math.log10(Math.max(1e-6, (10 ** -ai + s) / (1 + s)));
      const x = 36 + (i / 80) * 356;
      const yi = 156 - Math.min(3.5, ai) * (126 / 3.5);
      const ym = 156 - Math.min(3.5, am) * (126 / 3.5);
      iPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${yi.toFixed(1)}`);
      mPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ym.toFixed(1)}`);
    }
    return { idealPath: iPts.join(' '), measPath: mPts.join(' ') };
  }, [epsilon, s]);

  const mx = 36 + (concMm / 2.0) * 356;
  const my = 156 - Math.min(3.5, measA) * (126 / 3.5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Beer-Lambert calibration curve with stray light">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          {Number.isFinite(aMax) && aMax < 3.4 && (
            <line
              x1="36"
              y1={156 - aMax * (126 / 3.5)}
              x2="392"
              y2={156 - aMax * (126 / 3.5)}
              stroke="#B45309"
              strokeDasharray="3 4"
            />
          )}
          <path d={idealPath} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d={measPath} fill="none" stroke="#0D7A72" strokeWidth="2.6" />
          <circle cx={mx} cy={my} r="5.5" fill="#0D7A72" stroke="#FFFFFF" strokeWidth="2" />
          {[0, 0.5, 1.0, 1.5, 2.0].map((c) => (
            <text key={c} x={36 + (c / 2.0) * 356} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {c.toFixed(1)}
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Concentration c (mM) · Dashed: ideal A · Solid: measured A
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div>
            <span className="text-slate-500 block">True A</span>
            <span className="font-semibold text-slate-900">{trueA.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Measured A</span>
            <span className="font-semibold text-[#0D7A72]">{measA.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Optical depth τ</span>
            <span className="font-semibold text-[#2B4696]">{tau.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Transmittance</span>
            <span className="font-semibold text-slate-900">{(measT * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="bl-c" label="Concentration c" value={concMm} min={0.05} max={2.0} step={0.05} unit="mM" displayValue={concMm.toFixed(2)} onChange={setConcMm} />
        <SliderControl id="bl-eps" label="Molar absorptivity ε" value={epsilon} min={200} max={3500} step={100} onChange={setEpsilon} />
        <SliderControl id="bl-stray" label="Stray light fraction" value={strayPct} min={0} max={5} step={0.1} unit="%" displayValue={strayPct.toFixed(1)} accentColor="#B45309" onChange={setStrayPct} />
      </div>
    </div>
  );
}

type TwoDMode = 'COSY' | 'HSQC' | 'HMBC';

export function TwoDNmrVisualizer() {
  const [mode, setMode] = useState<TwoDMode>('COSY');
  const [distA, setDistA] = useState(2.3);

  const noeRel = Math.min(100, (2.0 / distA) ** 6 * 100);

  const peaks: Record<TwoDMode, Array<[number, number, string]>> = {
    COSY: [
      [1, 1, ''],
      [2, 2, ''],
      [3, 3, ''],
      [1, 2, '³J'],
      [2, 1, '³J'],
      [2, 3, '³J'],
      [3, 2, '³J'],
    ],
    HSQC: [
      [1, 1, '¹J CH'],
      [2, 2, '¹J CH₂'],
      [3, 3, '¹J CH₃'],
    ],
    HMBC: [
      [1, 2, '²J'],
      [2, 3, '³J'],
      [1, 3, '³J'],
      [2, 0.4, '³J C=O'],
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 210 195" className="w-full h-auto" aria-label="2D NMR correlation grid">
            <rect x="34" y="18" width="154" height="140" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            {mode === 'COSY' && (
              <line x1="34" y1="158" x2="188" y2="18" stroke="#E2E8F0" strokeDasharray="3 3" />
            )}
            {peaks[mode].map(([px, py, label], i) => {
              const cx = 34 + (px / 3.6) * 154;
              const cy = 158 - (py / 3.6) * 140;
              const isDiag = mode === 'COSY' && px === py;
              return (
                <g key={i}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isDiag ? 5.5 : 7.5}
                    fill={isDiag ? '#94A3B8' : '#0D7A72'}
                    fillOpacity={isDiag ? 0.6 : 0.85}
                  />
                  {label && (
                    <text x={cx} y={cy - 11} fontSize="8.5" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="111" y="178" fontSize="9.5" fill="#475569" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              F₂: ¹H shift (δ)
            </text>
            <text x="16" y="88" fontSize="9.5" fill="#475569" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" transform="rotate(-90 16 88)">
              {mode === 'COSY' ? 'F₁: ¹H shift' : 'F₁: ¹³C shift'}
            </text>
          </svg>

          {/* NOE r^-6 curve */}
          <svg viewBox="0 0 210 195" className="w-full h-auto" aria-label="NOE distance scaling curve">
            <line x1="28" y1="158" x2="194" y2="158" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="28" y1="18" x2="28" y2="158" stroke="#94A3B8" strokeWidth="1.2" />
            <path
              d={Array.from({ length: 60 }, (_, i) => {
                const r = 1.8 + (i / 59) * 3.2;
                const val = Math.min(1, (2.0 / r) ** 6);
                const x = 28 + ((r - 1.8) / 3.2) * 166;
                const y = 158 - val * 126;
                return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke="#B45309"
              strokeWidth="2.4"
            />
            <circle
              cx={28 + ((distA - 1.8) / 3.2) * 166}
              cy={158 - Math.min(1, (2.0 / distA) ** 6) * 126}
              r="5.5"
              fill="#B45309"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text x="111" y="178" fontSize="9.5" fill="#475569" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              Distance r (Å) · Initial rate ∝ r⁻⁶
            </text>
            <text x="111" y="32" fontSize="10" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              Initial rate: {noeRel.toFixed(1)}% (r = {distA.toFixed(1)} Å)
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">2D NMR experiment</p>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['COSY', 'HSQC', 'HMBC'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`flex-1 py-2 text-xs font-mono font-medium rounded-md cursor-pointer ${
                  mode === m ? 'bg-white text-[#0D7A72] shadow-xs' : 'text-slate-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            {mode === 'COSY' && 'Symmetric cross-peaks link protons coupled through 2–3 bonds.'}
            {mode === 'HSQC' && 'One spot per C–H bond directly pairs ¹H shifts to attached ¹³C carbons.'}
            {mode === 'HMBC' && 'Cross-peaks jump 2–3 bonds—essential for linking quaternary C=O carbons.'}
          </p>
        </div>

        <SliderControl
          id="noe-r"
          label="Through-space distance r"
          value={distA}
          min={1.8}
          max={5.0}
          step={0.1}
          unit="Å"
          displayValue={distA.toFixed(1)}
          accentColor="#B45309"
          onChange={setDistA}
        />
      </div>
    </div>
  );
}

export function RadiativeTransferVisualizer() {
  const [tau0, setTau0] = useState(1.8);
  const [sOverI0, setSOverI0] = useState(0.25);

  const path = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const dx = -4 + (i / 120) * 8;
      const tau = tau0 * Math.exp(-(dx * dx) / 1.1);
      const inten = Math.exp(-tau) + sOverI0 * (1 - Math.exp(-tau));
      const x = 32 + (i / 120) * 360;
      const y = 156 - Math.min(2.2, inten) * (126 / 2.2);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [tau0, sOverI0]);

  const coreIntensity = Math.exp(-tau0) + sOverI0 * (1 - Math.exp(-tau0));
  const regime =
    Math.abs(sOverI0 - 1) < 0.04
      ? 'Flat continuum (S = I₀)'
      : sOverI0 > 1
        ? 'Emission line (S > I₀)'
        : 'Absorption line (S < I₀)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap justify-between gap-2 text-xs mb-2">
          <span className="font-mono text-slate-600 tabular-nums">I_core / I₀ = {coreIntensity.toFixed(2)}</span>
          <span className="font-medium text-[#2B4696]">{regime}</span>
        </div>

        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Radiative transfer line profile">
          <line x1="32" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Background I0 = 1.0 reference */}
          <line x1="32" y1={156 - 1 * (126 / 2.2)} x2="392" y2={156 - 1 * (126 / 2.2)} stroke="#94A3B8" strokeDasharray="4 4" />
          <text x="38" y={150 - 1 * (126 / 2.2)} fontSize="9.5" fill="#64748B" fontFamily="IBM Plex Mono, monospace">I₀ = 1.0</text>
          {/* Source function S reference */}
          <line x1="32" y1={156 - sOverI0 * (126 / 2.2)} x2="392" y2={156 - sOverI0 * (126 / 2.2)} stroke="#B45309" strokeOpacity="0.6" strokeDasharray="2 3" />
          <path d={path} fill="none" stroke="#2B4696" strokeWidth="2.6" />
          <text x="212" y="180" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Frequency offset across spectral line (Δν) · Floor approaches S as τ → ∞
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="rt-tau" label="Line-center optical depth τ₀" value={tau0} min={0.1} max={8.0} step={0.1} displayValue={tau0.toFixed(1)} accentColor="#2B4696" onChange={setTau0} />
        <SliderControl id="rt-s" label="Source ratio S_ν / I₀" value={sOverI0} min={0} max={2.0} step={0.05} displayValue={sOverI0.toFixed(2)} accentColor="#B45309" onChange={setSOverI0} />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setSOverI0(0)} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer">
            Beer–Lambert (S = 0)
          </button>
          <button type="button" onClick={() => setSOverI0(1.8)} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer">
            Hot nebula (S = 1.8)
          </button>
        </div>
      </div>
    </div>
  );
}

export function BinaryRvZeemanVisualizer() {
  const [inclination, setInclination] = useState(60);
  const [bGauss, setBGauss] = useState(2500);

  const k1 = 38 * Math.sin((inclination * Math.PI) / 180);
  const rvPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const phase = i / 80;
      const v = k1 * Math.sin(phase * Math.PI * 2);
      const x = 30 + phase * 200;
      const y = 92 - (v / 42) * 56;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [k1]);

  // Zeeman splitting at 1565 nm (g_L = 3.0) in nm
  const dLambdaNm = (4.67e-13 * 3.0 * (15650 ** 2) * bGauss) / 10;
  const splitPx = Math.min(48, (dLambdaNm / 0.16) * 44);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 185" className="w-full h-auto" aria-label="Binary RV curve and Zeeman triplet splitting">
          {/* Left: RV curve */}
          <text x="130" y="20" fontSize="10.5" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Keplerian RV curve (K₁ = {k1.toFixed(1)} km/s)
          </text>
          <line x1="30" y1="92" x2="230" y2="92" stroke="#CBD5E1" strokeDasharray="3 3" />
          <line x1="30" y1="32" x2="30" y2="152" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={rvPath} fill="none" stroke="#2B4696" strokeWidth="2.4" />
          <text x="130" y="170" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            Orbital phase (0 → 1)
          </text>

          {/* Right: Zeeman triplet */}
          <text x="330" y="20" fontSize="10.5" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Zeeman triplet (Fe I 1565 nm)
          </text>
          <line x1="265" y1="148" x2="395" y2="148" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1={330 - splitPx} y1="148" x2={330 - splitPx} y2="74" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <line x1="330" y1="148" x2="330" y2="48" stroke="#2B4696" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={330 + splitPx} y1="148" x2={330 + splitPx} y2="74" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <text x={330 - splitPx} y="66" fontSize="9" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">σ⁻</text>
          <text x="330" y="40" fontSize="9" fill="#2B4696" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">π</text>
          <text x={330 + splitPx} y="66" fontSize="9" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">σ⁺</text>
          <text x="330" y="170" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            Δλ = {dLambdaNm.toFixed(3)} nm
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="rv-inc" label="Orbital inclination i" value={inclination} min={0} max={90} step={5} unit="°" accentColor="#2B4696" onChange={setInclination} />
        <SliderControl id="zeeman-b" label="Magnetic field B" value={bGauss} min={0} max={4500} step={100} unit="G" accentColor="#B45309" onChange={setBGauss} />
        <p className="text-xs text-slate-600 leading-relaxed">
          At <span className="font-mono">i = 0°</span> (face-on), radial velocity vanishes completely even when a massive companion orbits.
        </p>
      </div>
    </div>
  );
}
