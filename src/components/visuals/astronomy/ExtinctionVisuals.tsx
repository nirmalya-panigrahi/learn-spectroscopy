import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { extinctionRatio } from '@/src/utils/physics';

export function ExtinctionCurveVisualizer() {
  const [aV, setAV] = useState(1.2);
  const [rV, setRV] = useState(3.1);
  const [bump, setBump] = useState(true);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const xInvUm = 0.5 + (i / 100) * 6.5;
      const lamNm = 1000 / xInvUm;
      const ratio = extinctionRatio(lamNm, rV, bump);
      const px = 36 + (i / 100) * 356;
      const py = 156 - Math.min(4.8, ratio) * (128 / 4.8);
      pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [rV, bump]);

  const ebv = aV / rV;
  const bumpX = 36 + ((4.6 - 0.5) / 6.5) * 356;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 192" className="w-full h-auto" aria-label="Dust extinction curve A_lambda / A_V">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1={bumpX} y1="24" x2={bumpX} y2="156" stroke="#CBD5E1" strokeDasharray="3 3" />
          <text x={bumpX} y="19" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">2175 Å</text>

          <path d={curvePath} fill="none" stroke="#2B4696" strokeWidth="2.6" strokeLinecap="round" />

          {[1, 2, 3, 4, 5, 6, 7].map((x) => (
            <text key={x} x={36 + ((x - 0.5) / 6.5) * 356} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {x}
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Inverse wavelength 1/λ (μm⁻¹) · IR left → UV right
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div>
            <span className="text-slate-500 block">E(B − V)</span>
            <span className="font-semibold text-[#2B4696]">{ebv.toFixed(2)} mag</span>
          </div>
          <div>
            <span className="text-slate-500 block">A_B</span>
            <span className="font-semibold text-slate-900">{(aV + ebv).toFixed(2)} mag</span>
          </div>
          <div>
            <span className="text-slate-500 block">Grain regime</span>
            <span className="font-semibold text-slate-900">{rV >= 4.2 ? 'Large / gray' : 'Diffuse ISM'}</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="ext-av" label="Visual extinction A_V" value={aV} min={0} max={5} step={0.1} unit="mag" displayValue={aV.toFixed(1)} accentColor="#2B4696" onChange={setAV} />
        <SliderControl id="ext-rv" label="Selective ratio R_V" value={rV} min={2.2} max={5.5} step={0.1} displayValue={rV.toFixed(1)} accentColor="#2B4696" onChange={setRV} />
        <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" checked={bump} onChange={(e) => setBump(e.target.checked)} className="w-4 h-4 rounded accent-[#2B4696]" />
          Include 2175 Å dust bump
        </label>
      </div>
    </div>
  );
}

export function AbsorptionEdgeVisualizer() {
  const [zAbs, setZAbs] = useState(2.2);
  const [logNH, setLogNH] = useState(17.5);
  const [showQe, setShowQe] = useState(true);

  const edgeNm = 91.2 * (1 + zAbs);
  const tauEdge = 10 ** (logNH - 17.2);

  const { transPath, qePath } = useMemo(() => {
    const tPts: string[] = [];
    const qPts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const lam = 150 + (i / 120) * 550; // 150 to 700 nm
      const tau = lam <= edgeNm ? tauEdge * (lam / edgeNm) ** 3 : 0;
      const qe = showQe ? Math.exp(-(((lam - 470) / 260) ** 4)) : 1;
      const trans = Math.exp(-Math.min(20, tau)) * qe;
      const x = 32 + (i / 120) * 360;
      tPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(156 - trans * 124).toFixed(1)}`);
      qPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(156 - qe * 124).toFixed(1)}`);
    }
    return { transPath: tPts.join(' '), qePath: qPts.join(' ') };
  }, [edgeNm, tauEdge, showQe]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Lyman limit photoelectric absorption edge">
          <line x1="32" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="32" y1="24" x2="32" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          {showQe && <path d={qePath} fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />}
          <path d={transPath} fill="#2B4696" fillOpacity="0.1" stroke="#2B4696" strokeWidth="2.5" />
          {edgeNm >= 150 && edgeNm <= 700 && (
            <text x={32 + ((edgeNm - 150) / 550) * 360} y="20" fontSize="9.5" fill="#2B4696" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              λ_edge = {Math.round(edgeNm)} nm
            </text>
          )}
          {[200, 300, 400, 500, 600, 700].map((lam) => (
            <text key={lam} x={32 + ((lam - 150) / 550) * 360} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {lam}
            </text>
          ))}
          <text x="212" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Observed wavelength λ (nm) · Dashed: detector QE envelope
          </text>
        </svg>
        <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between text-xs font-mono tabular-nums text-slate-700">
          <span>τ_edge ≈ {tauEdge > 100 ? '>100 (saturated)' : tauEdge.toFixed(2)}</span>
          <span>Lyman limit at z_abs = {zAbs.toFixed(1)}</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="edge-z" label="Absorber redshift z_abs" value={zAbs} min={0.8} max={5.0} step={0.1} displayValue={zAbs.toFixed(1)} accentColor="#2B4696" onChange={setZAbs} />
        <SliderControl id="edge-nh" label="H I column density log₁₀(N_H)" value={logNH} min={16.0} max={19.0} step={0.1} displayValue={logNH.toFixed(1)} accentColor="#2B4696" onChange={setLogNH} />
        <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" checked={showQe} onChange={(e) => setShowQe(e.target.checked)} className="w-4 h-4 rounded accent-[#2B4696]" />
          Overlay detector QE roll-off
        </label>
      </div>
    </div>
  );
}
