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

type DetailTab = 'explanation' | 'physics' | 'problems' | 'invariants' | 'applications';

export function ConceptPage({
  concept,
  prevConcept,
  nextConcept,
  onSelectConcept,
  onSwitchDiscipline,
}: ConceptPageProps) {
  const [tab, setTab] = useState<DetailTab>('explanation');
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({});
  const guide = getConceptGuide(concept.id);

  // Reset tab and revealed problem hints/solutions whenever the user opens a new concept
  useEffect(() => {
    setTab('explanation');
    setShownHints({});
    setShownSolutions({});
  }, [concept.id]);

  const toggleHint = (id: string) =>
    setShownHints((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleSolution = (id: string) =>
    setShownSolutions((prev) => ({ ...prev, [id]: !prev[id] }));

  const isChem = concept.discipline === 'chemistry';
  const accentText = isChem ? 'text-[#0D7A72]' : 'text-[#2B4696]';
  const accentBgSoft = isChem ? 'bg-[#EBF6F5]' : 'bg-[#EEF2FB]';
  const accentBorder = isChem ? 'border-[#B8DFDC]' : 'border-[#C7D4F2]';
  const otherDiscipline: Discipline = isChem ? 'astronomy' : 'chemistry';

  const hasPhysics = Boolean(guide?.physicsDerivation && guide.physicsDerivation.length > 0);
  const hasProblems = Boolean(guide?.olympiadProblems && guide.olympiadProblems.length > 0);

  const tabs: Array<[DetailTab, string]> = [
    ['explanation', 'Explanation'],
    ...(hasPhysics ? [['physics', 'Physics & Derivation'] as [DetailTab, string]] : []),
    ...(hasProblems ? [['problems', 'Olympiad Problems'] as [DetailTab, string]] : []),
    ['invariants', 'Rules & Limits'],
    ['applications', 'Use Cases & Pitfalls'],
  ];

  return (
    <article className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-6 sm:py-8 max-w-5xl">

      {/* Central Concept Title */}
      <header className="mb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight text-balance">
          <MathText text={concept.title} />
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[68ch]">
          <MathText text={concept.statement} />
        </p>
      </header>

      {/* Core Mathematical Equation & Symbol Glossary */}
      {guide && (
        <section
          aria-label="Core equation"
          className={`mb-7 border-y ${accentBorder} ${accentBgSoft}/45 py-5 px-4 sm:px-5`}
        >
          <div className="text-center py-1">
            <MathBlock latex={guide.displayEquation} />
          </div>
          <p className="text-xs text-slate-600 text-center mt-1 mb-4">
            <MathText text={guide.equationCaption} />
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-slate-200/80 text-xs sm:text-sm">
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
      <section aria-label="Interactive diagram" className="mb-8">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            Interactive Diagram
          </h2>
          <span className="text-xs text-slate-500">
            <MathText text={concept.modality} />
          </span>
        </div>
        <div className="bg-white border-y border-slate-200 py-4 sm:py-5">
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
          {tabs.map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                tab === key
                  ? 'border-slate-900 text-slate-900'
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

        {/* Tab 2: Physics & Mathematical Derivation */}
        {tab === 'physics' && guide?.physicsDerivation && (
          <div className="space-y-4 max-w-[74ch]">
            <p className="text-sm text-slate-600 leading-relaxed">
              First-principles physical derivation behind the equation.
            </p>
            <ol className="divide-y divide-slate-200">
              {guide.physicsDerivation.map((step, i) => (
                <li key={step.title} className="py-5 first:pt-2 space-y-2.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    <span className={`font-mono tabular-nums mr-2 ${accentText}`}>
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <MathText text={step.title} />
                  </h3>
                  {step.equation && (
                    <div className={`border-l-2 ${accentBorder} ${accentBgSoft}/40 px-4 py-2 overflow-x-auto`}>
                      <MathBlock latex={step.equation} />
                    </div>
                  )}
                  <p className="text-[15px] text-slate-700 leading-[1.65]">
                    <MathText text={step.explanation} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Tab 3: Worked Olympiad Problems */}
        {tab === 'problems' && guide?.olympiadProblems && (
          <div className="divide-y divide-slate-200 max-w-[76ch]">
            {guide.olympiadProblems.map((prob, idx) => {
              const hintVisible = Boolean(shownHints[prob.id]);
              const solVisible = Boolean(shownSolutions[prob.id]);
              return (
                <div
                  key={prob.id}
                  className="py-5 first:pt-1 space-y-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className={`font-semibold tabular-nums ${accentText}`}>
                      Problem {idx + 1} · {prob.difficulty}
                    </span>
                    <span className="text-slate-400 font-mono">
                      {isChem ? 'IChO' : 'IAO'}
                    </span>
                  </div>

                  <p className="text-[15px] text-slate-800 leading-[1.65]">
                    <MathText text={prob.prompt} />
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleHint(prob.id)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {hintVisible ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSolution(prob.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        solVisible
                          ? 'bg-slate-900 text-white'
                          : isChem
                            ? 'bg-[#EBF6F5] text-[#0D7A72] hover:bg-[#D9EFECE6]'
                            : 'bg-[#EEF2FB] text-[#2B4696] hover:bg-[#E1E8F8]'
                      }`}
                    >
                      {solVisible ? 'Hide Solution' : 'Show Solution'}
                    </button>
                  </div>

                  {hintVisible && (
                    <div className="border-l-2 border-amber-400 bg-amber-50/70 px-4 py-3 text-sm text-amber-950 leading-relaxed">
                      <span className="font-semibold block text-xs text-amber-800 mb-1">
                        Hint
                      </span>
                      <MathText text={prob.hint} />
                    </div>
                  )}

                  {solVisible && (
                    <div className={`border-l-2 ${accentBorder} ${accentBgSoft}/45 px-4 py-3.5 space-y-2.5`}>
                      <span className={`font-semibold block text-xs ${accentText}`}>
                        Worked Solution
                      </span>
                      <ol className="space-y-1.5 text-sm text-slate-800 leading-relaxed list-decimal list-inside">
                        {prob.solutionSteps.map((st, sIdx) => (
                          <li key={sIdx}>
                            <MathText text={st} />
                          </li>
                        ))}
                      </ol>
                      <div className="pt-2.5 border-t border-slate-200/80 text-sm text-slate-900">
                        <span className="font-semibold mr-2">Final answer:</span>
                        <MathText text={prob.answer} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 4: JSON Invariants & Degenerate Boundary Limits */}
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

        {/* Tab 5: Problem Use Cases & Common Pitfalls */}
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
