import { ArrowLeft } from 'lucide-react';
import { MathBlock, MathInline, MathText } from '@/src/components/MathText';
import type { Discipline, SpectraLibrary } from '@/src/types/spectra';

interface GuidePageProps {
  library: SpectraLibrary;
  onBack: () => void;
  onSelectDiscipline: (discipline: Discipline) => void;
}

const BANDS = [
  { band: 'Radio / MHz', scale: '$10^{-6}\\,\\mathrm{eV}$', chem: '$^1\\mathrm{H}/^{13}\\mathrm{C}$ NMR spin flips', astro: 'Synchrotron & 21 cm H I' },
  { band: 'Infrared', scale: '$0.05\\text{–}0.5\\,\\mathrm{eV}$', chem: 'Bond stretches & Fermi doublets', astro: 'Dust continuum & cool stars' },
  { band: 'Visible / UV', scale: '$1.8\\text{–}6\\,\\mathrm{eV}$', chem: '$\\pi\\to\\pi^*$ and $n\\to\\pi^*$ orbitals', astro: 'Balmer lines & Lyman break' },
  { band: 'X-ray / keV', scale: '$10^2\\text{–}10^4\\,\\mathrm{eV}$', chem: 'Core ionization edges', astro: 'Bremsstrahlung & K-edges' },
];

export function GuidePage({ library, onBack, onSelectDiscipline }: GuidePageProps) {
  return (
    <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to overview
      </button>

      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
        How to Read the Equations &amp; Diagrams
      </h1>
      <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[68ch]">
        Every concept page in Prism Atlas focuses on one central idea from the attached IChO Chemistry and IAO Astronomy datasets. Start with the main equation, move the interactive sliders to watch how limiting cases behave, then read the plain-language breakdown below.
      </p>

      <div className="mt-8 py-6 px-6 bg-white rounded-xl border border-slate-200 text-center">
        <MathBlock latex="E = h\nu = \frac{hc}{\lambda} = hc\tilde{\nu}" />
        <p className="mt-2 text-xs text-slate-500">
          Energy (<MathInline latex="E" />), frequency (<MathInline latex="\nu" />), wavelength (<MathInline latex="\lambda" />), and wavenumber (<MathInline latex="\tilde{\nu} = 1/\lambda" />) are four views of the same photon.
        </p>
      </div>

      {/* Electromagnetic spectrum bridge table */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-slate-900 mb-4">
          One Spectrum Across Both Disciplines
        </h2>
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Window</th>
                <th className="py-3 px-4">Photon energy</th>
                <th className="py-3 px-4 text-[#0D7A72]">Chemistry focus</th>
                <th className="py-3 px-4 text-[#2B4696]">Astronomy focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {BANDS.map((row) => (
                <tr key={row.band}>
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">{row.band}</td>
                  <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-slate-600 whitespace-nowrap">
                    <MathText text={row.scale} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    <MathText text={row.chem} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    <MathText text={row.astro} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Astronomy validation fixtures directly from the JSON */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-slate-900 mb-2">
          Cross-Check Benchmarks from the Datasets
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Key consistency checks included in the loaded IAO and IChO schemas:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pt-4 border-t border-[#B8DFDC]">
            <h3 className="text-sm font-semibold text-[#0D7A72] mb-2">
              IChO Reconciliation Checks
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {library.chemistry.raw.canvas_spec.cross_spectra_reconciliation_panel.checks.map((chk) => (
                <li key={chk} className="leading-relaxed">
                  {chk.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()).replace('Ihd', 'IHD').replace('C13', '¹³C').replace('Ir', 'IR').replace('Uv', 'UV')}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-4 border-t border-[#C7D4F2]">
            <h3 className="text-sm font-semibold text-[#2B4696] mb-2">
              IAO Validation Fixtures
            </h3>
            <ul className="space-y-3 text-sm text-slate-700">
              {library.astronomy.raw.validation_fixtures.map((fix) => (
                <li key={fix.id} className="leading-relaxed">
                  <MathText text={fix.description} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => onSelectDiscipline('chemistry')}
          className="px-5 py-2.5 text-sm font-medium text-white bg-[#0D7A72] rounded-lg hover:bg-[#0A635C] transition-colors cursor-pointer"
        >
          Start Chemistry Track
        </button>
        <button
          type="button"
          onClick={() => onSelectDiscipline('astronomy')}
          className="px-5 py-2.5 text-sm font-medium text-white bg-[#2B4696] rounded-lg hover:bg-[#223879] transition-colors cursor-pointer"
        >
          Start Astronomy Track
        </button>
      </div>
    </main>
  );
}
