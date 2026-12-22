import { describe, expect, it } from 'vitest';
import {
  calculateAbQuartet,
  calculateFermiDoublet,
  calculateIhd,
  calculateIsotopeEnvelope,
  calculateIsotopeShift,
  calculateKarplusJ,
  combineRedshifts,
  curveOfGrowthWidth,
  dopplerFactor,
  extinctionRatio,
  hydrogenBalmerFraction,
  pseudoVoigt,
  sahaHydrogenIonFraction,
  wienLambdaMaxNm,
  wienNuBnuPeakLambdaNm,
  wienNuPeakLambdaNm,
} from '@/src/utils/physics';

describe('Chemistry physics utilities', () => {
  it('computes exact IHD for benzene, pyridine, and chloroalkanes (Blue Pill)', () => {
    expect(calculateIhd({ C: 6, H: 6, N: 0, O: 0, X: 0, S: 0 }).ihd).toBe(4);
    expect(calculateIhd({ C: 5, H: 5, N: 1, O: 0, X: 0, S: 0 }).ihd).toBe(4);
    expect(calculateIhd({ C: 2, H: 5, N: 0, O: 0, X: 1, S: 0 }).ihd).toBe(0);
  });

  it('flags half-integer radicals and clamps negative counts (Red Pill)', () => {
    const rad = calculateIhd({ C: 6, H: 7, N: 0, O: 0, X: 0, S: 0 });
    expect(rad.isRadical).toBe(true);
    expect(rad.nitrogenRuleParity).toBe('non-integer');

    const neg = calculateIhd({ C: -4, H: -2, N: 0, O: 0, X: 0, S: 0 });
    expect(neg.ihd).toBe(1);
    expect(neg.formulaLabel).toBe('Empty');
  });

  it('follows Karplus angular hierarchy: 180 deg > 0 deg > 90 deg', () => {
    const j180 = calculateKarplusJ(180);
    const j0 = calculateKarplusJ(0);
    const j90 = calculateKarplusJ(90);
    expect(j180).toBeGreaterThan(j0);
    expect(j0).toBeGreaterThan(j90);
    expect(j90).toBeGreaterThanOrEqual(0);
  });

  it('conserves AB quartet integrated area across roofing distortion', () => {
    const lines = calculateAbQuartet(18, 12);
    expect(lines).toHaveLength(4);
    const totalIntensity = lines.reduce((sum, l) => sum + l.intensity, 0);
    expect(totalIntensity).toBeCloseTo(4, 5);
    expect(lines[1].intensity).toBeGreaterThan(lines[0].intensity);
  });

  it('guards AB quartet against zero deltaNu or zero J (Red Pill)', () => {
    const collapsed = calculateAbQuartet(0, 0);
    expect(collapsed.every((l) => Number.isFinite(l.intensity) && Number.isFinite(l.offsetHz))).toBe(true);
  });

  it('calculates harmonic isotope scaling and Fermi doublet repulsion', () => {
    const cd = calculateIsotopeShift(3000, 2);
    expect(cd).toBeCloseTo(3000 / Math.sqrt(2), 2);
    expect(calculateIsotopeShift(3000, 0)).toBeCloseTo(6000, 1); // clamped lower bound

    const doublet = calculateFermiDoublet(2780, 2780, 40);
    expect(doublet.nuPlus - doublet.nuMinus).toBeCloseTo(80, 5);
    expect(doublet.fracPlus).toBeCloseTo(0.5, 5);
  });

  it('generates realistic Cl and Br isotope envelopes', () => {
    const br = calculateIsotopeEnvelope({ carbons: 1, chlorines: 0, bromines: 1, sulfurs: 0 });
    const m0 = br.find((p) => p.offset === 0)?.abundance ?? 0;
    const m2 = br.find((p) => p.offset === 2)?.abundance ?? 0;
    expect(m2 / m0).toBeCloseTo(0.97, 1);
  });
});

describe('Astronomy physics utilities', () => {
  it('separates Wien peak positions across B_lambda, nuB_nu, and B_nu', () => {
    const t = 5800;
    const lLam = wienLambdaMaxNm(t);
    const lSed = wienNuBnuPeakLambdaNm(t);
    const lNu = wienNuPeakLambdaNm(t);
    expect(lLam).toBeLessThan(lSed);
    expect(lSed).toBeLessThan(lNu);
  });

  it('peaks hydrogen Balmer population near A-type star temperatures (~10,000 K)', () => {
    const cool = hydrogenBalmerFraction(4000, 2.0);
    const aStar = hydrogenBalmerFraction(9800, 2.0);
    const oStar = hydrogenBalmerFraction(25000, 2.0);
    expect(aStar).toBeGreaterThan(cool);
    expect(aStar).toBeGreaterThan(oStar);
  });

  it('pushes Saha ionization threshold higher at higher electron pressure', () => {
    const supergiant = sahaHydrogenIonFraction(9500, 0.0);
    const dwarf = sahaHydrogenIonFraction(9500, 3.0);
    expect(supergiant).toBeGreaterThan(dwarf);
  });

  it('grows monotonically along the Curve of Growth', () => {
    const thin = curveOfGrowthWidth(12.0);
    const sat = curveOfGrowthWidth(15.5);
    const damp = curveOfGrowthWidth(20.0);
    expect(sat).toBeGreaterThan(thin);
    expect(damp).toBeGreaterThan(sat);
  });

  it('handles relativistic Doppler factor and multiplicative redshift composition', () => {
    expect(dopplerFactor(0, 45)).toBeCloseTo(1, 5);
    expect(dopplerFactor(0.9, 0)).toBeGreaterThan(3);
    expect(Number.isFinite(dopplerFactor(0.99999, 0))).toBe(true); // clamped < 1 (Red Pill)

    expect(combineRedshifts(1.0, 0.5)).toBeCloseTo(2.0, 5);
    expect(combineRedshifts(1.0, 0.5)).not.toBeCloseTo(1.5, 2);
  });

  it('computes finite dust extinction ratios and Voigt profiles across edge inputs', () => {
    expect(extinctionRatio(440, 3.1, true)).toBeGreaterThan(extinctionRatio(550, 3.1, true));
    expect(extinctionRatio(1, 0, false)).toBeGreaterThanOrEqual(0);
    expect(pseudoVoigt(0, 0, 0)).toBeCloseTo(1, 3);
  });
});
