import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { hydrogenBalmerFraction, sahaHydrogenIonFraction } from '@/src/utils/physics';

export function BoltzmannVisualizer() {
  const [tempK, setTempK] = useState(9800);
  const logPe = 2.0;

  const { balmerPath, neutralPath, peakT } = useMemo(() => {
    let maxB = 0;
    let maxT = 9800;
    const rawB: number[] = [];
    const rawN: number[] = [];
    for (let i = 0; i <= 100; i++) {
      const T = 3000 + (i / 100) * 22000;
      const b = hydrogenBalmerFraction(T, logPe);
      const n = 1 - sahaHydrogenIonFraction(T, logPe);
      rawB.push(b);
      rawN.push(n);
      if (b > maxB) {
        maxB = b;
        maxT = T;
      }
    }
    const normB = maxB || 1;
    const toPath = (arr: number[], scale: number) =>
      arr
        .map((v, i) => {
          const x = 36 + (i / 100) * 356;
          const y = 156 - (v / scale) * 122;
          return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');
    return {
      balmerPath: toPath(rawB, normB),
      neutralPath: toPath(rawN, 1),
      peakT: maxT,
    };
  }, []);

  const mx = 36 + ((tempK - 3000) / 22000) * 356;
  const xIon = sahaHydrogenIonFraction(tempK, logPe);
  const curBalmer = hydrogenBalmerFraction(tempK, logPe);
  const maxBalmer = hydrogenBalmerFraction(peakT, logPe) || 1;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 194" className="w-full h-auto" aria-label="Balmer peak combining Boltzmann and Saha">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />

          <path d={neutralPath} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d={balmerPath} fill="#2B4696" fillOpacity="0.1" stroke="#2B4696" strokeWidth="2.6" />

          <line x1={mx} y1="24" x2={mx} y2="156" stroke="#2B4696" strokeOpacity="0.45" strokeDasharray="3 3" />
          <circle cx={mx} cy={156 - (curBalmer / maxBalmer) * 122} r="5.5" fill="#2B4696" stroke="#FFFFFF" strokeWidth="2" />

          {[3000, 7500, 10000, 15000, 20000, 25000].map((t) => (
            <text
              key={t}
              x={36 + ((t - 3000) / 22000) * 356}
              y="172"
              fontSize="9.5"
              fill="#64748B"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
            >
              {t / 1000}k
            </text>
          ))}
          <text x="214" y="187" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid: Balmer n=2 fraction · Dashed: Neutral H I fraction
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div>
            <span className="text-slate-500 block">Neutral H I</span>
            <span className="font-semibold text-slate-900">{((1 - xIon) * 100).toFixed(1)}%</span>
          </div>
          <div>
            <span className="text-slate-500 block">Ionized H II</span>
            <span className="font-semibold text-slate-900">{(xIon * 100).toFixed(1)}%</span>
          </div>
          <div>
            <span className="text-slate-500 block">Balmer peak</span>
            <span className="font-semibold text-[#2B4696]">~{Math.round(peakT / 100) * 100} K (A0V)</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="boltz-temp"
          label="Stellar temperature T"
          value={tempK}
          min={3000}
          max={25000}
          step={200}
          unit="K"
          accentColor="#2B4696"
          onChange={setTempK}
        />
        <div className="flex flex-wrap gap-2">
          {[
            ['G2V Sun (5800 K)', 5800],
            ['A0V Peak (9800 K)', 9800],
            ['O5V (24000 K)', 24000],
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

export function SahaVisualizer() {
  const [tempK, setTempK] = useState(9500);
  const [logPe, setLogPe] = useState(2.0);

  const curveDwarf = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const T = 4000 + (i / 90) * 16000;
      const xIon = sahaHydrogenIonFraction(T, 3.0);
      pts.push(`${i === 0 ? 'M' : 'L'}${(36 + (i / 90) * 356).toFixed(1)},${(156 - xIon * 124).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const curveActive = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const T = 4000 + (i / 90) * 16000;
      const xIon = sahaHydrogenIonFraction(T, logPe);
      pts.push(`${i === 0 ? 'M' : 'L'}${(36 + (i / 90) * 356).toFixed(1)},${(156 - xIon * 124).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [logPe]);

  const xIon = sahaHydrogenIonFraction(tempK, logPe);
  const mx = 36 + ((tempK - 4000) / 16000) * 356;
  const my = 156 - xIon * 124;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 192" className="w-full h-auto" aria-label="Saha ionization equilibrium curve">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1={156 - 62} x2="392" y2={156 - 62} stroke="#E2E8F0" strokeDasharray="3 4" />

          {/* Reference dwarf log Pe = 3 */}
          <path d={curveDwarf} fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 4" />
          {/* Active pressure curve */}
          <path d={curveActive} fill="none" stroke="#2B4696" strokeWidth="2.6" />
          <circle cx={mx} cy={my} r="6" fill="#2B4696" stroke="#FFFFFF" strokeWidth="2" />

          {[4000, 8000, 12000, 16000, 20000].map((t) => (
            <text
              key={t}
              x={36 + ((t - 4000) / 16000) * 356}
              y="172"
              fontSize="10"
              fill="#64748B"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
            >
              {t / 1000}k K
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid: selected log P_e · Dashed: reference dwarf (log P_e = 3.0)
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between text-xs font-mono tabular-nums text-slate-700">
          <span>Ionization fraction X_ion: <strong>{(xIon * 100).toFixed(1)}%</strong></span>
          <span>log₁₀(P_e) = {logPe.toFixed(1)} dyn cm⁻²</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="saha-t"
          label="Temperature T"
          value={tempK}
          min={4000}
          max={20000}
          step={250}
          unit="K"
          accentColor="#2B4696"
          onChange={setTempK}
        />
        <SliderControl
          id="saha-pe"
          label="Electron pressure log₁₀(P_e)"
          value={logPe}
          min={-1}
          max={4}
          step={0.1}
          displayValue={logPe.toFixed(1)}
          accentColor="#2B4696"
          onChange={setLogPe}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLogPe(0.0)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Supergiant (log P_e = 0)
          </button>
          <button
            type="button"
            onClick={() => setLogPe(3.0)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Dwarf (log P_e = 3)
          </button>
        </div>
      </div>
    </div>
  );
}
