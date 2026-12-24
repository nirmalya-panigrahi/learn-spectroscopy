import { ASTRONOMY_GUIDES } from '@/src/data/astronomyGuides';
import { BRIDGE_GUIDES } from '@/src/data/bridgeConcepts';
import { CHEMISTRY_GUIDES } from '@/src/data/chemistryGuides';
import { ASTRO_PHYSICS_AND_PROBLEMS } from '@/src/data/physicsAndProblemsAstro';
import { CHEM_PHYSICS_AND_PROBLEMS } from '@/src/data/physicsAndProblemsChem';
import type { ConceptGuide } from '@/src/types/spectra';

const BASE_GUIDES: Record<string, ConceptGuide> = {
  ...CHEMISTRY_GUIDES,
  ...ASTRONOMY_GUIDES,
  ...BRIDGE_GUIDES,
};

const EXTRAS = {
  ...CHEM_PHYSICS_AND_PROBLEMS,
  ...ASTRO_PHYSICS_AND_PROBLEMS,
};

export const CONCEPT_GUIDES: Record<string, ConceptGuide> = Object.fromEntries(
  Object.entries(BASE_GUIDES).map(([id, guide]) => [
    id,
    {
      ...guide,
      physicsDerivation: EXTRAS[id]?.physicsDerivation ?? guide.physicsDerivation,
      olympiadProblems: EXTRAS[id]?.olympiadProblems ?? guide.olympiadProblems,
    },
  ]),
);

export function getConceptGuide(conceptId: string): ConceptGuide | null {
  return CONCEPT_GUIDES[conceptId] ?? null;
}
