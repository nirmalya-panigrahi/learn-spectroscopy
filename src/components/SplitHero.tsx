import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MathBlock, MathInline } from '@/src/components/MathText';
import type { Discipline, SpectraLibrary } from '@/src/types/spectra';

interface SplitHeroProps {
  library: SpectraLibrary;
  onEnterDiscipline: (discipline: Discipline) => void;
  onOpenGuide: () => void;
}

interface BandInfo {
  name: string;
  minLogNm: number;
  maxLogNm: number;
  color: string;
  chemUse: string;
  astroUse: string;
  transition: string;
}

const BANDS: BandInfo[] = [
  {
    name: 'X-ray',
    minLogNm: -1.5,
    maxLogNm: 1.0,
    color: '#312E81',
    chemUse: 'Core-shell ionization edges',
    astroUse: 'Hot plasma bremsstrahlung & K-edges',
    transition: 'Inner-shell electrons',
  },
  {
    name: 'UV',
    minLogNm: 1.0,
    maxLogNm: 2.58,
    color: '#2B4696',
    chemUse: 'Electronic π → π* & n → π* bands',
    astroUse: 'Lyman limit (91.2 nm) & hot stars',
    transition: 'Valence electrons',
  },
  {
    name: 'Visible',
    minLogNm: 2.58,
    maxLogNm: 2.87,
    color: '#0D7A72',
    chemUse: 'Conjugated dyes & indicator color',
    astroUse: 'Balmer lines (Hα–Hδ) & stellar blackbodies',
    transition: 'Valence & atomic levels',
  },
  {
    name: 'Infrared',
    minLogNm: 2.87,
    maxLogNm: 5.5,
    color: '#B45309',
    chemUse: 'Bond stretches, bending & Fermi doublets',
    astroUse: 'Dust emission & redshifted optical light',
    transition: 'Molecular vibrations',
  },
  {
    name: 'Radio',
    minLogNm: 5.5,
    maxLogNm: 9.0,
    color: '#475569',
    chemUse: '¹H / ¹³C NMR nuclear spin flips',
    astroUse: 'Synchrotron jets & 21 cm hydrogen line',
    transition: 'Nuclear & electron spins',
  },
];

const HC_EV_NM = 1239.84198;

function formatEnergy(ev: number): string {
  if (ev >= 1000) return `${(ev / 1000).toFixed(2)} keV`;
  if (ev >= 1) return `${ev.toFixed(2)} eV`;
  if (ev >= 1e-3) return `${(ev * 1e3).toFixed(2)} meV`;
  if (ev >= 1e-6) return `${(ev * 1e6).toFixed(2)} μeV`;
  return `${(ev * 1e9).toFixed(2)} neV`;
}

function formatWavelength(nm: number): string {
  if (nm >= 1e7) return `${(nm / 1e7).toFixed(2)} cm`;
  if (nm >= 1e6) return `${(nm / 1e6).toFixed(2)} mm`;
  if (nm >= 1e3) return `${(nm / 1e3).toFixed(2)} μm`;
  if (nm >= 1) return `${nm.toFixed(1)} nm`;
  return `${(nm * 10).toFixed(2)} Å`;
}

function formatFrequency(hz: number): string {
  if (hz >= 1e15) return `${(hz / 1e15).toFixed(2)} PHz`;
  if (hz >= 1e12) return `${(hz / 1e12).toFixed(2)} THz`;
  if (hz >= 1e9) return `${(hz / 1e9).toFixed(2)} GHz`;
  return `${(hz / 1e6).toFixed(2)} MHz`;
}

export function SplitHero({ library, onEnterDiscipline, onOpenGuide }: SplitHeroProps) {
  // Default slider position sits in the visible window (~500 nm, log10 = 2.7)
  const [logNm, setLogNm] = useState(2.7);

  const wavelengthNm = 10 ** logNm;
  const energyEv = HC_EV_NM / wavelengthNm;
  const freqHz = 2.99792458e17 / wavelengthNm;
  const wavenumberCm = 1e7 / wavelengthNm;

  const activeBand = useMemo(
    () => BANDS.find((b) => logNm >= b.minLogNm && logNm < b.maxLogNm) ?? BANDS[BANDS.length - 1],
    [logNm],
  );

  // Map log10(nm) in [-1.5, 9.0] onto SVG plot width [30..690]
  const minLog = -1.5;
  const maxLog = 9.0;
  const toX = (val: number) => 30 + ((val - minLog) / (maxLog - minLog)) * 660;
  const markerX = toX(logNm);

  // Sine wave visual whose spatial frequency mirrors energy
  const wavePath = useMemo(() => {
    const cycles = Math.max(2.5, Math.min(28, 22 - (logNm - minLog) * 2.0));
    const pts: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const t = i / 180;
      const x = 30 + t * 660;
      const y = 78 - Math.sin(t * cycles * Math.PI * 2) * 18;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [logNm]);

  return (
    <main className="flex-1 px-5 sm:px-8 lg:px-12 py-10 sm:py-12 max-w-5xl w-full">
      {/* Hero heading squarely about spectroscopy */}
      <header className="max-w-3xl mb-8">
        <p className="text-xs font-medium text-slate-500 mb-3">
          Interactive Learning Guide · 20 Single-Concept Pages
        </p>
        <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-slate-900 text-balance">
          Spectroscopy: reading matter through light
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch]">
          Every atom, molecule, and star absorbs or emits light at exact energies set by quantum mechanics. Spectroscopy turns a rainbow—from radio waves to X-rays—into a quantitative map of structure, temperature, composition, and motion.
        </p>
      </header>

      {/* Core equation card */}
      <section
        aria-label="Fundamental spectroscopy relation"
        className="mb-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="text-center py-1">
          <MathBlock latex="E = h\nu = \frac{hc}{\lambda} = hc\tilde{\nu}" />
        </div>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 text-center">
          Shorter wavelength (<MathInline latex="\lambda" />) means higher frequency (<MathInline latex="\nu" />), higher wavenumber (<MathInline latex="\tilde{\nu}" />), and higher photon energy (<MathInline latex="E" />).
        </p>
      </section>

      {/* Interactive Electromagnetic Spectrum Explorer */}
      <section
        aria-label="Interactive electromagnetic spectrum"
        className="mb-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Explore the Electromagnetic Spectrum
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Active band: <strong className="text-slate-900">{activeBand.name}</strong> · {activeBand.transition}
          </span>
        </div>

        {/* SVG Spectrum Band & Wave */}
        <svg viewBox="0 0 720 154" className="w-full h-auto" aria-label="Electromagnetic spectrum diagram">
          {/* Spectrum band strip */}
          {BANDS.map((band) => {
            const x1 = toX(band.minLogNm);
            const x2 = toX(band.maxLogNm);
            const isActive = band.name === activeBand.name;
            return (
              <g key={band.name} onClick={() => setLogNm((band.minLogNm + band.maxLogNm) / 2)} className="cursor-pointer">
                <rect
                  x={x1}
                  y="14"
                  width={x2 - x1}
                  height="28"
                  fill={band.color}
                  fillOpacity={isActive ? 0.92 : 0.3}
                />
                <text
                  x={(x1 + x2) / 2}
                  y="32"
                  fontSize="11"
                  fontWeight={isActive ? '600' : '500'}
                  fill={isActive ? '#FFFFFF' : '#0F172A'}
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {band.name}
                </text>
              </g>
            );
          })}

          {/* Wave illustration */}
          <path d={wavePath} fill="none" stroke={activeBand.color} strokeWidth="2.2" strokeLinecap="round" />

          {/* Vertical marker line */}
          <line x1={markerX} y1="10" x2={markerX} y2="118" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx={markerX} cy="14" r="4" fill="#0F172A" />

          {/* Log wavelength axis */}
          <line x1="30" y1="118" x2="690" y2="118" stroke="#CBD5E1" strokeWidth="1.2" />
          {[
            ['0.1 nm', -1],
            ['10 nm', 1],
            ['500 nm', 2.7],
            ['100 μm', 5],
            ['1 cm', 7],
            ['1 m', 9],
          ].map(([label, lv]) => (
            <g key={label as string}>
              <line x1={toX(lv as number)} y1="118" x2={toX(lv as number)} y2="124" stroke="#94A3B8" strokeWidth="1" />
              <text
                x={toX(lv as number)}
                y="139"
                fontSize="10"
                fill="#64748B"
                textAnchor={lv === 9 ? 'end' : lv === -1 ? 'start' : 'middle'}
                fontFamily="IBM Plex Mono, monospace"
              >
                {label}
              </text>
            </g>
          ))}
        </svg>

        {/* Accessible slider */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between text-xs text-slate-600 mb-2">
            <label htmlFor="em-slider" className="font-medium">
              Slide across photon wavelength <MathInline latex="\log_{10}(\lambda / \mathrm{nm})" />
            </label>
            <span className="font-mono tabular-nums text-slate-500">High energy ← → Low energy</span>
          </div>
          <input
            id="em-slider"
            type="range"
            min={minLog}
            max={maxLog}
            step={0.05}
            value={logNm}
            onChange={(e) => setLogNm(Number(e.target.value))}
            className="prism-slider"
            style={{ ['--slider-accent' as string]: activeBand.color }}
          />
        </div>

        {/* Live numeric conversions */}
        <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <span className="block text-[11px] text-slate-500">Energy (<MathInline latex="E" />)</span>
            <span className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
              {formatEnergy(energyEv)}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500">Wavelength (<MathInline latex="\lambda" />)</span>
            <span className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
              {formatWavelength(wavelengthNm)}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500">Frequency (<MathInline latex="\nu" />)</span>
            <span className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
              {formatFrequency(freqHz)}
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-slate-500">Wavenumber (<MathInline latex="\tilde{\nu}" />)</span>
            <span className="font-mono text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
              {wavenumberCm >= 1000
                ? `${wavenumberCm.toExponential(1)}`
                : wavenumberCm >= 1
                  ? wavenumberCm.toFixed(1)
                  : wavenumberCm.toExponential(1)}{' '}
              cm⁻¹
            </span>
          </div>
        </div>

        {/* How Chemistry & Astronomy read this exact band */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <span className="font-semibold text-[#0D7A72] block mb-0.5">In Chemistry</span>
            <span className="text-slate-700">{activeBand.chemUse}</span>
          </div>
          <div>
            <span className="font-semibold text-[#2B4696] block mb-0.5">In Astronomy</span>
            <span className="text-slate-700">{activeBand.astroUse}</span>
          </div>
        </div>
      </section>

      {/* Two Spectroscopy Tracks: Chemistry vs Astronomy */}
      <section aria-label="Choose a spectroscopy track" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#0D7A72] mb-2 tabular-nums">
              Chemistry · IChO · {library.chemistry.concepts.length} concept pages
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Molecular Spectroscopy
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Determine formula unsaturation (<MathInline latex="\mathrm{IHD}" />), 3D symmetry orbits, NMR coupling (<MathInline latex="^3J" />), IR dipole selection rules, UV-Vis conjugation, and MS isotope envelopes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEnterDiscipline('chemistry')}
            className="mt-6 self-start inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0D7A72] rounded-lg hover:bg-[#0A635C] transition-colors cursor-pointer"
          >
            Explore Chemistry
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#2B4696] mb-2 tabular-nums">
              Astronomy · IAO · {library.astronomy.concepts.length} concept pages
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Astrophysical Spectroscopy
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Analyze multi-band flux densities (<MathInline latex="F_\nu, F_\lambda" />), Boltzmann–Saha balance, Curve of Growth saturation, cosmological redshift (<MathInline latex="1+z" />), and dust extinction (<MathInline latex="R_V" />).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEnterDiscipline('astronomy')}
            className="mt-6 self-start inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2B4696] rounded-lg hover:bg-[#223879] transition-colors cursor-pointer"
          >
            Explore Astronomy
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-500">
        <span>Use the sidebar to open any single-concept page directly.</span>
        <button
          type="button"
          onClick={onOpenGuide}
          className="font-medium text-slate-900 underline underline-offset-4 decoration-slate-300 hover:decoration-slate-900 cursor-pointer whitespace-nowrap shrink-0"
        >
          Open notation guide
        </button>
      </div>
    </main>
  );
}
