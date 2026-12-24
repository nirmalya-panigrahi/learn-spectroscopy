import { BookOpen, Compass, LayoutGrid, Search, X } from 'lucide-react';
import { MathText } from '@/src/components/MathText';
import type { ActiveRoute, Discipline, SpectraLibrary } from '@/src/types/spectra';

interface ConceptSidebarProps {
  library: SpectraLibrary;
  route: ActiveRoute;
  sidebarDiscipline: Discipline;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (route: ActiveRoute) => void;
  onOpenIndex: () => void;
  onSelectConcept: (discipline: Discipline, conceptId: string) => void;
  onSwitchSidebarDiscipline: (discipline: Discipline) => void;
}

export function ConceptSidebar({
  library,
  route,
  sidebarDiscipline,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onOpenIndex,
  onSelectConcept,
  onSwitchSidebarDiscipline,
}: ConceptSidebarProps) {
  const concepts = library[sidebarDiscipline].concepts;
  const activeConceptId = route.view === 'concept' ? route.conceptId : undefined;
  const accentText = sidebarDiscipline === 'chemistry' ? 'text-[#0D7A72]' : 'text-[#2B4696]';
  const activeBg =
    sidebarDiscipline === 'chemistry'
      ? 'bg-[#EBF6F5] text-[#0D7A72] font-semibold'
      : 'bg-[#EEF2FB] text-[#2B4696] font-semibold';

  const sections: Array<{ id: string; title: string; items: typeof concepts }> = [];
  for (const c of concepts) {
    let sec = sections.find((s) => s.id === c.sectionId);
    if (!sec) {
      sec = { id: c.sectionId, title: c.sectionTitle, items: [] };
      sections.push(sec);
    }
    sec.items.push(c);
  }

  const navItemClass = (active: boolean) =>
    `flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
      active
        ? 'bg-slate-900 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const content = (
    <div className="flex flex-col h-full">
      {/* Brand + quick actions */}
      <div className="px-4 pt-5 pb-4 border-b border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'hero' });
              onCloseMobile();
            }}
            className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Prism Atlas
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'hero' });
              onCloseMobile();
            }}
            className={navItemClass(route.view === 'hero')}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">Overview</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate({ view: 'guide' });
              onCloseMobile();
            }}
            className={navItemClass(route.view === 'guide')}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">Guide</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onNavigate({ view: 'elements' });
            onCloseMobile();
          }}
          className={`w-full inline-flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
            route.view === 'elements'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'text-slate-700 bg-white hover:bg-slate-50 border-slate-200'
          }`}
        >
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            Periodic Table
          </span>
          <span className="font-mono text-[10px] opacity-70 tabular-nums">118</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onOpenIndex();
            onCloseMobile();
          }}
          className="w-full inline-flex items-center gap-2 px-3 py-2 text-xs text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span>Search Concept Index</span>
        </button>
      </div>

      {/* Discipline switcher */}
      <div className="px-4 py-3 border-b border-slate-200">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => onSwitchSidebarDiscipline('chemistry')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              sidebarDiscipline === 'chemistry'
                ? 'bg-white text-[#0D7A72] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Chemistry
          </button>
          <button
            type="button"
            onClick={() => onSwitchSidebarDiscipline('astronomy')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              sidebarDiscipline === 'astronomy'
                ? 'bg-white text-[#2B4696] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Astronomy
          </button>
        </div>
      </div>

      {/* Sectioned concept list */}
      <nav aria-label="Concept pages" className="flex-1 overflow-y-auto p-4 space-y-6">
        {sections.map((sec, sIdx) => (
          <div key={sec.id}>
            <p className={`text-[11px] font-semibold mb-2 ${accentText}`}>
              0{sIdx + 1}. {sec.title}
            </p>
            <ul className="space-y-1">
              {sec.items.map((item) => {
                const isActive = item.id === activeConceptId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectConcept(sidebarDiscipline, item.id);
                        onCloseMobile();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs leading-snug transition-colors cursor-pointer ${
                        isActive
                          ? activeBg
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <span className="font-mono tabular-nums opacity-60 mr-1.5">
                        {item.index}.
                      </span>
                      <MathText text={item.title} />
                      {item.isBridge && (
                        <span className="ml-1.5 text-[10px] font-medium opacity-60">
                          · Bridge
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Persistent full-height desktop sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-xl border-r border-slate-200">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
