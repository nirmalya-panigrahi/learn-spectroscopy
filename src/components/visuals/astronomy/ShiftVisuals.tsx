import { useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { combineRedshifts, dopplerFactor } from '@/src/utils/physics';

export function RedshiftLockVisualizer() {
  const [zCosmo, setZCosmo] = useState(0.5);
  const [beta, setBeta] = useState(0.0);
  const [thetaDeg, setThetaDeg] = useState(25);

  const delta = dopplerFactor(beta, thetaDeg);
  const zPec = beta > 0 ? 1 / delta - 1 : 0;
  const zTot = combineRedshifts(zCosmo, zPec);
  const naiveSum = zCosmo + zPec;

  const restLines = [
    { name: 'Lyα', nm: 121.6 },
    { name: '[O II]', nm: 372.7 },
    { name: 'Hβ', nm: 486.1 },
    { name: 'Hα', nm: 656.3 },
  ];

  const minLog = 2.0; // 100 nm
  const maxLog = 3.6; // ~4000 nm
  const toX = (nm: number) => 30 + ((Math.log10(Math.max(100, nm)) - minLog) / (maxLog - minLog)) * 360;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 192" className="w-full h-auto" aria-label="Redshifted line comb in log wavelength space">
          {/* Visible band */}
          <rect x={toX(380)} y="26" width={toX(740) - toX(380)} height="126" fill="#EEF2FB" />
          <text x={(toX(380) + toX(740)) / 2} y="20" fontSize="9.5" fill="#2B4696" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            Optical
          </text>

          {/* Rest frame track */}
          <text x="30" y="54" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">Rest (z = 0)</text>
          <line x1="30" y1="68" x2="390" y2="68" stroke="#CBD5E1" strokeWidth="1.2" />
          {restLines.map((l) => (
            <g key={l.name}>
              <line x1={toX(l.nm)} y1="44" x2={toX(l.nm)} y2="68" stroke="#94A3B8" strokeWidth="2.4" />
              <text x={toX(l.nm)} y="82" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">{l.name}</text>
            </g>
          ))}

          {/* Observed track */}
          <text x="30" y="116" fontSize="10" fill="#2B4696" fontFamily="IBM Plex Mono, monospace">
            Observed (z_tot = {zTot.toFixed(2)})
          </text>
          <line x1="30" y1="138" x2="390" y2="138" stroke="#94A3B8" strokeWidth="1.2" />
          {restLines.map((l) => {
            const obsNm = l.nm * (1 + zTot);
            if (obsNm > 3950 || obsNm < 100) return null;
            return (
              <g key={l.name}>
                <line x1={toX(obsNm)} y1="112" x2={toX(obsNm)} y2="138" stroke="#2B4696" strokeWidth="2.8" />
                <text x={toX(obsNm)} y="152" fontSize="9.5" fill="#2B4696" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">{l.name}</text>
              </g>
            );
          })}

          {[100, 300, 1000, 3000].map((nm) => (
            <text key={nm} x={toX(nm)} y="176" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {nm} nm
            </text>
          ))}
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div>
            <span className="text-slate-500 block">Doppler δ</span>
            <span className="font-semibold text-slate-900">{delta.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Exact z_tot</span>
            <span className="font-semibold text-[#2B4696]">{zTot.toFixed(3)}</span>
          </div>
          <div>
            <span className="text-slate-500 block">Naive sum error</span>
            <span className="font-semibold text-amber-700">{(zTot - naiveSum).toFixed(3)}</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="z-cosmo" label="Cosmological redshift z_cosmo" value={zCosmo} min={0} max={4.5} step={0.1} displayValue={zCosmo.toFixed(1)} accentColor="#2B4696" onChange={setZCosmo} />
        <SliderControl id="z-beta" label="Relativistic jet speed β = v/c" value={beta} min={0} max={0.95} step={0.05} displayValue={beta.toFixed(2)} accentColor="#2B4696" onChange={setBeta} />
        <SliderControl id="z-theta" label="Viewing angle θ" value={thetaDeg} min={0} max={180} step={5} unit="°" accentColor="#2B4696" onChange={setThetaDeg} />
      </div>
    </div>
  );
}

export function SurfaceBrightnessVisualizer() {
  const [z, setZ] = useState(1.5);

  const tolmanPath = Array.from({ length: 81 }, (_, i) => {
    const zi = (i / 80) * 5;
    const val = 1 / (1 + zi) ** 4;
    return `${i === 0 ? 'M' : 'L'}${(36 + (i / 80) * 356).toFixed(1)},${(156 - val * 124).toFixed(1)}`;
  }).join(' ');

  const invSqPath = Array.from({ length: 81 }, (_, i) => {
    const zi = (i / 80) * 5;
    const val = 1 / (1 + zi) ** 2;
    return `${i === 0 ? 'M' : 'L'}${(36 + (i / 80) * 356).toFixed(1)},${(156 - val * 124).toFixed(1)}`;
  }).join(' ');

  const mx = 36 + (z / 5) * 356;
  const tolmanNow = 1 / (1 + z) ** 4;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Tolman surface brightness dimming">
          <line x1="36" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="36" y1="24" x2="36" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={invSqPath} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d={tolmanPath} fill="#2B4696" fillOpacity="0.1" stroke="#2B4696" strokeWidth="2.6" />
          <circle cx={mx} cy={156 - tolmanNow * 124} r="5.5" fill="#2B4696" stroke="#FFFFFF" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((zv) => (
            <text key={zv} x={36 + (zv / 5) * 356} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              z={zv}
            </text>
          ))}
          <text x="214" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Solid: (1+z)⁻⁴ Tolman dimming · Dashed: (1+z)⁻² reference
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 flex justify-between text-xs font-mono tabular-nums text-slate-700">
          <span>I_obs / I_emit: <strong>{(tolmanNow * 100).toFixed(2)}%</strong></span>
          <span>Dimming: <strong>{(2.5 * Math.log10((1 + z) ** 4)).toFixed(2)} mag</strong></span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl id="sb-z" label="Redshift z" value={z} min={0} max={5} step={0.1} displayValue={z.toFixed(1)} accentColor="#2B4696" onChange={setZ} />
        <p className="text-xs text-slate-600 leading-relaxed">
          At <span className="font-mono">z = 3</span>, a galaxy’s bolometric surface brightness drops by a factor of <span className="font-mono">4⁴ = 256×</span> (about <span className="font-mono">6.02 magnitudes</span> per square arcsecond).
        </p>
      </div>
    </div>
  );
}
