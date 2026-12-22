import { useMemo, useState } from 'react';
import { SliderControl } from '@/src/components/SliderControl';
import { calculateIsotopeEnvelope } from '@/src/utils/physics';

export function IsotopeEnvelopeVisualizer() {
  const [chlorines, setChlorines] = useState(1);
  const [bromines, setBromines] = useState(0);
  const [sulfurs, setSulfurs] = useState(0);
  const [carbons, setCarbons] = useState(6);
  const [chargeZ, setChargeZ] = useState(1);

  const peaks = useMemo(
    () => calculateIsotopeEnvelope({ carbons, chlorines, bromines, sulfurs }),
    [carbons, chlorines, bromines, sulfurs],
  );

  const baseMz = 100 / chargeZ;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3 font-mono tabular-nums text-slate-600">
          <span>Spacing Δ(m/z) = {(1.003 / chargeZ).toFixed(3)}</span>
          <span className="text-[#0D7A72] font-medium">z = +{chargeZ}</span>
        </div>

        <svg viewBox="0 0 420 190" className="w-full h-auto" aria-label="Mass spectrometry isotope envelope">
          <line x1="30" y1="154" x2="392" y2="154" stroke="#94A3B8" strokeWidth="1.2" />
          {[0, 50, 100].map((ab) => {
            const y = 154 - (ab / 100) * 116;
            return (
              <g key={ab}>
                <line x1="30" y1={y} x2="392" y2={y} stroke="#E2E8F0" strokeDasharray="3 4" />
                <text x="24" y={y + 4} fontSize="9.5" fill="#64748B" textAnchor="end" fontFamily="IBM Plex Mono, monospace">{ab}%</text>
              </g>
            );
          })}
          {peaks.map((p) => {
            const x = 58 + p.offset * 46;
            if (x > 382) return null;
            const y = 154 - (p.abundance / 100) * 116;
            return (
              <g key={p.offset}>
                <line x1={x} y1="154" x2={x} y2={y} stroke="#0D7A72" strokeWidth="4" strokeLinecap="round" />
                <text x={x} y={y - 7} fontSize="9.5" fill="#0F172A" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  {p.abundance.toFixed(0)}%
                </text>
                <text x={x} y="170" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  M{p.offset === 0 ? '' : `+${p.offset}`}
                </text>
                <text x={x} y="182" fontSize="8.5" fill="#94A3B8" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  {(baseMz + p.offset / chargeZ).toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
          <span>[M+H]+: +1.01</span>
          <span>[M+NH₄]+: +18.03</span>
          <span>[M+Na]+: +22.99</span>
          <span>[M+K]+: +38.96</span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <SliderControl id="ms-c" label="Carbons (C)" value={carbons} min={1} max={18} onChange={setCarbons} />
        <SliderControl id="ms-cl" label="Chlorines (Cl)" value={chlorines} min={0} max={3} onChange={setChlorines} />
        <SliderControl id="ms-br" label="Bromines (Br)" value={bromines} min={0} max={2} onChange={setBromines} />
        <SliderControl id="ms-s" label="Sulfurs (S)" value={sulfurs} min={0} max={2} onChange={setSulfurs} />

        <div className="pt-2">
          <p className="text-sm font-medium text-slate-700 mb-2">Charge state (z)</p>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[1, 2, 3].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setChargeZ(z)}
                className={`flex-1 py-1.5 text-xs font-mono font-medium rounded-md cursor-pointer ${
                  chargeZ === z ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                z = +{z}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function McLaffertyVisualizer() {
  const [distA, setDistA] = useState(2.2);
  const [cidEv, setCidEv] = useState(22);

  // Accessible below ~2.7 A
  const access = Math.max(0.05, Math.min(1, Math.exp(-((Math.max(0, distA - 2.1)) ** 2) / 0.9)));
  const fragRatio = Math.min(1, access * (cidEv / 40) * 1.15);
  const precursor = Math.max(0.08, 1 - fragRatio * 0.85);
  const secondary = Math.max(0.05, (cidEv / 60) * 0.55);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#FAFBFD] border border-slate-200 rounded-xl p-5 sm:p-6">
        <svg viewBox="0 0 420 185" className="w-full h-auto" aria-label="McLafferty transition state and fragment ladder">
          {/* Left: 6-membered ring schematic */}
          <text x="108" y="20" fontSize="11" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            6-membered TS geometry
          </text>
          <polygon points="62,62 128,48 164,96 130,146 66,138 42,96" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Dashed H-transfer bond */}
          <line
            x1={66}
            y1={138}
            x2={Math.min(145, 62 + (distA - 1.8) * 12)}
            y2={62}
            stroke={distA <= 2.7 ? '#0D7A72' : '#B45309'}
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <circle cx="62" cy="62" r="11" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="62" y="66" fontSize="10" fontWeight="600" fill="#991B1B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">O</text>
          <circle cx="66" cy="138" r="11" fill="#EBF6F5" stroke="#0D7A72" strokeWidth="1.6" />
          <text x="66" y="142" fontSize="9.5" fontWeight="600" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">γ-H</text>
          <text x="108" y="172" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
            d = {distA.toFixed(1)} Å ({distA <= 2.7 ? 'accessible' : 'too far'})
          </text>

          {/* Right: Fragmentation spectrum bars */}
          <line x1="220" y1="154" x2="396" y2="154" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="308" y="20" fontSize="11" fill="#475569" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
            Competing fragment ladder
          </text>

          <line x1="258" y1="154" x2="258" y2={154 - secondary * 112} stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <text x="258" y="170" fontSize="9.5" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">α-cleave</text>

          <line x1="312" y1="154" x2="312" y2={154 - fragRatio * 112} stroke="#0D7A72" strokeWidth="5" strokeLinecap="round" />
          <text x="312" y="170" fontSize="9.5" fill="#0D7A72" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">McL (OE)</text>

          <line x1="366" y1="154" x2="366" y2={154 - precursor * 112} stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <text x="366" y="170" fontSize="9.5" fill="#0F172A" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">M+•</text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <SliderControl
          id="mc-dist"
          label="γ-H to carbonyl O distance"
          value={distA}
          min={1.8}
          max={5.0}
          step={0.1}
          unit="Å"
          displayValue={distA.toFixed(1)}
          onChange={setDistA}
        />
        <SliderControl
          id="mc-cid"
          label="Collision energy (CID)"
          value={cidEv}
          min={5}
          max={60}
          step={1}
          unit="eV"
          onChange={setCidEv}
        />
        <p className="text-xs text-slate-600 leading-relaxed">
          Sterically locked ketones force <span className="font-mono">d &gt; 3.5 Å</span>, shutting down the McLafferty channel even when a γ-hydrogen exists.
        </p>
      </div>
    </div>
  );
}
