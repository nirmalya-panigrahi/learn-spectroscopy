import { ASTRONOMY_GUIDES } from '@/src/data/astronomyGuides';
import { CHEMISTRY_GUIDES } from '@/src/data/chemistryGuides';
import type { ConceptGuide } from '@/src/types/spectra';

export const CONCEPT_GUIDES: Record<string, ConceptGuide> = {
  ...CHEMISTRY_GUIDES,
  ...ASTRONOMY_GUIDES,
};

export function getConceptGuide(conceptId: string): ConceptGuide | null {
  return CONCEPT_GUIDES[conceptId] ?? null;
}
