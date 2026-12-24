import { Menu } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { ConceptIndexModal } from '@/src/components/ConceptIndexModal';
import { ConceptPage } from '@/src/components/ConceptPage';
import { ConceptSidebar } from '@/src/components/ConceptSidebar';
import { GuidePage } from '@/src/components/GuidePage';
import { PeriodicTablePage } from '@/src/components/PeriodicTablePage';
import { SplitHero } from '@/src/components/SplitHero';
import { enrichWithBridgeConcepts } from '@/src/data/bridgeConcepts';
import { useSpectraData } from '@/src/hooks/useSpectraData';
import type { ActiveRoute, Discipline } from '@/src/types/spectra';

export default function App() {
  const { library: rawLibrary, loading, error, retry } = useSpectraData();
  const library = useMemo(
    () => (rawLibrary ? enrichWithBridgeConcepts(rawLibrary) : null),
    [rawLibrary],
  );
  const [route, setRoute] = useState<ActiveRoute>({ view: 'hero' });
  const [sidebarDiscipline, setSidebarDiscipline] = useState<Discipline>('chemistry');
  const [indexOpen, setIndexOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectConcept = useCallback((discipline: Discipline, conceptId: string) => {
    setSidebarDiscipline(discipline);
    setRoute({ view: 'concept', discipline, conceptId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectDiscipline = useCallback(
    (discipline: Discipline) => {
      setSidebarDiscipline(discipline);
      if (!library) return;
      const first = library[discipline].concepts[0];
      if (first) {
        selectConcept(discipline, first.id);
      }
    },
    [library, selectConcept],
  );

  const activeData = useMemo(() => {
    if (!library || route.view !== 'concept') return null;
    const list = library[route.discipline].concepts;
    const idx = list.findIndex((c) => c.id === route.conceptId);
    if (idx === -1) return null;
    return {
      list,
      concept: list[idx],
      prev: idx > 0 ? list[idx - 1] : null,
      next: idx < list.length - 1 ? list[idx + 1] : null,
    };
  }, [library, route]);

  return (
    <div className="min-h-screen flex bg-[#FAFBFD] text-slate-900">
      {/* Persistent left sidebar across all views once data is loaded */}
      {!loading && !error && library && (
        <ConceptSidebar
          library={library}
          route={route}
          sidebarDiscipline={sidebarDiscipline}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={(next) => {
            setRoute(next);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenIndex={() => setIndexOpen(true)}
          onSelectConcept={selectConcept}
          onSwitchSidebarDiscipline={setSidebarDiscipline}
        />
      )}

      {/* Main content column */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Compact mobile-only sidebar toggle */}
        {!loading && !error && library && (
          <div className="lg:hidden px-4 pt-3 pb-1 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              Menu
            </button>
            <button
              type="button"
              onClick={() => setRoute({ view: 'hero' })}
              className="font-display text-base font-semibold text-slate-900 cursor-pointer"
            >
              Prism Atlas
            </button>
          </div>
        )}

        {/* Explicit Loading State */}
        {loading && (
          <main className="flex-1 flex items-center justify-center p-12">
            <div className="text-center space-y-2" role="status" aria-live="polite">
              <p className="font-display text-lg text-slate-800">Loading spectroscopy atlas</p>
              <p className="text-xs text-slate-500">Reading Chemistry and Astronomy concept files...</p>
            </div>
          </main>
        )}

        {/* Explicit Error State */}
        {!loading && error && (
          <main className="flex-1 flex items-center justify-center p-12">
            <div className="max-w-md text-center bg-white border border-slate-200 rounded-xl p-8 space-y-4">
              <h1 className="font-display text-xl font-semibold text-slate-900">
                Could not load data
              </h1>
              <p className="text-sm text-slate-600">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Try again
              </button>
            </div>
          </main>
        )}

        {/* Explicit Empty State */}
        {!loading && !error && (!library || (library.chemistry.concepts.length === 0 && library.astronomy.concepts.length === 0)) && (
          <main className="flex-1 flex items-center justify-center p-12">
            <p className="text-sm text-slate-600">No spectroscopy concepts are available in the loaded files.</p>
          </main>
        )}

        {/* Loaded Routes */}
        {!loading && !error && library && (
          <div className="flex-1 flex flex-col">
            {route.view === 'hero' && (
              <SplitHero
                library={library}
                onEnterDiscipline={selectDiscipline}
                onSelectConcept={selectConcept}
                onOpenElements={() => {
                  setRoute({ view: 'elements' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenGuide={() => {
                  setRoute({ view: 'guide' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {route.view === 'elements' && <PeriodicTablePage />}

            {route.view === 'guide' && (
              <GuidePage
                library={library}
                onBack={() => setRoute({ view: 'hero' })}
                onSelectDiscipline={selectDiscipline}
              />
            )}

            {route.view === 'concept' && activeData && (
              <ConceptPage
                concept={activeData.concept}
                prevConcept={activeData.prev}
                nextConcept={activeData.next}
                onSelectConcept={selectConcept}
                onSwitchDiscipline={selectDiscipline}
              />
            )}
          </div>
        )}

        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>Prism Atlas · Chemistry (IChO) &amp; Astronomy (IAO) Spectroscopy</span>
            <span>24 concept pages · 118-element periodic reference · KaTeX math</span>
          </div>
        </footer>
      </div>

      <ConceptIndexModal
        open={indexOpen}
        library={library}
        activeConceptId={route.view === 'concept' ? route.conceptId : undefined}
        onClose={() => setIndexOpen(false)}
        onSelectConcept={selectConcept}
      />
    </div>
  );
}
