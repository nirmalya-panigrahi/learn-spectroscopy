import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MathInline } from '@/src/components/MathText';
import {
  PERIODIC_ELEMENTS,
  type ElementCategory,
  type ElementSpectroscopy,
  type SpectralRegion,
} from '@/src/data/periodicSpectroscopy';

const CATEGORY_STYLE: Record<ElementCategory, { bg: string; border: string; text: string; label: string }> = {
  nonmetal: { bg: 'bg-[#EBF6F5]', border: 'border-[#9AD0CB]', text: 'text-[#0D7A72]', label: 'Reactive nonmetal' },
  'noble-gas': { bg: 'bg-[#EEF2FB]', border: 'border-[#B9CBEF]', text: 'text-[#2B4696]', label: 'Noble gas' },
  alkali: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-900', label: 'Alkali metal' },
  alkaline: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-900', label: 'Alkaline earth' },
  metalloid: { bg: 'bg-slate-100', border: 'border-slate-300', text: 'text-slate-800', label: 'Metalloid' },
  halogen: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-900', label: 'Halogen' },
  metal: { bg: 'bg-stone-100', border: 'border-stone-300', text: 'text-stone-800', label: 'Post-transition' },
  transition: { bg: 'bg-blue-50/60', border: 'border-blue-200/80', text: 'text-slate-800', label: 'Transition metal' },
  lanthanide: { bg: 'bg-indigo-50/70', border: 'border-indigo-200', text: 'text-indigo-950', label: 'Lanthanide' },
  actinide: { bg: 'bg-rose-50/70', border: 'border-rose-200', text: 'text-rose-950', label: 'Actinide' },
};

/** Approximate RGB for visible/near-UV/near-IR wavelengths in the mini line barcode */
function wavelengthColor(nm: number): string {
  if (nm < 380) return '#6366F1'; // UV indicator
  if (nm < 440) return '#7C3AED';
  if (nm < 490) return '#2563EB';
  if (nm < 515) return '#0D9488';
  if (nm < 565) return '#16A34A';
  if (nm < 590) return '#CA8A04';
  if (nm < 625) return '#EA580C';
  if (nm < 740) return '#DC2626';
  return '#7F1D1D'; // IR indicator
}

function ElementInspector({ el }: { el: ElementSpectroscopy }) {
  const style = CATEGORY_STYLE[el.category];
  return (
    <section
      aria-label={`Spectroscopy details for ${el.name}`}
      className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 mb-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-xl border ${style.bg} ${style.border} flex flex-col items-center justify-center shrink-0`}>
            <span className="text-[10px] font-mono tabular-nums text-slate-500 leading-none">{el.z}</span>
            <span className={`font-display text-2xl font-semibold leading-tight ${style.text}`}>{el.symbol}</span>
          </div>
          <div>
            <p className="text-xs text-slate-500 tabular-nums">
              {style.label} · Mass {el.mass} u · {el.primaryBand}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
              {el.name}
            </h2>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">
            First ionization energy (<MathInline latex="\chi_1" />)
          </p>
          <p className="font-mono text-2xl font-semibold text-[#2B4696] tabular-nums">
            {el.ieEv.toFixed(2)} <span className="text-xs font-normal text-slate-500">eV</span>
          </p>
        </div>
      </div>

      {/* Mini spectral barcode strip */}
      <div className="py-5 border-b border-slate-100">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500 mb-2">
          <span>Representative diagnostic lines ({el.diagLine})</span>
          <span className="font-mono tabular-nums">120 nm (UV) → 900 nm (IR)</span>
        </div>

        {el.linesNm.length > 0 ? (
          <svg viewBox="0 0 600 46" className="w-full h-12 rounded-lg overflow-hidden" aria-label={`${el.name} emission barcode`}>
            <rect x="0" y="0" width="600" height="46" fill="#0F172A" />
            {el.linesNm.map((nm) => {
              const clamped = Math.max(120, Math.min(900, nm));
              const x = ((clamped - 120) / (900 - 120)) * 580 + 10;
              return (
                <g key={nm}>
                  <line x1={x} y1="4" x2={x} y2="30" stroke={wavelengthColor(nm)} strokeWidth="3.5" strokeLinecap="round" />
                  <text x={x} y="41" fontSize="8.5" fill="#CBD5E1" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                    {nm < 1000 ? Math.round(nm) : nm}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600">
            No standardized optical/UV line list available in laboratory archives—studied primarily via theoretical atomic calculations or nuclear α/γ decay spectroscopy.
          </div>
        )}
      </div>

      {/* Chemistry vs Astronomy Roles */}
      <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">NMR / Isotope key</p>
          <p className="font-mono text-xs text-slate-900">{el.nmrIsotope}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#0D7A72] mb-1">Chemistry spectroscopy</p>
          <p className="text-slate-700 leading-relaxed">{el.chemNote}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-[#2B4696] mb-1">Astronomy spectroscopy</p>
          <p className="text-slate-700 leading-relaxed">{el.astroNote}</p>
        </div>
      </div>
    </section>
  );
}

export function PeriodicTablePage() {
  const [selectedZ, setSelectedZ] = useState<number>(1);
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [bandFilter, setBandFilter] = useState<'All' | SpectralRegion>('All');
  const [query, setQuery] = useState('');

  const selectedEl = useMemo(
    () => PERIODIC_ELEMENTS.find((e) => e.z === selectedZ) ?? PERIODIC_ELEMENTS[0],
    [selectedZ],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PERIODIC_ELEMENTS.filter((el) => {
      const bandOk = bandFilter === 'All' || el.primaryBand === bandFilter;
      const queryOk =
        !q ||
        el.name.toLowerCase().includes(q) ||
        el.symbol.toLowerCase().includes(q) ||
        String(el.z) === q ||
        el.diagLine.toLowerCase().includes(q) ||
        el.chemNote.toLowerCase().includes(q) ||
        el.astroNote.toLowerCase().includes(q);
      return bandOk && queryOk;
    });
  }, [bandFilter, query]);

  const matchSet = useMemo(() => new Set(filtered.map((e) => e.z)), [filtered]);

  return (
    <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-12 py-8 sm:py-10 max-w-[1280px] w-full">
      <header className="mb-7 max-w-3xl">
        <p className="text-xs font-medium text-slate-500 mb-2">
          Reference Atlas · All 118 Elements (<MathInline latex="Z = 1\text{–}118" />)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
          Periodic Table of Spectroscopy
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Click any element to inspect its first ionization energy (<MathInline latex="\chi_1" /> for Saha equilibrium), representative emission/absorption wavelengths, NMR/MS signature, and role in Chemistry and Astronomy.
        </p>
      </header>

      {/* Controls toolbar */}
      <div className="mb-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by element, symbol, Balmer, NMR..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {(['All', 'Optical', 'UV', 'IR / Radio', 'Nuclear / Theory'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBandFilter(b)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  bandFilter === b ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                view === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView('table')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                view === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Full Table
            </button>
          </div>
        </div>
      </div>

      {/* Selected Element Detail Card */}
      <ElementInspector el={selectedEl} />

      {/* View 1: 18-Column Periodic Table Grid */}
      {view === 'grid' && (
        <section aria-label="18-column periodic table" className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 overflow-x-auto">
          <div
            className="grid gap-1 min-w-[920px]"
            style={{
              gridTemplateColumns: 'repeat(18, minmax(46px, 1fr))',
              gridTemplateRows: 'repeat(10, 48px)',
            }}
          >
            {/* Lanthanide / Actinide anchor labels */}
            <div style={{ gridRow: 6, gridColumn: 3 }} className="flex items-center justify-center text-[10px] font-mono text-slate-400">
              57–71
            </div>
            <div style={{ gridRow: 7, gridColumn: 3 }} className="flex items-center justify-center text-[10px] font-mono text-slate-400">
              89–103
            </div>

            {PERIODIC_ELEMENTS.map((el) => {
              const st = CATEGORY_STYLE[el.category];
              const isSelected = el.z === selectedZ;
              const isMatch = matchSet.has(el.z);
              return (
                <button
                  key={el.z}
                  type="button"
                  onClick={() => setSelectedZ(el.z)}
                  style={{ gridRow: el.row, gridColumn: el.col }}
                  title={`${el.z} ${el.name} — ${el.diagLine}`}
                  className={`rounded-md border text-left px-1 py-0.5 flex flex-col justify-between transition-transform cursor-pointer ${st.bg} ${
                    isSelected
                      ? 'border-slate-900 ring-2 ring-slate-900/20 scale-105 z-10'
                      : st.border
                  } ${isMatch ? 'opacity-100' : 'opacity-20'}`}
                >
                  <span className="text-[9px] font-mono tabular-nums text-slate-500 leading-none">
                    {el.z}
                  </span>
                  <span className={`text-xs font-semibold leading-none ${st.text}`}>
                    {el.symbol}
                  </span>
                  <span className="text-[8px] font-mono tabular-nums text-slate-500 leading-none">
                    {el.ieEv.toFixed(1)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Cell numbers show atomic number (top) and first ionization energy <MathInline latex="\chi_1" /> in eV (bottom). Scroll horizontally on narrow screens or switch to <strong>Full Table</strong>.
          </p>
        </section>
      )}

      {/* View 2: Full Searchable 118-Element Reference Table */}
      {view === 'table' && (
        <section aria-label="Full element spectroscopy table" className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold">
                <th className="py-3 px-3">Z</th>
                <th className="py-3 px-3">Element</th>
                <th className="py-3 px-3">χ₁ (eV)</th>
                <th className="py-3 px-3">Band</th>
                <th className="py-3 px-3">Key Diagnostic Line</th>
                <th className="py-3 px-3">NMR / Isotope</th>
                <th className="py-3 px-3 text-[#0D7A72]">Chemistry</th>
                <th className="py-3 px-3 text-[#2B4696]">Astronomy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((el) => (
                <tr
                  key={el.z}
                  onClick={() => setSelectedZ(el.z)}
                  className={`cursor-pointer transition-colors ${
                    el.z === selectedZ ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-2.5 px-3 font-mono tabular-nums text-slate-500">{el.z}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                    {el.symbol} <span className="font-normal text-slate-500">{el.name}</span>
                  </td>
                  <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{el.ieEv.toFixed(2)}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-600">{el.primaryBand}</td>
                  <td className="py-2.5 px-3 font-mono text-slate-800 whitespace-nowrap">{el.diagLine}</td>
                  <td className="py-2.5 px-3 font-mono text-slate-600">{el.nmrIsotope}</td>
                  <td className="py-2.5 px-3 text-slate-700 max-w-xs">{el.chemNote}</td>
                  <td className="py-2.5 px-3 text-slate-700 max-w-xs">{el.astroNote}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-500">
                    No elements matched your filter. Try clearing the search box.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}
    </main>
  );
}
