import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import {
  planckBlambdaNormalized,
  planckBnuNormalized,
  wienLambdaMaxNm,
  wienNuBnuPeakLambdaNm,
  wienNuPeakLambdaNm,
} from '@/src/utils/physics';

export function SedRepresentationVisualizer() {
  const [tempK, setTempK] = useState(5800);
  const [showBlam, setShowBlam] = useState(true);
  const [showBnu, setShowBnu] = useState(true);
  const [showNuBnu, setShowNuBnu] = useState(true);

  const minLog = 2.1; // ~125 nm
  const maxLog = 3.5; // ~3160 nm
  const toX = (lam: number) => 36 + ((Math.log10(lam) - minLog) / (maxLog - minLog)) * 356;

  const { pLam, pNu, pNuBnu } = useMemo(() => {
    const build = (fn: (lam: number) => number) => {
      const pts: string[] = [];
      let maxV = 0;
      const raw: Array<{ x: number; v: number }> = [];
      for (let i = 0; i <= 100; i++) {
        const lam = 10 ** (minLog + (i / 100) * (maxLog - minLog));
        const v = fn(lam);
        if (v > maxV) maxV = v;
        raw.push({ x: toX(lam), v });
      }
      const norm = maxV || 1;
      for (let i = 0; i < raw.length; i++) {
        pts.push(`${i === 0 ? 'M' : 'L'}${raw[i].x.toFixed(1)},${(156 - (raw[i].v / norm) * 124).toFixed(1)}`);
      }
      return pts.join(' ');
    };

    return {
      pLam: build((l) => planckBlambdaNormalized(l, tempK)),
      pNu: build((l) => planckBnuNormalized(l, tempK)),
      pNuBnu: build((l) => (1 / l) * planckBnuNormalized(l, tempK)),
    };
  }, [tempK]);

  const peakLam = wienLambdaMaxNm(tempK);
  const peakNuBnu = wienNuBnuPeakLambdaNm(tempK);
  const peakNu = wienNuPeakLambdaNm(tempK);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 194" className="w-full h-auto" aria-label="Planck curves in Blambda, Bnu, and nuBnu representations">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="22" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />

          {showBlam && (
            <>
              <path d={pLam} fill="none" stroke="#2B4696" strokeWidth="2.4" />
              <line x1={toX(peakLam)} y1="28" x2={toX(peakLam)} y2="156" stroke="#2B4696" strokeOpacity="0.35" strokeDasharray="3 3" />
            </>
          )}
          {showNuBnu && (
            <>
              <path d={pNuBnu} fill="none" stroke="#0D7A72" strokeWidth="2.2" strokeDasharray="6 3" />
              <line x1={toX(peakNuBnu)} y1="28" x2={toX(peakNuBnu)} y2="156" stroke="#0D7A72" strokeOpacity="0.35" strokeDasharray="3 3" />
            </>
          )}
          {showBnu && (
            <>
              <path d={pNu} fill="none" stroke="#B45309" strokeWidth="2.2" strokeDasharray="2 3" />
              <line x1={toX(peakNu)} y1="28" x2={toX(peakNu)} y2="156" stroke="#B45309" strokeOpacity="0.35" strokeDasharray="3 3" />
            </>
          )}

          {[200, 400, 700, 1000, 2000].map((lam) => (
            <text key={lam} x={toX(lam)} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {lam}
            </text>
          ))}
          <text x="214" y="187" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Wavelength λ (nm, log scale)
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div>
            <span className="text-[#2B4696] block">Peak B_λ</span>
            <span className="font-semibold text-slate-900">{Math.round(peakLam)} nm</span>
          </div>
          <div>
            <span className="text-[#0D7A72] block">Peak νB_ν</span>
            <span className="font-semibold text-slate-900">{Math.round(peakNuBnu)} nm</span>
          </div>
          <div>
            <span className="text-[#B45309] block">Peak B_ν</span>
            <span className="font-semibold text-slate-900">{Math.round(peakNu)} nm</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="sed-temp"
          label="Effective temperature T_eff"
          value={tempK}
          min={3000}
          max={12000}
          step={200}
          unit="K"
          accentColor="#2B4696"
          onChange={setTempK}
        />

        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">Visible curves</p>
          {[
            ['B_λ(T)', showBlam, setShowBlam, '#2B4696'],
            ['νB_ν = λB_λ', showNuBnu, setShowNuBnu, '#0D7A72'],
            ['B_ν(T)', showBnu, setShowBnu, '#B45309'],
          ].map(([label, checked, setter, color]) => (
            <label key={label as string} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={checked as boolean}
                onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)}
                className="w-4 h-4 rounded accent-slate-900"
              />
              <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: color as string }} />
              <span className="font-mono text-xs">{label as string}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CompositeSedVisualizer() {
  const [electronP, setElectronP] = useState(2.4);
  const [starWeight, setStarWeight] = useState(0.75);
  const [xrayTempKev, setXrayTempKev] = useState(3.5);

  const alphaThin = -(electronP - 1) / 2;

  const { synchPath, bbPath, ffPath, sumPath } = useMemo(() => {
    const build = (fn: (logNu: number) => number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 110; i++) {
        const logNu = 8 + (i / 110) * 11; // 10^8 Hz (radio) to 10^19 Hz (X-ray)
        const v = Math.max(-4, Math.min(2, fn(logNu)));
        const x = 36 + (i / 110) * 356;
        const y = 154 - ((v + 4) / 6) * 124;
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const synch = (logNu: number) => {
      const x = logNu - 10.2;
      if (x < 0) return 0.5 + 2.5 * x;
      return 0.5 + alphaThin * x;
    };
    const bb = (logNu: number) => {
      const nu = 10 ** logNu;
      const peak = 5e14;
      const r = nu / peak;
      const val = starWeight * 3.5 * (r ** 3) / Math.max(1e-6, Math.exp(Math.min(40, r * 2.8)) - 1);
      return Math.log10(Math.max(1e-6, val)) + 0.6;
    };
    const ff = (logNu: number) => {
      const energyKev = (4.135e-18) * 10 ** logNu;
      const cut = Math.exp(-Math.min(30, energyKev / xrayTempKev));
      return Math.log10(Math.max(1e-6, 0.45 * cut)) + 0.1;
    };

    return {
      synchPath: build(synch),
      bbPath: build(bb),
      ffPath: build(ff),
      sumPath: build((l) => Math.log10(10 ** synch(l) + 10 ** bb(l) + 10 ** ff(l))),
    };
  }, [alphaThin, starWeight, xrayTempKev]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 192" className="w-full h-auto" aria-label="Composite multi-band SED">
          <line x1="36" y1="154" x2="392" y2="154" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="22" x2="36" y2="154" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={synchPath} fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={bbPath} fill="none" stroke="#0D7A72" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={ffPath} fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 3" />
          <path d={sumPath} fill="none" stroke="#2B4696" strokeWidth="2.6" />

          {[
            ['Radio', 9],
            ['IR', 12.5],
            ['Optical', 14.7],
            ['X-ray', 17.6],
          ].map(([label, logNu]) => (
            <text
              key={label as string}
              x={36 + (((logNu as number) - 8) / 11) * 356}
              y="172"
              fontSize="10"
              fill="#64748B"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
            >
              {label}
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid: total SED · Dashed: Synchrotron, Blackbody, Bremsstrahlung
          </text>
        </svg>
        <div className="mt-3 pt-3 border-t border-slate-200 text-xs font-mono tabular-nums text-slate-600 flex justify-between">
          <span>α_thin = -(p − 1)/2 = {alphaThin.toFixed(2)}</span>
          <span>Cutoff: kT_e = {xrayTempKev.toFixed(1)} keV</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="sed-p"
          label="Electron index p"
          value={electronP}
          min={1.6}
          max={3.6}
          step={0.1}
          displayValue={electronP.toFixed(1)}
          accentColor="#2B4696"
          onChange={setElectronP}
        />
        <SliderControl
          id="sed-star"
          label="Stellar blackbody weight"
          value={starWeight}
          min={0.1}
          max={1.5}
          step={0.05}
          displayValue={starWeight.toFixed(2)}
          accentColor="#0D7A72"
          onChange={setStarWeight}
        />
        <SliderControl
          id="sed-kt"
          label="Corona temperature kT_e"
          value={xrayTempKev}
          min={0.5}
          max={12}
          step={0.5}
          unit="keV"
          displayValue={xrayTempKev.toFixed(1)}
          accentColor="#2B4696"
          onChange={setXrayTempKev}
        />
      </div>
    </div>
  );
}
