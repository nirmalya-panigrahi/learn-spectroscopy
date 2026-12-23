import { useCallback, useEffect, useState } from 'react';
import type { IaoDataset, IchoDataset, SpectraLibrary, UnifiedConcept } from '@/src/types/spectra';

const ICH0_PATH = 'assets/aistudio/icho-spectra-gemini-code-1797951192370_866f7049.json';
const IAO_PATH = 'assets/aistudio/iao-spectra-gemini-code-1797951192370_afc5d04f.json';

function normalizeIchoConcepts(dataset: IchoDataset): UnifiedConcept[] {
  const all = dataset.sections.flatMap((section) =>
    section.concepts.map((concept) => ({
      section,
      concept,
    })),
  );
  const total = all.length;

  return all.map(({ section, concept }, idx) => ({
    id: concept.id,
    discipline: 'chemistry' as const,
    index: idx + 1,
    totalInDiscipline: total,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionFocus: section.olympiad_focus,
    modality: concept.modality,
    title: concept.title,
    statement: concept.statement,
    keyInvariants: concept.key_invariants,
    boundaryLimits: concept.degenerate_boundary_limits,
    useCases: concept.icho_problem_use_cases,
    commonPitfalls: concept.common_pitfalls,
    controlsHint: concept.draggable_visual_controls.map(
      (c) => `${c.target.replace(/_/g, ' ')} (${c.type.replace(/_/g, ' ')})`,
    ),
  }));
}

function normalizeIaoConcepts(dataset: IaoDataset): UnifiedConcept[] {
  const all = dataset.sections.flatMap((section) =>
    section.concepts.map((concept) => ({
      section,
      concept,
    })),
  );
  const total = all.length;

  const modalityBySection: Record<string, string> = {
    sec_continuum_sed: 'Multi-band SED',
    sec_boltzmann_saha: 'Atomic Equilibrium',
    sec_radiative_transfer_lines: 'Line Transfer',
    sec_shifts_locking: 'Kinematics & Redshift',
    sec_extinction_screening: 'Dust & Screening',
  };

  return all.map(({ section, concept }, idx) => ({
    id: concept.id,
    discipline: 'astronomy' as const,
    index: idx + 1,
    totalInDiscipline: total,
    sectionId: section.id,
    sectionTitle: section.title,
    sectionFocus: section.scope_note,
    modality: modalityBySection[section.id] ?? 'Astrophysics',
    title: concept.name,
    statement: concept.statement,
    keyInvariants: concept.key_invariants,
    boundaryLimits: concept.degenerate_boundary_limits,
    useCases: concept.iao_problem_use_cases,
    commonPitfalls: concept.common_pitfalls,
    controlsHint: concept.draggable_visual_controls,
  }));
}

export function buildSpectraLibrary(icho: IchoDataset, iao: IaoDataset): SpectraLibrary {
  if (!Array.isArray(icho.sections) || !Array.isArray(iao.sections)) {
    throw new Error('Invalid spectroscopy dataset format: missing sections.');
  }
  return {
    chemistry: {
      raw: icho,
      sections: icho.sections,
      concepts: normalizeIchoConcepts(icho),
    },
    astronomy: {
      raw: iao,
      sections: iao.sections,
      concepts: normalizeIaoConcepts(iao),
    },
  };
}

export function useSpectraData() {
  const [library, setLibrary] = useState<SpectraLibrary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  const retry = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
    const ichoUrl = `${base}${ICH0_PATH.replace(/^\/+/, '')}`;
    const iaoUrl = `${base}${IAO_PATH.replace(/^\/+/, '')}`;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [ichoRes, iaoRes] = await Promise.all([fetch(ichoUrl), fetch(iaoUrl)]);
        if (!ichoRes.ok || !iaoRes.ok) {
          throw new Error(
            `Could not load spectroscopy datasets (${ichoRes.status} / ${iaoRes.status}).`,
          );
        }
        const [ichoJson, iaoJson] = (await Promise.all([
          ichoRes.json(),
          iaoRes.json(),
        ])) as [IchoDataset, IaoDataset];

        if (!cancelled) {
          setLibrary(buildSpectraLibrary(ichoJson, iaoJson));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load spectroscopy data.');
          setLibrary(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { library, loading, error, retry };
}
