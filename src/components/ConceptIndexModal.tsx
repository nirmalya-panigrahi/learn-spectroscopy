import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MathText } from '@/src/components/MathText';
import type { Discipline, SpectraLibrary } from '@/src/types/spectra';

interface ConceptIndexModalProps {
  open: boolean;
  library: SpectraLibrary | null;
  activeConceptId?: string;
  onClose: () => void;
  onSelectConcept: (discipline: Discipline, conceptId: string) => void;
}

export function ConceptIndexModal({
  open,
  library,
  activeConceptId,
  onClose,
  onSelectConcept,
}: ConceptIndexModalProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | Discipline>('all');

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    if (!library) return { chemistry: [], astronomy: [] };
    const q = query.trim().toLowerCase();
    const match = (text: string) => !q || text.toLowerCase().includes(q);

    const chem =
      filter === 'astronomy'
        ? []
        : library.chemistry.concepts.filter(
            (c) =>
              match(c.title) ||
              match(c.sectionTitle) ||
              match(c.modality) ||
              match(c.statement),
          );

    const astro =
      filter === 'chemistry'
        ? []
        : library.astronomy.concepts.filter(
            (c) =>
              match(c.title) ||
              match(c.sectionTitle) ||
              match(c.modality) ||
              match(c.statement),
          );

    return { chemistry: chem, astronomy: astro };
  }, [library, query, filter]);

  if (!open) return null;

  const totalCount = filtered.chemistry.length + filtered.astronomy.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Concept index"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] bg-white rounded-xl border border-slate-200 shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              All Spectroscopy Concepts
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {totalCount} {totalCount === 1 ? 'page' : 'pages'} · One central idea per page
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Karplus, Saha, Fermi, redshift..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              autoFocus
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg shrink-0">
            {(['all', 'chemistry', 'astronomy'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {totalCount === 0 && (
            <div className="py-12 text-center text-sm text-slate-500">
              No concepts matched <span className="font-medium text-slate-700">&ldquo;{query}&rdquo;</span>. Try clearing your filter.
            </div>
          )}

          {filtered.chemistry.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold text-[#0D7A72] mb-3 pb-2 border-b border-[#B8DFDC]">
                Chemistry · Molecular Spectroscopy (IChO)
              </h3>
              <ul className="divide-y divide-slate-100">
                {filtered.chemistry.map((c) => {
                  const active = c.id === activeConceptId;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConcept('chemistry', c.id);
                          onClose();
                        }}
                        className={`w-full text-left py-3 px-3 -mx-3 rounded-lg transition-colors cursor-pointer ${
                          active ? 'bg-[#EBF6F5]' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs text-slate-500 tabular-nums mb-0.5">
                          {c.index} of {c.totalInDiscipline} · {c.modality} · {c.sectionTitle}
                        </div>
                        <div className="text-sm font-medium text-slate-900">
                          <MathText text={c.title} />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {filtered.astronomy.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold text-[#2B4696] mb-3 pb-2 border-b border-[#C7D4F2]">
                Astronomy · Astrophysical Spectroscopy (IAO)
              </h3>
              <ul className="divide-y divide-slate-100">
                {filtered.astronomy.map((c) => {
                  const active = c.id === activeConceptId;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConcept('astronomy', c.id);
                          onClose();
                        }}
                        className={`w-full text-left py-3 px-3 -mx-3 rounded-lg transition-colors cursor-pointer ${
                          active ? 'bg-[#EEF2FB]' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs text-slate-500 tabular-nums mb-0.5">
                          {c.index} of {c.totalInDiscipline} · {c.modality} · {c.sectionTitle}
                        </div>
                        <div className="text-sm font-medium text-slate-900">
                          <MathText text={c.title} />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
