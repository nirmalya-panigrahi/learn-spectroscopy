import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { curveOfGrowthWidth, pseudoVoigt } from '@/src/utils/physics';

export function CurveOfGrowthVisualizer() {
  const [logN, setLogN] = useState(14.0);
  const [bKms, setBKms] = useState(12);
  const [logGamma, setLogGamma] = useState(-3.0);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const n = 11 + (i / 100) * 10; // 11 to 21
      const w = Math.log10(Math.max(1e-4, curveOfGrowthWidth(n, bKms, logGamma)));
      const x = 36 + (i / 100) * 356;
      const y = 156 - ((w + 2.2) / 4.2) * 124;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${Math.max(20, Math.min(156, y)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [bKms, logGamma]);

  const wNow = curveOfGrowthWidth(logN, bKms, logGamma);
  const mx = 36 + ((logN - 11) / 10) * 356;
  const my = Math.max(20, Math.min(156, 156 - ((Math.log10(Math.max(1e-4, wNow)) + 2.2) / 4.2) * 124));

  const regime =
    logN < 13.0
      ? 'Linear (optically thin: W ∝ N)'
      : logN < 17.5
        ? 'Flat plateau (saturated core)'
        : 'Damping wings (W ∝ √N)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span className="font-mono text-slate-600 tabular-nums">log₁₀(N) = {logN.toFixed(1)} cm⁻²</span>
          <span className="font-medium text-[#2B4696]">{regime}</span>
        </div>

        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Curve of growth">
          {/* Regime shading */}
          <rect x="36" y="24" width={((13 - 11) / 10) * 356} height="132" fill="#EBF6F5" fillOpacity="0.6" />
          <rect x={36 + ((13 - 11) / 10) * 356} y="24" width={((17.5 - 13) / 10) * 356} height="132" fill="#FEF3C7" fillOpacity="0.35" />
          <rect x={36 + ((17.5 - 11) / 10) * 356} y="24" width={((21 - 17.5) / 10) * 356} height="132" fill="#EEF2FB" fillOpacity="0.7" />

          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={curvePath} fill="none" stroke="#2B4696" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx={mx} cy={my} r="6" fill="#2B4696" stroke="#FFFFFF" strokeWidth="2" />

          {[11, 13, 15, 17, 19, 21].map((n) => (
            <text key={n} x={36 + ((n - 11) / 10) * 356} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              10^{n}
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Column density N (cm⁻²)
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="cog-n" label="Column density log₁₀(N)" value={logN} min={11} max={21} step={0.2} displayValue={logN.toFixed(1)} accentColor="#2B4696" onChange={setLogN} />
        <SliderControl id="cog-b" label="Doppler parameter b" value={bKms} min={3} max={40} step={1} unit="km/s" accentColor="#2B4696" onChange={setBKms} />
        <SliderControl id="cog-g" label="Damping constant log₁₀(γ)" value={logGamma} min={-4.5} max={-1.5} step={0.1} displayValue={logGamma.toFixed(1)} accentColor="#2B4696" onChange={setLogGamma} />
      </div>
    </div>
  );
}

export function BroadeningVisualizer() {
  const [sigmaG, setSigmaG] = useState(0.7);
  const [gammaL, setGammaL] = useState(0.3);
  const [sep, setSep] = useState(2.0);

  const { c1Path, c2Path, sumPath } = useMemo(() => {
    const build = (fn: (dx: number) => number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 120; i++) {
        const dx = -5 + (i / 120) * 10;
        const v = fn(dx);
        pts.push(`${i === 0 ? 'M' : 'L'}${(28 + (i / 120) * 364).toFixed(1)},${(156 - Math.min(1.25, v) * 98).toFixed(1)}`);
      }
      return pts.join(' ');
    };
    return {
      c1Path: build((dx) => pseudoVoigt(dx + sep / 2, sigmaG, gammaL)),
      c2Path: build((dx) => 0.72 * pseudoVoigt(dx - sep / 2, sigmaG, gammaL)),
      sumPath: build(
        (dx) =>
          pseudoVoigt(dx + sep / 2, sigmaG, gammaL) +
          0.72 * pseudoVoigt(dx - sep / 2, sigmaG, gammaL),
      ),
    };
  }, [sigmaG, gammaL, sep]);

  const fwhm = 2.355 * sigmaG;
  const blended = sep < fwhm * 0.9;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap justify-between gap-2 text-xs mb-2">
          <span className="font-mono text-slate-600 tabular-nums">Δλ = {sep.toFixed(1)} · Core FWHM ≈ {fwhm.toFixed(1)}</span>
          <span className={`font-medium ${blended ? 'text-amber-700' : 'text-[#2B4696]'}`}>
            {blended ? 'Blended doublet' : 'Resolved components'}
          </span>
        </div>

        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Voigt broadening and doublet blending">
          <line x1="28" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={c1Path} fill="none" stroke="#0D7A72" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={c2Path} fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d={sumPath} fill="none" stroke="#2B4696" strokeWidth="2.6" />
          <text x="210" y="178" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid: observed blend · Dashed: individual Voigt lines
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="voigt-g" label="Thermal / Gaussian width σ" value={sigmaG} min={0.2} max={1.8} step={0.1} displayValue={sigmaG.toFixed(1)} accentColor="#2B4696" onChange={setSigmaG} />
        <SliderControl id="voigt-l" label="Lorentzian damping γ" value={gammaL} min={0.05} max={1.5} step={0.05} displayValue={gammaL.toFixed(2)} accentColor="#2B4696" onChange={setGammaL} />
        <SliderControl id="voigt-sep" label="Doublet separation Δλ" value={sep} min={0.2} max={4.5} step={0.1} displayValue={sep.toFixed(1)} accentColor="#2B4696" onChange={setSep} />
      </div>
    </div>
  );
}
