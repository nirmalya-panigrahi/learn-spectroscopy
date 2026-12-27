import { describe, expect, it } from 'vitest';
import { normalizeAsciiMath, parseMathSegments } from '@/src/utils/mathFormat';

describe('mathFormat utilities', () => {
  it('converts ASCII chemistry and astronomy formulas into inline KaTeX (Blue Pill)', () => {
    const ihd = normalizeAsciiMath('Use IHD = c + (n + p)/2 - (h + x)/2 + 1 for C_c H_h N_n O_o X_x P_p S_s.');
    expect(ihd).toContain('$\\mathrm{IHD} = c + \\tfrac{n+p}{2} - \\tfrac{h+x}{2} + 1$');
    expect(ihd).toContain('$\\mathrm{C}_c\\mathrm{H}_h\\mathrm{N}_n\\mathrm{O}_o\\mathrm{X}_x\\mathrm{P}_p\\mathrm{S}_s$');

    const sed = normalizeAsciiMath('Check F_nu * d_nu = F_lambda * d_lambda and R_V = A_V / E(B - V).');
    expect(sed).toContain('$F_\\nu\\,d\\nu = F_\\lambda\\,d\\lambda$');
    expect(sed).toContain('$R_V = \\frac{A_V}{E(B-V)}$');
  });

  it('does not double-wrap already formatted LaTeX math (Red Pill)', () => {
    const input = 'Already math: $F_nu = 3$ and $$E = mc^2$$.';
    const out = normalizeAsciiMath(input);
    expect(out).toBe(input);
  });

  it('parses mixed text, inline math, and display math into ordered segments', () => {
    const segs = parseMathSegments('Start $a + b$ mid $$c^2$$ end');
    expect(segs).toEqual([
      { type: 'text', value: 'Start ' },
      { type: 'inline-math', value: 'a + b' },
      { type: 'text', value: ' mid ' },
      { type: 'display-math', value: 'c^2' },
      { type: 'text', value: ' end' },
    ]);
  });

  it('handles empty and plain strings gracefully (Red Pill)', () => {
    expect(parseMathSegments('')).toEqual([]);
    expect(parseMathSegments('Plain text only')).toEqual([
      { type: 'text', value: 'Plain text only' },
    ]);
  });

  it('formats updated chemistry and astronomy formulas cleanly without tearing expressions', () => {
    expect(normalizeAsciiMath('L = 4 * pi * d_L^2 * F with d_L')).toBe(
      '$L = 4\\pi d_L^2 F$ with $d_L$',
    );
    expect(normalizeAsciiMath('delta^(3 - alpha) and delta^(2 - alpha)')).toBe(
      '$\\delta^{3 - \\alpha}$ and $\\delta^{2 - \\alpha}$',
    );
    expect(normalizeAsciiMath('(J_aa + J_ee)/2 and (J_ae + J_ea)/2')).toBe(
      '$(J_{aa} + J_{ee})/2$ and $(J_{ae} + J_{ea})/2$',
    );
    expect(normalizeAsciiMath('(D + J)/(D - J), D = sqrt(delta_nu^2 + J^2), +/- delta_nu/2')).toBe(
      '$(D + J)/(D - J)$, $D = \\sqrt{\\Delta\\nu^2 + J^2}$, $\\pm\\,\\Delta\\nu/2$',
    );
    expect(normalizeAsciiMath('k_c = pi * delta_nu / sqrt(2)')).toBe(
      '$k_c = \\pi\\Delta\\nu/\\sqrt{2}$',
    );
    expect(normalizeAsciiMath('nu_iso / nu_orig ~ sqrt(mu_orig / mu_iso)')).toBe(
      '$\\nu_{\\mathrm{iso}}/\\nu_{\\mathrm{orig}} \\approx \\sqrt{\\mu_{\\mathrm{orig}}/\\mu_{\\mathrm{iso}}}$',
    );
    expect(normalizeAsciiMath('(M+2)/M ~ 0.32 n_Cl + 0.97 n_Br + 0.045 n_S')).toBe(
      '$(M+2)/M \\approx 0.32\\,n_{\\mathrm{Cl}} + 0.97\\,n_{\\mathrm{Br}} + 0.045\\,n_{\\mathrm{S}}$',
    );
    expect(normalizeAsciiMath('B_nu (proportional to nu^+2) and B_lambda (proportional to lambda^-4)')).toBe(
      '$B_\\nu$ ($\\propto \\nu^{+2}$) and $B_\\lambda$ ($\\propto \\lambda^{-4}$)',
    );
  });
});

