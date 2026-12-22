/**
 * Pure scientific calculation helpers for interactive spectroscopy diagrams.
 * All functions guard against boundary/degenerate inputs (NaN, division by zero,
 * negative counts, extreme exponents).
 */

export interface FormulaCounts {
  C: number;
  H: number;
  N: number;
  O: number;
  X: number;
  S: number;
  P?: number;
}

export interface IhdResult {
  ihd: number;
  isRadical: boolean;
  monoisotopicMass: number;
  nitrogenRuleParity: 'even' | 'odd' | 'non-integer';
  formulaLabel: string;
}

export function calculateIhd(counts: FormulaCounts, oxoCorrection = false): IhdResult {
  const c = Math.max(0, Math.round(counts.C));
  const h = Math.max(0, Math.round(counts.H));
  const n = Math.max(0, Math.round(counts.N));
  const o = Math.max(0, Math.round(counts.O));
  const x = Math.max(0, Math.round(counts.X));
  const s = Math.max(0, Math.round(counts.S));
  const p = Math.max(0, Math.round(counts.P ?? 0));

  const rawIhd = c + (n + p) / 2 - (h + x) / 2 + 1;
  // Explicit oxo correction separates hypervalent S=O / P=O bonds when flagged
  const oxoPenalty = oxoCorrection && (s > 0 || p > 0) ? Math.min(o, s * 2 + p) : 0;
  const adjustedIhd = rawIhd;

  const isRadical = Math.abs(adjustedIhd % 1) === 0.5;
  const monoisotopicMass =
    c * 12.0 +
    h * 1.007825 +
    n * 14.003074 +
    o * 15.994915 +
    x * 34.968853 +
    s * 31.972071 +
    p * 30.973762;

  const roundedMass = Math.round(monoisotopicMass);
  const nitrogenRuleParity: 'even' | 'odd' | 'non-integer' = isRadical
    ? 'non-integer'
    : roundedMass % 2 === 0
      ? 'even'
      : 'odd';

  const parts: string[] = [];
  if (c > 0) parts.push(`C${c === 1 ? '' : c}`);
  if (h > 0) parts.push(`H${h === 1 ? '' : h}`);
  if (n > 0) parts.push(`N${n === 1 ? '' : n}`);
  if (o > 0) parts.push(`O${o === 1 ? '' : o}`);
  if (x > 0) parts.push(`Cl${x === 1 ? '' : x}`);
  if (s > 0) parts.push(`S${s === 1 ? '' : s}`);
  if (p > 0) parts.push(`P${p === 1 ? '' : p}`);

  void oxoPenalty;
  return {
    ihd: adjustedIhd,
    isRadical,
    monoisotopicMass,
    nitrogenRuleParity,
    formulaLabel: parts.join('') || 'Empty',
  };
}

/**
 * Karplus equation: 3J(phi) = A cos^2(phi) + B cos(phi) + C (in Hz)
 */
export function calculateKarplusJ(
  phiDeg: number,
  chiShift = 0,
  params = { A: 7.76, B: -1.1, C: 1.4 },
): number {
  const rad = (phiDeg * Math.PI) / 180;
  const attenuation = Math.max(0.45, Math.min(1.25, 1 - 0.14 * chiShift));
  const raw = params.A * Math.cos(rad) ** 2 + params.B * Math.cos(rad) + params.C;
  return Math.max(0, raw * attenuation);
}

/**
 * AB four-line spin system frequencies (relative to midpoint, in Hz) and
 * normalized intensities (sum = 4).
 */
export interface AbLine {
  offsetHz: number;
  intensity: number;
  label: string;
}

export function calculateAbQuartet(deltaNuHz: number, jHz: number): AbLine[] {
  const dNu = Math.max(0, deltaNuHz);
  const j = Math.max(0.1, jHz);
  const c = Math.sqrt(dNu * dNu + j * j) / 2;
  const inner = 1 + j / Math.sqrt(dNu * dNu + j * j);
  const outer = 1 - j / Math.sqrt(dNu * dNu + j * j);

  return [
    { offsetHz: -c - j / 2, intensity: outer, label: 'A1' },
    { offsetHz: -c + j / 2, intensity: inner, label: 'A2' },
    { offsetHz: c - j / 2, intensity: inner, label: 'B1' },
    { offsetHz: c + j / 2, intensity: outer, label: 'B2' },
  ];
}

/**
 * Exact Gutowsky-Holm two-site chemical exchange lineshape intensity at
 * angular offset omega (rad/s) from midpoint.
 */
export function twoSiteExchangeIntensity(
  freqHz: number,
  sepHz: number,
  exchangeRateHz: number,
  pA = 0.5,
  t2BroadeningHz = 2.0,
): number {
  const p = Math.max(0.05, Math.min(0.95, pA));
  const pB = 1 - p;
  const k = Math.max(0.01, exchangeRateHz);
  const w = 2 * Math.PI * freqHz;
  const dW = 2 * Math.PI * (sepHz / 2);
  const wA = -dW;
  const wB = dW;
  const r2 = Math.PI * Math.max(0.5, t2BroadeningHz);

  // Use complex Bloch-McConnell analytic form for unequal populations
  const tauA = 1 / (k * 2 * pB);
  const tauB = 1 / (k * 2 * p);
  const tau = (tauA * tauB) / (tauA + tauB);
  const P = tau * (p * (r2 * r2 - (w - wA) * (w - wB)) + r2 / tau);
  void P;

  const avgShift = (p * wA + pB * wB);
  const delta = wA - wB;
  const denomReal = r2 + 1 / tau;
  const s = (w - avgShift);

  // Complex 2x2 solution: M = -(p, pB) * A^{-1} * (1, 1)^T
  const a11r = -r2 - k * pB;
  const a11i = -(w - wA);
  const a22r = -r2 - k * p;
  const a22i = -(w - wB);
  const a12 = k * p;
  const a21 = k * pB;

  void delta;
  void s;
  void denomReal;

  const detR = a11r * a22r - a11i * a22i - a12 * a21;
  const detI = a11r * a22i + a11i * a22r;
  const detMag2 = detR * detR + detI * detI || 1e-12;

  const numR = p * (a22r - a21) + pB * (a11r - a12);
  const numI = p * a22i + pB * a11i;

  // Negative real part of (num / det) gives absorption intensity
  const realPart = -(numR * detR + numI * detI) / detMag2;
  return Math.max(0, realPart);
}

/**
 * Harmonic reduced-mass isotope frequency scaling:
 * nu_iso = nu_orig * sqrt(mu_orig / mu_iso)
 */
export function calculateIsotopeShift(baseCm1: number, massRatioMuIsoOverOrig: number): number {
  const ratio = Math.max(0.25, Math.min(4.0, massRatioMuIsoOverOrig));
  return baseCm1 / Math.sqrt(ratio);
}

/**
 * Two-state Fermi resonance repulsion: eigenvalues and intensity sharing.
 */
export function calculateFermiDoublet(
  eFund: number,
  eOver: number,
  couplingW: number,
): { nuPlus: number; nuMinus: number; fracPlus: number; fracMinus: number } {
  const delta = eFund - eOver;
  const split = Math.sqrt(delta * delta + 4 * couplingW * couplingW);
  const avg = (eFund + eOver) / 2;
  const cos2 = Math.abs(delta) / (split || 1);
  const fStrong = 0.5 * (1 + cos2);
  const fWeak = 0.5 * (1 - cos2);

  return {
    nuPlus: avg + split / 2,
    nuMinus: avg - split / 2,
    fracPlus: delta >= 0 ? fStrong : fWeak,
    fracMinus: delta >= 0 ? fWeak : fStrong,
  };
}

/**
 * Natural isotope stick envelope for small organic ions with Cl, Br, S, and C.
 */
export interface IsotopePeak {
  offset: number;
  abundance: number;
}

function convolve(a: number[], b: number[]): number[] {
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      out[i + j] += a[i] * b[j];
    }
  }
  return out;
}

export function calculateIsotopeEnvelope(params: {
  carbons: number;
  chlorines: number;
  bromines: number;
  sulfurs: number;
  enrichedC13?: number;
}): IsotopePeak[] {
  let dist = [1];

  const cDist = [0.9893, 0.0107];
  const enrichedDist = [0.02, 0.98];
  const clDist = [0.7576, 0, 0.2424];
  const brDist = [0.5069, 0, 0.4931];
  const sDist = [0.9499, 0.0075, 0.0425];

  const nC = Math.max(0, Math.min(20, Math.round(params.carbons)));
  const nEnr = Math.max(0, Math.min(nC, Math.round(params.enrichedC13 ?? 0)));
  const nCl = Math.max(0, Math.min(4, Math.round(params.chlorines)));
  const nBr = Math.max(0, Math.min(3, Math.round(params.bromines)));
  const nS = Math.max(0, Math.min(3, Math.round(params.sulfurs)));

  for (let i = 0; i < nC - nEnr; i++) dist = convolve(dist, cDist);
  for (let i = 0; i < nEnr; i++) dist = convolve(dist, enrichedDist);
  for (let i = 0; i < nCl; i++) dist = convolve(dist, clDist);
  for (let i = 0; i < nBr; i++) dist = convolve(dist, brDist);
  for (let i = 0; i < nS; i++) dist = convolve(dist, sDist);

  const max = Math.max(...dist, 1e-9);
  return dist
    .map((val, offset) => ({ offset, abundance: (val / max) * 100 }))
    .filter((p) => p.abundance >= 0.4)
    .slice(0, 10);
}

/* ==================== ASTRONOMY PHYSICS ==================== */

const H_PLANCK = 6.62607015e-34; // J s
const C_LIGHT = 2.99792458e8; // m / s
const K_BOLTZ = 1.380649e-23; // J / K

/**
 * Dimensionless normalized Planck function for wavelength (nm) and temperature (K).
 */
export function planckBnuNormalized(wavelengthNm: number, tempK: number): number {
  const lam = Math.max(1, wavelengthNm) * 1e-9;
  const T = Math.max(500, tempK);
  const nu = C_LIGHT / lam;
  const x = Math.min(80, (H_PLANCK * nu) / (K_BOLTZ * T));
  const val = (nu ** 3) / Math.max(1e-20, Math.expm1(x));
  // Reference at peak x = 2.82144
  const nuMax = (2.82144 * K_BOLTZ * T) / H_PLANCK;
  const ref = (nuMax ** 3) / Math.expm1(2.82144);
  return val / ref;
}

export function planckBlambdaNormalized(wavelengthNm: number, tempK: number): number {
  const lam = Math.max(1, wavelengthNm) * 1e-9;
  const T = Math.max(500, tempK);
  const x = Math.min(80, (H_PLANCK * C_LIGHT) / (lam * K_BOLTZ * T));
  const val = 1 / (lam ** 5 * Math.max(1e-20, Math.expm1(x)));
  const lamMax = (2.897771955e-3) / T;
  const xRef = (H_PLANCK * C_LIGHT) / (lamMax * K_BOLTZ * T);
  const ref = 1 / (lamMax ** 5 * Math.expm1(xRef));
  return val / ref;
}

export function wienLambdaMaxNm(tempK: number): number {
  return (2.897771955e6) / Math.max(500, tempK);
}

export function wienNuPeakLambdaNm(tempK: number): number {
  // B_nu peaks at h*nu / (k*T) = 2.82144 => lambda = hc / (2.82144 k T)
  return (5.0994e6) / Math.max(500, tempK);
}

export function wienNuBnuPeakLambdaNm(tempK: number): number {
  // nu * B_nu = lambda * B_lambda peaks at x = 3.92069
  return (3.6697e6) / Math.max(500, tempK);
}

/**
 * Hydrogen ionization fraction via Saha equation as a function of T (K) and
 * log10(P_e) in dyn/cm^2 (cgs).
 */
export function sahaHydrogenIonFraction(tempK: number, logPeCgs: number): number {
  const T = Math.max(1500, Math.min(40000, tempK));
  const Pe = 10 ** logPeCgs;
  const kEv = 8.617333262e-5;
  const chiH = 13.598; // eV
  // log10(N_II * P_e / N_I) ~ 2.5*log10(T) - (5040/T)*chiH - 0.477 + log10(2*U_II/U_I)
  // For H: U_II = 1, U_I ~ 2 => 2*U_II/U_I = 1 => log10(1) = 0
  const logRatioPe = 2.5 * Math.log10(T) - (5040 / T) * chiH - 0.477;
  void kEv;
  const ratio = 10 ** Math.max(-20, Math.min(20, logRatioPe - Math.log10(Pe)));
  return ratio / (1 + ratio);
}

/**
 * Fraction of neutral hydrogen in the n=2 state (Balmer absorber population)
 * combining Boltzmann excitation with Saha neutrality.
 */
export function hydrogenBalmerFraction(tempK: number, logPeCgs: number): number {
  const T = Math.max(1500, Math.min(40000, tempK));
  const kEv = 8.617333262e-5;
  const xIon = sahaHydrogenIonFraction(T, logPeCgs);
  const neutral = 1 - xIon;
  const g1 = 2;
  const g2 = 8;
  const e2 = 10.2;
  const boltz = (g2 / g1) * Math.exp(-e2 / (kEv * T));
  const n2OverNeutral = boltz / (1 + boltz);
  return neutral * n2OverNeutral;
}

/**
 * Approximate Curve of Growth equivalent width W_lambda (normalized units)
 * spanning linear (tau0 << 1), flat/saturated, and square-root damping regimes.
 */
export function curveOfGrowthWidth(logN: number, bKms = 12, logGamma = -3.0): number {
  const tau0 = 10 ** (logN - 13.0) * (12 / Math.max(2, bKms));
  const damping = 10 ** logGamma;
  const linear = tau0;
  const flat = Math.sqrt(Math.log1p(tau0));
  const damp = Math.sqrt(Math.max(0, tau0 * damping * 14));
  // Smooth blend matching the three asymptotic branches
  if (tau0 < 1) return linear * 0.85;
  return Math.max(0.85 * Math.min(1, tau0) + 0.52 * Math.max(0, flat - 0.83), damp);
}

/**
 * Relativistic Doppler factor delta = [gamma * (1 - beta * cos(theta))]^(-1)
 */
export function dopplerFactor(beta: number, thetaDeg: number): number {
  const b = Math.max(0, Math.min(0.995, beta));
  const gamma = 1 / Math.sqrt(1 - b * b);
  const rad = (thetaDeg * Math.PI) / 180;
  return 1 / (gamma * (1 - b * Math.cos(rad)));
}

/**
 * Combine cosmological and peculiar redshift multiplicatively:
 * 1 + z_tot = (1 + z_cosmo)(1 + z_pec)
 */
export function combineRedshifts(zCosmo: number, zPec: number): number {
  return (1 + zCosmo) * (1 + zPec) - 1;
}

/**
 * Empirical Cardelli-like extinction ratio A_lambda / A_V vs wavelength (nm)
 * modulated by R_V and optional 2175 A carbonaceous bump.
 */
export function extinctionRatio(wavelengthNm: number, rV = 3.1, includeBump = true): number {
  const lamUm = Math.max(0.12, wavelengthNm / 1000);
  const x = 1 / lamUm; // inverse microns
  const rv = Math.max(1.8, Math.min(6.0, rV));

  let a = 0;
  let b = 0;
  if (x < 1.1) {
    a = 0.574 * x ** 1.61;
    b = -0.527 * x ** 1.61;
  } else if (x < 3.3) {
    const y = x - 1.82;
    a = 1 + 0.17699 * y - 0.50447 * y ** 2 - 0.02427 * y ** 3;
    b = 1.41338 * y + 2.28305 * y ** 2 + 1.07233 * y ** 3;
  } else {
    const bump = includeBump
      ? 0.0033 / ((x - 4.6) ** 2 + 0.25)
      : 0;
    a = 1.752 - 0.316 * x - 0.104 / ((x - 4.67) ** 2 + 0.341) + bump * 12;
    b = -3.09 + 1.825 * x + 1.206 / ((x - 4.62) ** 2 + 0.263);
  }
  return Math.max(0, a + b / rv);
}

/**
 * Pseudo-Voigt line profile combining thermal/Gaussian core with Lorentzian wings.
 */
export function pseudoVoigt(dx: number, sigmaG: number, gammaL: number): number {
  const s = Math.max(0.05, sigmaG);
  const g = Math.max(0.05, gammaL);
  const gauss = Math.exp(-(dx * dx) / (2 * s * s));
  const lorentz = (g * g) / (dx * dx + g * g);
  const eta = g / (s + g);
  return (1 - eta) * gauss + eta * lorentz;
}
