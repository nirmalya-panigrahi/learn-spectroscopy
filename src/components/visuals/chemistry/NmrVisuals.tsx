import { RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MathInline } from '@/src/components/MathText';
import { SliderControl } from '@/src/components/SliderControl';
import {
  calculateAbQuartet,
  calculateKarplusJ,
  twoSiteExchangeIntensity,
} from '@/src/utils/physics';

export function KarplusVisualizer() {
  const [phi, setPhi] = useState(180);
  const [chiShift, setChiShift] = useState(0);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 4) {
      const j = calculateKarplusJ(deg, chiShift);
      const x = 36 + (deg / 360) * 356;
      const y = 165 - Math.min(13, j) * (135 / 13);
      pts.push(`${deg === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [chiShift]);

  const jVal = calculateKarplusJ(phi, chiShift);
  const mx = 36 + (phi / 360) * 356;
  const my = 165 - Math.min(13, jVal) * (135 / 13);
  const rad = ((phi - 90) * Math.PI) / 180;
  const hx = 64 + Math.cos(rad) * 34;
  const hy = 62 + Math.sin(rad) * 34;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 205" className="w-full h-auto" aria-label="Karplus equation curve">
          {/* Grid */}
          {[0, 4, 8, 12].map((j) => {
            const y = 165 - j * (135 / 13);
            return (
              <g key={j}>
                <line x1="36" y1={y} x2="392" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4" />
                <text x="28" y={y + 4} fontSize="10" fill="#64748B" textAnchor="end" fontFamily="IBM Plex Mono, monospace">{j}</text>
              </g>
            );
          })}
          <line x1="36" y1="165" x2="392" y2="165" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="26" x2="36" y2="165" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Curve */}
          <path d={curvePath} fill="none" stroke="#0D7A72" strokeWidth="2.6" strokeLinecap="round" />

          {/* Active marker */}
          <line x1={mx} y1="26" x2={mx} y2="165" stroke="#0D7A72" strokeOpacity="0.35" strokeDasharray="3 3" />
          <circle cx={mx} cy={my} r="6" fill="#0D7A72" stroke="#FFFFFF" strokeWidth="2" />

          {[0, 60, 90, 120, 180, 240, 270, 300, 360].map((deg) => (
            <text
              key={deg}
              x={36 + (deg / 360) * 356}
              y="182"
              fontSize="10"
              fill="#64748B"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
            >
              {deg}°
            </text>
          ))}
          <text x="214" y="198" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Dihedral angle φ (H–C–C–H)
          </text>
          <text x="12" y="18" fontSize="10" fill="#475569" fontFamily="IBM Plex Mono, monospace">³J (Hz)</text>
        </svg>

        {/* Bottom strip: Newman sight + multiplet preview */}
        <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 128 124" className="w-24 h-24 shrink-0" aria-label="Newman projection">
              <circle cx="64" cy="62" r="24" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
              <line x1="64" y1="62" x2="64" y2="20" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              <text x="64" y="14" fontSize="11" fontWeight="600" fill="#0F172A" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">H</text>
              <line x1="64" y1="62" x2={hx} y2={hy} stroke="#0D7A72" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={hx} cy={hy} r="5" fill="#0D7A72" />
              <text x={hx + (hx > 64 ? 9 : -9)} y={hy + 4} fontSize="10" fontWeight="600" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">H</text>
            </svg>
            <div className="text-xs text-slate-600 space-y-1">
              <p className="font-medium text-slate-900">Newman view</p>
              <p>
                {Math.abs(phi - 180) <= 25
                  ? 'Antiperiplanar — maximum orbital overlap.'
                  : Math.abs(phi - 90) <= 22 || Math.abs(phi - 270) <= 22
                    ? 'Orthogonal (~90°) — coupling minimum.'
                    : Math.abs(phi) <= 25 || Math.abs(phi - 360) <= 25
                      ? 'Synperiplanar (eclipsed) — strong overlap.'
                      : 'Gauche / skewed — intermediate coupling.'}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-500">Observed doublet</span>
              <span className="font-mono font-semibold text-[#0D7A72] tabular-nums">
                ³J = {jVal.toFixed(2)} Hz
              </span>
            </div>
            <svg viewBox="0 0 180 42" className="w-full h-10" aria-label="Doublet peak splitting">
              <line x1="10" y1="36" x2="170" y2="36" stroke="#CBD5E1" strokeWidth="1" />
              <line x1={90 - jVal * 4.5} y1="36" x2={90 - jVal * 4.5} y2="6" stroke="#0D7A72" strokeWidth="2.5" strokeLinecap="round" />
              <line x1={90 + jVal * 4.5} y1="36" x2={90 + jVal * 4.5} y2="6" stroke="#0D7A72" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="karplus-phi"
          label="Dihedral angle φ"
          value={phi}
          min={0}
          max={360}
          step={5}
          unit="°"
          onChange={setPhi}
        />
        <SliderControl
          id="karplus-chi"
          label="Substituent electronegativity bias"
          value={chiShift}
          min={-1.5}
          max={1.5}
          step={0.1}
          displayValue={chiShift > 0 ? `+${chiShift.toFixed(1)}` : chiShift.toFixed(1)}
          onChange={setChiShift}
        />
        <div className="flex flex-wrap gap-2">
          {[
            ['Gauche (60°)', 60],
            ['Orthogonal (90°)', 90],
            ['Antiperiplanar (180°)', 180],
          ].map(([label, deg]) => (
            <button
              key={label as string}
              type="button"
              onClick={() => setPhi(deg as number)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setPhi(180);
            setChiShift(0);
          }}
          className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset defaults
        </button>
      </div>
    </div>
  );
}

export function StrongCouplingVisualizer() {
  const [deltaPpm, setDeltaPpm] = useState(0.08);
  const [b0Mhz, setB0Mhz] = useState(300);
  const jHz = 12;
  const deltaNuHz = deltaPpm * b0Mhz;
  const ratio = deltaNuHz / jHz;
  const lines = calculateAbQuartet(deltaNuHz, jHz);
  const roofRatio = ratio > 0.05 ? (Math.sqrt(deltaNuHz ** 2 + jHz ** 2) + jHz) / (Math.sqrt(deltaNuHz ** 2 + jHz ** 2) - jHz) : Infinity;

  const scaleX = (hz: number) => {
    const maxRange = Math.max(45, deltaNuHz * 0.72 + 18);
    return 210 + (hz / maxRange) * 175;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
          <span className="font-mono text-slate-700 tabular-nums">
            Δν = {deltaNuHz.toFixed(1)} Hz · J = {jHz} Hz · Δν/J = {ratio.toFixed(2)}
          </span>
          <span className={`font-medium ${ratio >= 6 ? 'text-[#0D7A72]' : 'text-amber-700'}`}>
            {ratio >= 6 ? 'First-order (AX)' : ratio < 0.8 ? 'Collapsed (A₂-like)' : 'Strong coupling (AB roof)'}
          </span>
        </div>

        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="AB quartet roofing spectrum">
          <line x1="25" y1="158" x2="395" y2="158" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Roof guide lines connecting A2->A1 and B1->B2 */}
          {lines.length === 4 && (
            <>
              <line
                x1={scaleX(lines[0].offsetHz)}
                y1={158 - lines[0].intensity * 56}
                x2={scaleX(lines[1].offsetHz)}
                y2={158 - lines[1].intensity * 56}
                stroke="#0D7A72"
                strokeOpacity="0.4"
                strokeDasharray="3 3"
              />
              <line
                x1={scaleX(lines[2].offsetHz)}
                y1={158 - lines[2].intensity * 56}
                x2={scaleX(lines[3].offsetHz)}
                y2={158 - lines[3].intensity * 56}
                stroke="#0D7A72"
                strokeOpacity="0.4"
                strokeDasharray="3 3"
              />
            </>
          )}
          {lines.map((line) => {
            const x = scaleX(line.offsetHz);
            const topY = 158 - line.intensity * 56;
            return (
              <g key={line.label}>
                <line x1={x} y1="158" x2={x} y2={topY} stroke="#0D7A72" strokeWidth="3.2" strokeLinecap="round" />
                <text x={x} y={Math.max(18, topY - 8)} fontSize="10" fill="#475569" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  {line.label}
                </text>
              </g>
            );
          })}
          <text x="210" y="180" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            Frequency offset from midpoint (Hz)
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap justify-between gap-3 text-xs text-slate-600">
          <span>
            Inner / outer height ratio:{' '}
            <strong className="font-mono text-slate-900 tabular-nums">
              {Number.isFinite(roofRatio) ? roofRatio.toFixed(2) : '∞'}
            </strong>
          </span>
          <span>
            Higher <MathInline latex="B_0" /> increases <MathInline latex="\Delta\nu" /> linearly while <MathInline latex="J" /> stays fixed.
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="ab-delta-ppm"
          label="Chemical shift gap Δδ"
          value={deltaPpm}
          min={0.01}
          max={0.45}
          step={0.01}
          unit="ppm"
          displayValue={deltaPpm.toFixed(2)}
          onChange={setDeltaPpm}
        />

        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Spectrometer field</p>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[300, 500, 700].map((mhz) => (
              <button
                key={mhz}
                type="button"
                onClick={() => setB0Mhz(mhz)}
                className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer font-mono tabular-nums ${
                  b0Mhz === mhz ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mhz} MHz
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Try lowering <MathInline latex="\Delta\delta" /> to <span className="font-mono">0.05 ppm</span> at 300 MHz to see dramatic roofing, then switch to 700 MHz to watch the spectrum flatten back toward first order.
        </p>
      </div>
    </div>
  );
}

export function DynamicExchangeVisualizer() {
  const [tempK, setTempK] = useState(280);
  const [pA, setPA] = useState(0.5);

  const sepHz = 60;
  // Arrhenius-like rate constant crossing coalescence (~133 Hz) near 280 K
  const kRate = 133 * Math.exp(22 * (1 / 280 - 1 / tempK) * -1);
  const kc = (Math.PI * sepHz) / Math.sqrt(2);

  const path = useMemo(() => {
    const pts: Array<{ x: number; v: number }> = [];
    let maxV = 0;
    for (let i = 0; i <= 140; i++) {
      const freq = -75 + (i / 140) * 150;
      const v = twoSiteExchangeIntensity(freq, sepHz, kRate, pA, 3.0);
      if (v > maxV) maxV = v;
      pts.push({ x: 24 + (i / 140) * 372, v });
    }
    const norm = maxV || 1;
    return pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${(156 - (p.v / norm) * 124).toFixed(1)}`)
      .join(' ');
  }, [kRate, pA]);

  const regime =
    kRate < kc * 0.35
      ? 'Slow exchange (two resolved sites)'
      : kRate > kc * 2.5
        ? 'Fast exchange (motionally narrowed average)'
        : 'Near coalescence (broadened hump)';

  const avgFreq = pA * -30 + (1 - pA) * 30;
  const avgX = 24 + ((avgFreq + 75) / 150) * 372;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
          <span className="font-mono text-slate-700 tabular-nums">
            k = {kRate >= 1000 ? `${(kRate / 1000).toFixed(1)}k` : kRate.toFixed(1)} s⁻¹ · k_c = {kc.toFixed(0)} s⁻¹
          </span>
          <span className="font-medium text-[#0D7A72]">{regime}</span>
        </div>

        <svg viewBox="0 0 420 185" className="w-full h-auto" aria-label="Variable temperature NMR lineshape">
          <line x1="24" y1="156" x2="396" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Frozen site markers */}
          <line x1={24 + ((45) / 150) * 372} y1="24" x2={24 + ((45) / 150) * 372} y2="156" stroke="#CBD5E1" strokeDasharray="3 3" />
          <line x1={24 + ((105) / 150) * 372} y1="24" x2={24 + ((105) / 150) * 372} y2="156" stroke="#CBD5E1" strokeDasharray="3 3" />
          {/* Weighted average marker */}
          <line x1={avgX} y1="24" x2={avgX} y2="156" stroke="#B45309" strokeOpacity="0.5" strokeDasharray="2 4" />
          <path d={path} fill="none" stroke="#0D7A72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x={24 + ((45) / 150) * 372} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Site A</text>
          <text x={24 + ((105) / 150) * 372} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">Site B</text>
          <text x={avgX} y="19" fontSize="10" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">δ_avg</text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="vt-temp"
          label="Temperature T"
          value={tempK}
          min={180}
          max={420}
          step={5}
          unit="K"
          onChange={setTempK}
        />
        <SliderControl
          id="vt-pop"
          label="Site A population fraction (p_A)"
          value={pA}
          min={0.1}
          max={0.9}
          step={0.05}
          displayValue={pA.toFixed(2)}
          onChange={setPA}
        />
        <div className="flex flex-wrap gap-2">
          {[
            ['Frozen (200 K)', 200],
            ['Coalescence (280 K)', 280],
            ['Fast avg (380 K)', 380],
          ].map(([label, t]) => (
            <button
              key={label as string}
              type="button"
              onClick={() => setTempK(t as number)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
