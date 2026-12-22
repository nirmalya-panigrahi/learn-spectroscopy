import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { calculateFermiDoublet, calculateIsotopeShift } from '@/src/utils/physics';

type VibMode = 'symmetric' | 'antisymmetric' | 'bend';

export function IrSymmetryVisualizer() {
  const [mode, setMode] = useState<VibMode>('antisymmetric');

  const meta: Record<VibMode, { ir: number; raman: number; label: string; sym: string; desc: string }> = {
    symmetric: {
      ir: 0,
      raman: 100,
      label: 'Symmetric stretch (O← C →O)',
      sym: 'gerade (g) · dμ/dQ = 0',
      desc: 'Both oxygens pull outward together, so opposing dipoles cancel at every moment. Silent in IR, bright in Raman.',
    },
    antisymmetric: {
      ir: 100,
      raman: 0,
      label: 'Antisymmetric stretch (O← C ←O)',
      sym: 'ungerade (u) · dμ/dQ ≠ 0',
      desc: 'One C=O shortens while the other lengthens, oscillating the dipole moment strongly. Bright in IR (~2349 cm⁻¹), silent in Raman.',
    },
    bend: {
      ir: 78,
      raman: 0,
      label: 'Bending scissor (O↑ C↓ O↑)',
      sym: 'ungerade (u) · dμ/dQ ≠ 0',
      desc: 'Oxygens bend off-axis while carbon moves opposite, creating a perpendicular dipole oscillation. Active in IR (~667 cm⁻¹).',
    },
  };

  const info = meta[mode];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 195" className="w-full h-auto" aria-label="CO2 normal mode and IR vs Raman activity">
          {/* Molecule */}
          <text x="210" y="20" fontSize="11" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            {info.label}
          </text>
          <line x1="120" y1="74" x2="300" y2="74" stroke="#64748B" strokeWidth="3.5" />
          <line x1="120" y1="80" x2="300" y2="80" stroke="#64748B" strokeWidth="3.5" />

          {/* Atoms */}
          <circle cx="115" cy="77" r="18" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
          <text x="115" y="81" fontSize="12" fontWeight="600" fill="#991B1B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">O</text>

          <circle cx="210" cy="77" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <text x="210" y="81" fontSize="12" fontWeight="600" fill="#0F172A" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">C</text>

          <circle cx="305" cy="77" r="18" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
          <text x="305" y="81" fontSize="12" fontWeight="600" fill="#991B1B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">O</text>

          {/* Displacement arrows */}
          {mode === 'symmetric' && (
            <g stroke="#0D7A72" strokeWidth="2.5" fill="#0D7A72">
              <line x1="92" y1="77" x2="62" y2="77" />
              <polygon points="62,77 70,72 70,82" />
              <line x1="328" y1="77" x2="358" y2="77" />
              <polygon points="358,77 350,72 350,82" />
            </g>
          )}
          {mode === 'antisymmetric' && (
            <g stroke="#0D7A72" strokeWidth="2.5" fill="#0D7A72">
              <line x1="92" y1="77" x2="64" y2="77" />
              <polygon points="64,77 72,72 72,82" />
              <line x1="210" y1="48" x2="238" y2="48" />
              <polygon points="238,48 230,43 230,53" />
              <line x1="305" y1="48" x2="277" y2="48" />
              <polygon points="277,48 285,43 285,53" />
            </g>
          )}
          {mode === 'bend' && (
            <g stroke="#0D7A72" strokeWidth="2.5" fill="#0D7A72">
              <line x1="115" y1="54" x2="115" y2="30" />
              <polygon points="115,30 110,38 120,38" />
              <line x1="210" y1="100" x2="210" y2="122" />
              <polygon points="210,122 205,114 215,114" />
              <line x1="305" y1="54" x2="305" y2="30" />
              <polygon points="305,30 300,38 310,38" />
            </g>
          )}

          {/* IR vs Raman bars */}
          <text x="50" y="148" fontSize="11" fill="#334155" fontFamily="IBM Plex Mono, monospace">IR Activity</text>
          <rect x="148" y="137" width="210" height="14" rx="4" fill="#E2E8F0" />
          <rect x="148" y="137" width={(info.ir / 100) * 210} height="14" rx="4" fill="#0D7A72" />
          <text x="366" y="148" fontSize="10" fill="#0D7A72" fontFamily="IBM Plex Mono, monospace">
            {info.ir > 0 ? 'Active' : 'Silent'}
          </text>

          <text x="50" y="176" fontSize="11" fill="#334155" fontFamily="IBM Plex Mono, monospace">Raman</text>
          <rect x="148" y="165" width="210" height="14" rx="4" fill="#E2E8F0" />
          <rect x="148" y="165" width={(info.raman / 100) * 210} height="14" rx="4" fill="#2B4696" />
          <text x="366" y="176" fontSize="10" fill="#2B4696" fontFamily="IBM Plex Mono, monospace">
            {info.raman > 0 ? 'Active' : 'Silent'}
          </text>
        </svg>
        <p className="mt-3 text-xs text-slate-600 leading-relaxed">{info.desc}</p>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <p className="text-sm font-medium text-slate-700">Select normal mode</p>
        <div className="space-y-2">
          {(
            [
              ['symmetric', 'Symmetric stretch'],
              ['antisymmetric', 'Antisymmetric stretch'],
              ['bend', 'Bending scissor'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                mode === key
                  ? 'bg-[#EBF6F5] border-[#0D7A72] text-[#0D7A72]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-xs font-mono text-slate-500 pt-2 border-t border-slate-200">
          {info.sym}
        </p>
      </div>
    </div>
  );
}

export function FermiIsotopeVisualizer() {
  const [couplingW, setCouplingW] = useState(42);
  const [massRatio, setMassRatio] = useState(1.0);

  const baseFund = 2785;
  const baseOver = 2760;
  const shiftedFund = calculateIsotopeShift(baseFund, massRatio);
  const fermi = calculateFermiDoublet(baseFund, baseOver, couplingW);

  const toX = (cm: number) => 28 + ((cm - 1900) / 1100) * 364;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Fermi doublet repulsion and isotope shift">
          <line x1="28" y1="154" x2="392" y2="154" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Unperturbed ghosts */}
          <line x1={toX(baseFund)} y1="154" x2={toX(baseFund)} y2="54" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1={toX(baseOver)} y1="154" x2={toX(baseOver)} y2="128" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Fermi doublet */}
          <line
            x1={toX(fermi.nuMinus)}
            y1="154"
            x2={toX(fermi.nuMinus)}
            y2={154 - fermi.fracMinus * 112}
            stroke="#0D7A72"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1={toX(fermi.nuPlus)}
            y1="154"
            x2={toX(fermi.nuPlus)}
            y2={154 - fermi.fracPlus * 112}
            stroke="#0D7A72"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x={toX(fermi.nuMinus) - 4} y={144 - fermi.fracMinus * 112} fontSize="10" fill="#0D7A72" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
            {Math.round(fermi.nuMinus)}
          </text>
          <text x={toX(fermi.nuPlus) + 4} y={144 - fermi.fracPlus * 112} fontSize="10" fill="#0D7A72" textAnchor="start" fontFamily="IBM Plex Mono, monospace">
            {Math.round(fermi.nuPlus)}
          </text>

          {/* Isotope shifted fundamental */}
          {Math.abs(massRatio - 1) > 0.03 && (
            <g>
              <line
                x1={toX(shiftedFund)}
                y1="154"
                x2={toX(shiftedFund)}
                y2="60"
                stroke="#B45309"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x={toX(shiftedFund)} y="48" fontSize="10" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                iso {Math.round(shiftedFund)} cm⁻¹
              </text>
            </g>
          )}

          {[2000, 2250, 2500, 2750, 3000].map((v) => (
            <text key={v} x={toX(v)} y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              {v}
            </text>
          ))}
          <text x="210" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Wavenumber (cm⁻¹)
          </text>
        </svg>
        <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap justify-between gap-2 text-xs font-mono tabular-nums text-slate-600">
          <span>Splitting: {Math.round(fermi.nuPlus - fermi.nuMinus)} cm⁻¹</span>
          <span>Δν_isotope: {Math.round(shiftedFund - baseFund)} cm⁻¹</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="fermi-w"
          label="Anharmonic coupling W"
          value={couplingW}
          min={0}
          max={55}
          step={1}
          unit="cm⁻¹"
          onChange={setCouplingW}
        />
        <SliderControl
          id="iso-mu"
          label="Reduced mass ratio (μ_iso / μ_orig)"
          value={massRatio}
          min={0.9}
          max={1.9}
          step={0.05}
          displayValue={massRatio.toFixed(2)}
          onChange={setMassRatio}
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMassRatio(1.0)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            ¹H (1.00)
          </button>
          <button
            type="button"
            onClick={() => setMassRatio(1.85)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            ²H / D (~1.85)
          </button>
        </div>
      </div>
    </div>
  );
}

export function UvVisVisualizer() {
  const [twistDeg, setTwistDeg] = useState(0);
  const [et30, setEt30] = useState(34);

  const cosT = Math.cos((twistDeg * Math.PI) / 180);
  const piLambda = 285 - (1 - Math.abs(cosT)) * 55 + (et30 - 30) * 0.45;
  const piEps = Math.max(0.14, cosT * cosT);
  const nLambda = 365 - (et30 - 30) * 1.15;

  const { piPath, nPath } = useMemo(() => {
    const build = (center: number, width: number, amp: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= 100; i++) {
        const lam = 190 + (i / 100) * 260;
        const yVal = amp * Math.exp(-((lam - center) ** 2) / (2 * width * width));
        const x = 32 + (i / 100) * 360;
        const y = 156 - yVal * 124;
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };
    return {
      piPath: build(piLambda, 22, piEps),
      nPath: build(nLambda, 18, 0.24),
    };
  }, [piLambda, nLambda, piEps]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="UV-Vis pi-to-pi* and n-to-pi* absorption curves">
          <line x1="32" y1="156" x2="392" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="32" y1="22" x2="32" y2="156" stroke="#94A3B8" strokeWidth="1.2" />

          <path d={piPath} fill="#0D7A72" fillOpacity="0.14" stroke="#0D7A72" strokeWidth="2.5" />
          <path d={nPath} fill="#B45309" fillOpacity="0.15" stroke="#B45309" strokeWidth="2.2" strokeDasharray="5 3" />

          <text x={32 + ((piLambda - 190) / 260) * 360} y="24" fontSize="10" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            π→π* ({Math.round(piLambda)} nm)
          </text>
          <text x={32 + ((nLambda - 190) / 260) * 360} y="118" fontSize="10" fill="#B45309" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            n→π* ({Math.round(nLambda)} nm)
          </text>

          {[200, 250, 300, 350, 400, 450].map((lam) => (
            <text
              key={lam}
              x={32 + ((lam - 190) / 260) * 360}
              y="172"
              fontSize="10"
              fill="#64748B"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
            >
              {lam}
            </text>
          ))}
          <text x="212" y="186" fontSize="10" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Wavelength λ (nm)
          </text>
        </svg>
        <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap justify-between gap-2 text-xs text-slate-600">
          <span>
            Relative <span className="font-mono">ε(π→π*)</span>: <strong className="font-mono text-slate-900 tabular-nums">{(piEps * 100).toFixed(0)}%</strong>
          </span>
          <span>Notice the opposing solvent shift directions.</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="uv-twist"
          label="Conjugation twist angle θ"
          value={twistDeg}
          min={0}
          max={90}
          step={5}
          unit="°"
          onChange={setTwistDeg}
        />
        <SliderControl
          id="uv-et30"
          label="Solvent polarity E_T(30)"
          value={et30}
          min={30}
          max={63}
          step={1}
          onChange={setEt30}
        />
        <div className="flex flex-wrap gap-2">
          {[
            ['Hexane (31)', 31],
            ['Ethanol (52)', 52],
            ['Water (63)', 63],
          ].map(([label, val]) => (
            <button
              key={label as string}
              type="button"
              onClick={() => setEt30(val as number)}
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
