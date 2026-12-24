import { ArrowRight, LayoutGrid } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MathBlock, MathInline, MathText } from '@/src/components/MathText';
import type { Discipline, SpectraLibrary, UnifiedConcept } from '@/src/types/spectra';

interface SplitHeroProps {
  library: SpectraLibrary;
  onEnterDiscipline: (discipline: Discipline) => void;
  onSelectConcept: (discipline: Discipline, conceptId: string) => void;
  onOpenElements: () => void;
  onOpenGuide: () => void;
}

type InteractionMode = 'absorption' | 'emission' | 'raman';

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

interface ProgressionStage {
  stage: string;
  title: string;
  focus: string;
  chemIds: string[];
  astroIds: string[];
}

const PROGRESSION_STAGES: ProgressionStage[] = [
  {
    stage: '01',
    title: 'Foundations & Bookkeeping',
    focus: 'Count degrees of freedom, molecular symmetry, and energy-flux conventions before reading peaks.',
    chemIds: [
      'ihd_heteroatom_generalization',
      'topicity_and_symmetry_orbits',
    ],
    astroIds: [
      'sed_representation_scaling',
      'composite_sed_crossband',
    ],
  },
  {
    stage: '02',
    title: 'Quantum States & Populations',
    focus: 'Learn how molecular vibrations, electronic orbitals, and thermal gas populations set which lines exist.',
    chemIds: [
      'ir_selection_and_mutual_exclusion',
      'fermi_resonance_and_isotopic_shifts',
      'orbital_overlap_and_selection_rules',
      'chem_beer_lambert_and_quantitation',
    ],
    astroIds: [
      'boltzmann_excitation_lock',
      'saha_pressure_ionization',
    ],
  },
  {
    stage: '03',
    title: 'Line Profiles, Transfer & Attenuation',
    focus: 'Understand why real signals broaden, saturate, bend across optical depth, or redden through dust.',
    chemIds: [
      'karplus_dihedral_coupling',
      'first_order_vs_strong_coupling',
    ],
    astroIds: [
      'astro_radiative_transfer_equation',
      'curve_of_growth_saturation',
      'broadening_and_blends',
      'extinction_rv_effective_wavelength',
    ],
  },
  {
    stage: '04',
    title: 'Dynamics, Shifts, 2D Maps & Forensic Screening',
    focus: 'Combine time-dependent motion, Doppler/Zeeman shifts, multi-dimensional correlations, and mass fragments.',
    chemIds: [
      'dynamic_exchange_and_tautomerism',
      'chem_2d_nmr_and_noe',
      'isotope_envelope_and_adduct_deconvolution',
      'rearrangement_and_fragmentation_ladders',
    ],
    astroIds: [
      'velocity_redshift_locking',
      'cosmological_surface_brightness',
      'astro_doppler_radial_velocity_and_zeeman',
      'absorption_edges_screening',
    ],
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

const MODE_COPY: Record<
  InteractionMode,
  {
    label: string;
    equation: string;
    summary: string;
    chemExample: string;
    astroExample: string;
  }
> = {
  absorption: {
    label: 'Absorption',
    equation: 'E_{\\mathrm{photon}} = E_2 - E_1 > 0 \\qquad I = I_0 e^{-\\tau}',
    summary:
      'An incoming photon carrying exactly the energy gap excites an electron, bond, or nucleus from a lower state to a higher state—carving a dark trough out of a bright background spectrum.',
    chemExample: 'UV-Vis dyes, IR bond stretches, NMR resonance flips',
    astroExample: 'Stellar Fraunhofer lines, interstellar H I & dust edges',
  },
  emission: {
    label: 'Emission',
    equation: 'E_{\\mathrm{photon}} = E_2 - E_1 \\qquad I_{\\mathrm{thin}} \\approx \\tau\\,S_\\nu',
    summary:
      'An excited system relaxes downward to a lower energy level and releases a photon at the exact gap energy—producing sharp bright spikes against a dark background.',
    chemExample: 'Flame emission lines, fluorescence, atomic emission ICP',
    astroExample: 'H II nebular Hα & [O III] lines, 21 cm hydrogen radio line',
  },
  raman: {
    label: 'Scattering / Raman',
    equation: 'E_{\\mathrm{out}} = E_{\\mathrm{in}} \\mp \\Delta E_{\\mathrm{vib}}',
    summary:
      'A photon excites the molecule briefly to a virtual level and immediately scatters. Elastic (Rayleigh) scattering keeps the same color; inelastic (Raman) scattering trades one quantum of vibration.',
    chemExample: 'Raman spectra of symmetric IR-silent bonds (e.g. C≡C, N₂)',
    astroExample: 'Rayleigh blue sky scattering & dusty nebula polarization',
  },
};

function BasicsInteractiveDiagram() {
  const [mode, setMode] = useState<InteractionMode>('absorption');
  const info = MODE_COPY[mode];

  return (
    <section
      aria-label="Spectroscopy basics"
      className="mb-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
            Basics: Three Ways Light Talks to Matter
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Quantum states only absorb or emit discrete packets of energy. Pick an interaction below to see the energy jump and the spectrum your instrument records.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(['absorption', 'emission', 'raman'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === m
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {MODE_COPY[m].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Quantum Energy Level SVG + Resulting Mini Spectrum */}
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 560 190"
            className="w-full h-auto"
            aria-label={`${info.label} energy level and spectrum diagram`}
          >
            <defs>
              <marker id="arrowDark" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A" />
              </marker>
              <marker id="arrowTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0D7A72" />
              </marker>
              <marker id="arrowIndigo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2B4696" />
              </marker>
            </defs>

            {/* Left panel: Energy Levels */}
            <text x="16" y="18" fontSize="11" fontWeight="600" fill="#64748B" fontFamily="Plus Jakarta Sans, sans-serif">
              Quantum energy levels
            </text>

            {/* E2 excited level */}
            <line x1="65" y1="54" x2="245" y2="54" stroke="#334155" strokeWidth="2.2" />
            <text x="56" y="58" fontSize="11" fill="#334155" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
              E₂
            </text>

            {/* Optional virtual level for Raman */}
            {mode === 'raman' && (
              <>
                <line x1="65" y1="30" x2="245" y2="30" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
                <text x="252" y="34" fontSize="10" fill="#64748B" fontFamily="Plus Jakarta Sans, sans-serif">
                  virtual
                </text>
                {/* Vibrational sublevel */}
                <line x1="65" y1="114" x2="245" y2="114" stroke="#0D7A72" strokeWidth="1.6" strokeDasharray="3 2" />
                <text x="56" y="118" fontSize="10" fill="#0D7A72" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
                  v=1
                </text>
              </>
            )}

            {/* E1 ground level */}
            <line x1="65" y1="142" x2="245" y2="142" stroke="#0F172A" strokeWidth="2.5" />
            <text x="56" y="146" fontSize="11" fill="#0F172A" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
              E₁
            </text>

            {/* Mode-specific transitions */}
            {mode === 'absorption' && (
              <>
                <path
                  d="M 16 104 Q 30 92 44 104 T 72 104 T 100 104"
                  fill="none"
                  stroke="#0D7A72"
                  strokeWidth="2.2"
                  markerEnd="url(#arrowTeal)"
                />
                <text x="22" y="90" fontSize="10" fill="#0D7A72" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  photon in (hν)
                </text>
                <line
                  x1="155"
                  y1="138"
                  x2="155"
                  y2="60"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                  markerEnd="url(#arrowDark)"
                />
                <circle cx="155" cy="54" r="5" fill="#0D7A72" />
                <circle cx="155" cy="142" r="4.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x="166" y="102" fontSize="10.5" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                  ΔE = E₂ − E₁
                </text>
              </>
            )}

            {mode === 'emission' && (
              <>
                <line
                  x1="135"
                  y1="58"
                  x2="135"
                  y2="136"
                  stroke="#2B4696"
                  strokeWidth="2.4"
                  markerEnd="url(#arrowIndigo)"
                />
                <circle cx="135" cy="54" r="4.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 2" />
                <circle cx="135" cy="142" r="5" fill="#2B4696" />
                <path
                  d="M 154 98 Q 168 86 182 98 T 210 98 T 238 98"
                  fill="none"
                  stroke="#2B4696"
                  strokeWidth="2.2"
                  markerEnd="url(#arrowIndigo)"
                />
                <text x="164" y="83" fontSize="10" fill="#2B4696" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  photon out (hν)
                </text>
              </>
            )}

            {mode === 'raman' && (
              <>
                <line
                  x1="125"
                  y1="140"
                  x2="125"
                  y2="34"
                  stroke="#2B4696"
                  strokeWidth="2.2"
                  markerEnd="url(#arrowIndigo)"
                />
                <line
                  x1="175"
                  y1="32"
                  x2="175"
                  y2="108"
                  stroke="#0D7A72"
                  strokeWidth="2.2"
                  markerEnd="url(#arrowTeal)"
                />
                <text x="115" y="92" fontSize="9.5" fill="#2B4696" textAnchor="end" fontFamily="IBM Plex Mono, monospace">
                  E_in
                </text>
                <text x="184" y="80" fontSize="9.5" fill="#0D7A72" fontFamily="IBM Plex Mono, monospace">
                  E_out
                </text>
                <circle cx="125" cy="142" r="4" fill="#2B4696" />
                <circle cx="175" cy="114" r="4.5" fill="#0D7A72" />
              </>
            )}

            {/* Divider */}
            <line x1="286" y1="16" x2="286" y2="170" stroke="#E2E8F0" strokeWidth="1" />

            {/* Right panel: Resulting Recorded Spectrum */}
            <text x="306" y="18" fontSize="11" fontWeight="600" fill="#64748B" fontFamily="Plus Jakarta Sans, sans-serif">
              Recorded spectrum (Intensity vs. λ)
            </text>

            {/* Axes */}
            <line x1="312" y1="146" x2="544" y2="146" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="312" y1="38" x2="312" y2="146" stroke="#94A3B8" strokeWidth="1.2" />
            <text x="428" y="166" fontSize="10" fill="#64748B" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
              wavelength λ →
            </text>

            {/* Curve */}
            {mode === 'absorption' && (
              <>
                <path
                  d="M 314 66 L 404 66 C 414 66 418 128 428 128 C 438 128 442 66 452 66 L 542 66"
                  fill="none"
                  stroke="#0D7A72"
                  strokeWidth="2.6"
                />
                <rect x="314" y="172" width="228" height="10" rx="2" fill="#0D7A72" fillOpacity="0.65" />
                <rect x="422" y="172" width="12" height="10" fill="#0F172A" />
                <text x="428" y="54" fontSize="9.5" fill="#0F172A" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
                  dark absorption dip
                </text>
              </>
            )}

            {mode === 'emission' && (
              <>
                <path
                  d="M 314 140 L 404 140 C 414 140 418 52 428 52 C 438 52 442 140 452 140 L 542 140"
                  fill="none"
                  stroke="#2B4696"
                  strokeWidth="2.6"
                />
                <rect x="314" y="172" width="228" height="10" rx="2" fill="#0F172A" />
                <rect x="422" y="172" width="12" height="10" fill="#60A5FA" />
                <text x="428" y="42" fontSize="9.5" fill="#2B4696" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
                  bright emission peak
                </text>
              </>
            )}

            {mode === 'raman' && (
              <>
                {/* Strong Rayleigh center + Stokes/Anti-Stokes sidebands */}
                <path
                  d="M 314 140 L 358 140 C 364 140 366 116 372 116 C 378 116 380 140 386 140 L 414 140 C 420 140 422 46 428 46 C 434 46 436 140 442 140 L 470 140 C 476 140 478 86 484 86 C 490 86 492 140 498 140 L 542 140"
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                />
                <text x="372" y="109" fontSize="8.5" fill="#64748B" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
                  Anti-Stokes
                </text>
                <text x="428" y="38" fontSize="8.5" fill="#0F172A" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
                  Rayleigh
                </text>
                <text x="484" y="79" fontSize="8.5" fill="#0D7A72" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
                  Stokes (−ΔE)
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Equation & discipline comparison */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 text-center overflow-x-auto">
            <MathBlock latex={info.equation} />
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{info.summary}</p>
          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            <p>
              <span className="font-semibold text-[#0D7A72]">Chemistry: </span>
              <span className="text-slate-600">{info.chemExample}</span>
            </p>
            <p>
              <span className="font-semibold text-[#2B4696]">Astronomy: </span>
              <span className="text-slate-600">{info.astroExample}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SplitHero({
  library,
  onEnterDiscipline,
  onSelectConcept,
  onOpenElements,
  onOpenGuide,
}: SplitHeroProps) {
  const [logNm, setLogNm] = useState(2.7);

  const wavelengthNm = 10 ** logNm;
  const energyEv = HC_EV_NM / wavelengthNm;
  const freqHz = 2.99792458e17 / wavelengthNm;
  const wavenumberCm = 1e7 / wavelengthNm;

  const activeBand = useMemo(
    () => BANDS.find((b) => logNm >= b.minLogNm && logNm < b.maxLogNm) ?? BANDS[BANDS.length - 1],
    [logNm],
  );

  const conceptMap = useMemo(() => {
    const map = new Map<string, UnifiedConcept>();
    for (const c of library.chemistry.concepts) map.set(c.id, c);
    for (const c of library.astronomy.concepts) map.set(c.id, c);
    return map;
  }, [library]);

  const minLog = -1.5;
  const maxLog = 9.0;
  const toX = (val: number) => 30 + ((val - minLog) / (maxLog - minLog)) * 660;
  const markerX = toX(logNm);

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

  const totalConcepts = library.chemistry.concepts.length + library.astronomy.concepts.length;

  return (
    <main className="flex-1 px-5 sm:px-8 lg:px-12 py-10 sm:py-12 max-w-5xl w-full">
      {/* Hero heading squarely about spectroscopy */}
      <header className="max-w-3xl mb-8">
        <p className="text-xs font-medium text-slate-500 mb-3 tabular-nums">
          Interactive Learning Guide · {totalConcepts} Concept Pages · Derivations &amp; Olympiad Problems
        </p>
        <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-slate-900 text-balance">
          Spectroscopy: reading matter through light
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch]">
          Every atom, molecule, and star absorbs, emits, or scatters light at exact energies fixed by quantum mechanics. Learn the core physics from first principles, explore interactive diagrams, and test yourself with worked IChO and IAO problems.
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

      {/* Spectroscopy Basics: Interactive Quantum Transitions */}
      <BasicsInteractiveDiagram />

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

        <svg viewBox="0 0 720 154" className="w-full h-auto" aria-label="Electromagnetic spectrum diagram">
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

          <path d={wavePath} fill="none" stroke={activeBand.color} strokeWidth="2.2" strokeLinecap="round" />

          <line x1={markerX} y1="10" x2={markerX} y2="118" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx={markerX} cy="14" r="4" fill="#0F172A" />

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

      {/* Recommended 4-Stage Learning Progression */}
      <section aria-label="Recommended learning progression" className="mb-10">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Recommended Learning Progression
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-[68ch]">
            Topics are sequenced from counting laws and energy units to radiative transfer, dynamics, and multi-dimensional problem solving. Four bridge pages connect gaps between core Olympiad topics.
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {PROGRESSION_STAGES.map((st) => (
            <div key={st.stage} className="p-5 sm:p-6">
              <div className="mb-4">
                <p className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                  Stage {st.stage}
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-900 mt-0.5">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{st.focus}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#0D7A72] mb-2">Chemistry</p>
                  <ul className="space-y-1.5">
                    {st.chemIds.map((id) => {
                      const c = conceptMap.get(id);
                      if (!c) return null;
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            onClick={() => onSelectConcept('chemistry', id)}
                            className="group w-full text-left text-xs sm:text-sm text-slate-700 hover:text-[#0D7A72] transition-colors inline-flex items-baseline gap-2 cursor-pointer"
                          >
                            <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                              {c.index}.
                            </span>
                            <span className="group-hover:underline underline-offset-2">
                              <MathText text={c.title} />
                              {c.isBridge && (
                                <span className="ml-1.5 text-[10px] font-medium text-slate-400">
                                  · Bridge
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#2B4696] mb-2">Astronomy</p>
                  <ul className="space-y-1.5">
                    {st.astroIds.map((id) => {
                      const c = conceptMap.get(id);
                      if (!c) return null;
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            onClick={() => onSelectConcept('astronomy', id)}
                            className="group w-full text-left text-xs sm:text-sm text-slate-700 hover:text-[#2B4696] transition-colors inline-flex items-baseline gap-2 cursor-pointer"
                          >
                            <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                              {c.index}.
                            </span>
                            <span className="group-hover:underline underline-offset-2">
                              <MathText text={c.title} />
                              {c.isBridge && (
                                <span className="ml-1.5 text-[10px] font-medium text-slate-400">
                                  · Bridge
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Periodic Table of Spectroscopy Callout */}
      <section
        aria-label="Periodic table of spectroscopy"
        className="mb-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-slate-500 mb-1 tabular-nums">
            Reference Atlas · All 118 Elements
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
            Periodic Table of Spectroscopy
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Compare first ionization energy (<MathInline latex="\chi_1" />), primary spectral bands, diagnostic optical/UV line barcodes, active NMR isotopes, and astronomical roles for every element from Hydrogen to Oganesson.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenElements}
          className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" />
          Open Periodic Table
        </button>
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
              Determine formula unsaturation (<MathInline latex="\mathrm{IHD}" />), 3D symmetry orbits, NMR coupling (<MathInline latex="^3J" />), Beer–Lambert optical depth, 2D NOE maps, IR selection rules, UV-Vis conjugation, and MS isotope envelopes.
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
              Analyze multi-band flux densities (<MathInline latex="F_\nu, F_\lambda" />), Boltzmann–Saha balance, radiative transfer, Curve of Growth saturation, binary RV &amp; Zeeman splitting, redshift (<MathInline latex="1+z" />), and dust extinction (<MathInline latex="R_V" />).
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
        <span>Use the sidebar to open any concept page or the 118-element table directly.</span>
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
