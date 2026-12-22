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
});
