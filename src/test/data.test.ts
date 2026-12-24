import { describe, expect, it } from 'vitest';
import iaoJson from '@/public/assets/aistudio/iao-spectra-gemini-code-1797951192370_afc5d04f.json';
import ichoJson from '@/public/assets/aistudio/icho-spectra-gemini-code-1797951192370_866f7049.json';
import { enrichWithBridgeConcepts } from '@/src/data/bridgeConcepts';
import { CONCEPT_GUIDES } from '@/src/data/conceptGuides';
import { PERIODIC_ELEMENTS } from '@/src/data/periodicSpectroscopy';
import type { IaoDataset, IchoDataset, SpectraLibrary, UnifiedConcept } from '@/src/types/spectra';

function buildBaseLibrary(): SpectraLibrary {
  const icho = ichoJson as unknown as IchoDataset;
  const iao = iaoJson as unknown as IaoDataset;

  const chemRaw = icho.sections.flatMap((sec) =>
    sec.concepts.map((c) => ({
      id: c.id,
      discipline: 'chemistry' as const,
      sectionId: sec.id,
      sectionTitle: sec.title,
      sectionFocus: sec.olympiad_focus,
      modality: c.modality,
      title: c.title,
      statement: c.statement,
      keyInvariants: c.key_invariants,
      boundaryLimits: c.degenerate_boundary_limits,
      useCases: c.icho_problem_use_cases,
      commonPitfalls: c.common_pitfalls,
      controlsHint: [],
    })),
  );

  const astroRaw = iao.sections.flatMap((sec) =>
    sec.concepts.map((c) => ({
      id: c.id,
      discipline: 'astronomy' as const,
      sectionId: sec.id,
      sectionTitle: sec.title,
      sectionFocus: sec.scope_note,
      modality: 'Astrophysical Spectra',
      title: c.name,
      statement: c.statement,
      keyInvariants: c.key_invariants,
      boundaryLimits: c.degenerate_boundary_limits,
      useCases: c.iao_problem_use_cases,
      commonPitfalls: c.common_pitfalls,
      controlsHint: [],
    })),
  );

  const indexList = (list: Omit<UnifiedConcept, 'index' | 'totalInDiscipline'>[]): UnifiedConcept[] =>
    list.map((item, i) => ({ ...item, index: i + 1, totalInDiscipline: list.length }));

  return {
    chemistry: { raw: icho, sections: icho.sections, concepts: indexList(chemRaw) },
    astronomy: { raw: iao, sections: iao.sections, concepts: indexList(astroRaw) },
  };
}

describe('Periodic spectroscopy dataset (118 elements)', () => {
  it('contains all 118 elements sequentially with unique symbols and valid coordinates (Blue Pill)', () => {
    expect(PERIODIC_ELEMENTS).toHaveLength(118);

    const zs = PERIODIC_ELEMENTS.map((e) => e.z);
    const symbols = new Set(PERIODIC_ELEMENTS.map((e) => e.symbol));
    expect(zs).toEqual(Array.from({ length: 118 }, (_, i) => i + 1));
    expect(symbols.size).toBe(118);

    for (const el of PERIODIC_ELEMENTS) {
      expect(el.ieEv).toBeGreaterThan(0);
      expect(el.row).toBeGreaterThanOrEqual(1);
      expect(el.row).toBeLessThanOrEqual(10);
      expect(el.col).toBeGreaterThanOrEqual(1);
      expect(el.col).toBeLessThanOrEqual(18);
      expect(el.chemNote.length).toBeGreaterThan(5);
      expect(el.astroNote.length).toBeGreaterThan(5);
    }
  });

  it('does not fabricate optical line lists for short-lived superheavy elements (Red Pill)', () => {
    const superheavies = PERIODIC_ELEMENTS.filter((e) => e.z >= 104);
    expect(superheavies.length).toBe(15);
    for (const el of superheavies) {
      expect(el.linesNm).toEqual([]);
    }
  });
});

describe('Bridge enrichment and concept guide completeness', () => {
  it('enriches base 20 concepts to 24 unique concepts with physics derivations and Olympiad problems', () => {
    const enriched = enrichWithBridgeConcepts(buildBaseLibrary());

    expect(enriched.chemistry.concepts).toHaveLength(12);
    expect(enriched.astronomy.concepts).toHaveLength(12);

    const all = [...enriched.chemistry.concepts, ...enriched.astronomy.concepts];
    const ids = new Set(all.map((c) => c.id));
    expect(ids.size).toBe(24);

    // Check sequential numbering
    expect(enriched.chemistry.concepts.map((c) => c.index)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    expect(enriched.astronomy.concepts.map((c) => c.index)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );

    // Every single concept must have a guide, physics derivation steps, and Olympiad problems
    for (const concept of all) {
      const guide = CONCEPT_GUIDES[concept.id];
      expect(guide, `Missing guide for ${concept.id}`).toBeDefined();
      expect(guide.physicsDerivation && guide.physicsDerivation.length >= 1, `Missing derivation for ${concept.id}`).toBe(true);
      expect(guide.olympiadProblems && guide.olympiadProblems.length >= 1, `Missing problems for ${concept.id}`).toBe(true);

      for (const prob of guide.olympiadProblems ?? []) {
        expect(prob.prompt.trim().length).toBeGreaterThan(10);
        expect(prob.hint.trim().length).toBeGreaterThan(5);
        expect(prob.solutionSteps.length).toBeGreaterThanOrEqual(1);
        expect(prob.answer.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
