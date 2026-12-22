import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MathBlock, MathInline, MathText } from '@/src/components/MathText';
import { VisualRouter } from '@/src/components/visuals/VisualRouter';
import { getConceptGuide } from '@/src/data/conceptGuides';
import type { Discipline, UnifiedConcept } from '@/src/types/spectra';

interface ConceptPageProps {
  concept: UnifiedConcept;
  prevConcept: UnifiedConcept | null;
  nextConcept: UnifiedConcept | null;
  onSelectConcept: (discipline: Discipline, conceptId: string) => void;
  onSwitchDiscipline: (discipline: Discipline) => void;
}

type DetailTab = 'explanation' | 'invariants' | 'applications';

export function ConceptPage({
  concept,
  prevConcept,
  nextConcept,
  onSelectConcept,
  onSwitchDiscipline,
}: ConceptPageProps) {
  const [tab, setTab] = useState<DetailTab>('explanation');
  const guide = getConceptGuide(concept.id);

  // Reset tab to plain explanation whenever the user opens a new concept
  useEffect(() => {
    setTab('explanation');
  }, [concept.id]);

  const isChem = concept.discipline === 'chemistry';
  const accentText = isChem ? 'text-[#0D7A72]' : 'text-[#2B4696]';
  const accentBgSoft = isChem ? 'bg-[#EBF6F5]' : 'bg-[#EEF2FB]';
  const accentBorder = isChem ? 'border-[#B8DFDC]' : 'border-[#C7D4F2]';
  const otherDiscipline: Discipline = isChem ? 'astronomy' : 'chemistry';

  return (
    <article className="flex-1 min-w-0 px-5 sm:px-8 lg:px-12 py-8 sm:py-10 max-w-5xl">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
          <span className={`font-semibold capitalize ${accentText}`}>
            {concept.discipline}
          </span>
          <span aria-hidden="true">·</span>
          <span>{concept.sectionTitle}</span>
          <span aria-hidden="true">·</span>
          <span>
            Concept {concept.index} of {concept.totalInDiscipline}
          </span>
        </div>
      </div>

      {/* Central Concept Title */}
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight text-balance">
          <MathText text={concept.title} />
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[70ch]">
          <MathText text={concept.statement} />
        </p>
      </header>

      {/* Core Mathematical Equation & Symbol Glossary */}
      {guide && (
        <section
          aria-label="Core equation"
          className={`mb-8 rounded-xl border ${accentBorder} ${accentBgSoft}/60 p-5 sm:p-6`}
        >
          <div className="text-center py-2">
            <MathBlock latex={guide.displayEquation} />
          </div>
          <p className="text-xs text-slate-600 text-center mt-1 mb-5">
            <MathText text={guide.equationCaption} />
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-slate-200/80 text-xs sm:text-sm">
            {guide.variables.map((v) => (
              <div key={v.symbol} className="flex items-baseline gap-2.5">
                <dt className={`font-medium shrink-0 ${accentText}`}>
                  <MathInline latex={v.symbol} />
                </dt>
                <dd className="text-slate-700 leading-snug">
                  <MathText text={v.meaning} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Interactive Scientific Graphic */}
      <section aria-label="Interactive diagram" className="mb-10">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Interactive Diagram
          </h2>
          <span className="text-xs text-slate-500">
            <MathText text={concept.modality} />
          </span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6">
          <VisualRouter conceptId={concept.id} />
        </div>
      </section>

      {/* Tabbed Deep Explanation (keeps each view focused & uncluttered) */}
      <section aria-label="Concept explanation">
        <div
          role="tablist"
          aria-label="Explanation sections"
          className="flex items-center gap-1 border-b border-slate-200 mb-6 overflow-x-auto"
        >
          {(
            [
              ['explanation', 'Step-by-step Explanation'],
              ['invariants', 'Rules & Boundary Limits'],
              ['applications', 'Use Cases & Pitfalls'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                tab === key
                  ? `border-slate-900 text-slate-900`
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab 1: Plain-language & patient deep walkthrough */}
        {tab === 'explanation' && guide && (
          <div className="space-y-6 max-w-[72ch]">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                In plain language
              </h3>
              <p className="text-[15px] text-slate-700 leading-[1.7]">
                <MathText text={guide.plainSummary} />
              </p>
            </div>

            <div className="divide-y divide-slate-200">
              {guide.deepWalkthrough.map((step, i) => (
                <div key={step.heading} className="py-5 first:pt-2">
                  <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                    <span className={`font-mono tabular-nums mr-2 ${accentText}`}>
                      0{i + 1}.
                    </span>
                    <MathText text={step.heading} />
                  </h3>
                  <p className="text-[15px] text-slate-700 leading-[1.7]">
                    <MathText text={step.body} />
                  </p>
                </div>
              ))}
            </div>

            <div className={`pt-4 border-t ${accentBorder}`}>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Key takeaway
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                <MathText text={guide.takeaway} />
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: JSON Invariants & Degenerate Boundary Limits */}
        {tab === 'invariants' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="pt-4 border-t border-slate-200">
              <h3 className={`text-sm font-semibold mb-3 ${accentText}`}>
                Key invariants (always hold)
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {concept.keyInvariants.map((item, i) => (
                  <li key={i} className="pb-3 border-b border-slate-100 last:border-b-0">
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-amber-300">
              <h3 className="text-sm font-semibold text-amber-800 mb-3">
                When the rule breaks (boundary limits)
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {concept.boundaryLimits.map((item, i) => (
                  <li key={i} className="pb-3 border-b border-slate-100 last:border-b-0">
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Problem Use Cases & Common Pitfalls */}
        {tab === 'applications' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="pt-4 border-t border-slate-200">
              <h3 className={`text-sm font-semibold mb-3 ${accentText}`}>
                {isChem ? 'IChO' : 'IAO'} problem use cases
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {concept.useCases.map((item, i) => (
                  <li key={i} className="pb-3 border-b border-slate-100 last:border-b-0">
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-rose-200">
              <h3 className="text-sm font-semibold text-rose-800 mb-3">
                Common pitfalls to avoid
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {concept.commonPitfalls.map((item, i) => (
                  <li key={i} className="pb-3 border-b border-slate-100 last:border-b-0">
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Previous / Next Concept Footer */}
      <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {prevConcept ? (
          <button
            type="button"
            onClick={() => onSelectConcept(concept.discipline, prevConcept.id)}
            className="inline-flex items-center gap-2 text-left text-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="truncate max-w-xs">
              <span className="block text-[11px] text-slate-400">Previous</span>
              <MathText text={prevConcept.title} />
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextConcept ? (
          <button
            type="button"
            onClick={() => onSelectConcept(concept.discipline, nextConcept.id)}
            className="inline-flex items-center justify-end gap-2 text-right text-sm font-medium text-slate-900 hover:opacity-75 transition-opacity cursor-pointer"
          >
            <span className="truncate max-w-xs">
              <span className="block text-[11px] font-normal text-slate-400">Next concept</span>
              <MathText text={nextConcept.title} />
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSwitchDiscipline(otherDiscipline)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Continue to {otherDiscipline === 'chemistry' ? 'Chemistry' : 'Astronomy'}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </footer>
    </article>
  );
}
