export interface MathSegment {
  type: 'text' | 'inline-math' | 'display-math';
  value: string;
}

/**
 * Ordered replacements that turn ASCII spectroscopy notation from the attached
 * JSON files into clean LaTeX inline math ($...$). Longer patterns run first
 * so nested expressions are preserved intact.
 */
const ASCII_TO_LATEX_RULES: Array<[RegExp, string]> = [
  [/C_c H_h N_n O_o X_x P_p S_s/g, '$\\mathrm{C}_c\\mathrm{H}_h\\mathrm{N}_n\\mathrm{O}_o\\mathrm{X}_x\\mathrm{P}_p\\mathrm{S}_s$'],
  [/IHD = c \+ \(n \+ p\)\/2 - \(h \+ x\)\/2 \+ 1/g, '$\\mathrm{IHD} = c + \\tfrac{n+p}{2} - \\tfrac{h+x}{2} + 1$'],
  [/F_nu \* d_nu = F_lambda \* d_lambda/g, '$F_\\nu\\,d\\nu = F_\\lambda\\,d\\lambda$'],
  [/F_lambda = F_nu \* \(c \/ lambda\^2\)/g, '$F_\\lambda = F_\\nu\\,\\frac{c}{\\lambda^2}$'],
  [/F_bol = integral\(F_nu d_nu\) = integral\(F_lambda d_lambda\)/g, '$F_{\\mathrm{bol}} = \\int F_\\nu\\,d\\nu = \\int F_\\lambda\\,d\\lambda$'],
  [/L = 4 \* pi \* d_L\^2 \* F/g, '$L = 4\\pi d_L^2 F$'],
  [/N_b \/ N_a = \(g_b \/ g_a\) \* exp\(-\(E_b - E_a\) \/ \(k \* T\)\)/g, '$\\frac{N_b}{N_a} = \\frac{g_b}{g_a}\\exp\\!\\left(-\\frac{E_b - E_a}{kT}\\right)$'],
  [/ln\(\(N_b\/g_b\)\/\(N_a\/g_a\)\)/g, '$\\ln\\!\\left(\\frac{N_b/g_b}{N_a/g_a}\\right)$'],
  [/-\(E_b - E_a\)\/\(k\*T\)/g, '$-(E_b - E_a)/(kT)$'],
  [/\(N_\{j\+1\} \* P_e\) \/ N_j/g, '$\\frac{N_{j+1}\\,P_e}{N_j}$'],
  [/N_\{j\+1\}\/N_j/g, '$N_{j+1}/N_j$'],
  [/W_lambda proportional to sqrt\(N \* f \* gamma \* lambda\^4\)/g, '$W_\\lambda \\propto \\sqrt{N f \\gamma \\lambda^4}$'],
  [/W_lambda proportional to N \* f \* lambda\^2/g, '$W_\\lambda \\propto N f \\lambda^2$'],
  [/W_obs = \(1 \+ z\) \* W_rest/g, '$W_{\\mathrm{obs}} = (1+z)\\,W_{\\mathrm{rest}}$'],
  [/sigma_v = sqrt\(k \* T \/ m\)/g, '$\\sigma_v = \\sqrt{kT/m}$'],
  [/lambda_obs,A \/ lambda_obs,B = lambda_rest,A \/ lambda_rest,B/g, '$\\frac{\\lambda_{\\mathrm{obs},A}}{\\lambda_{\\mathrm{obs},B}} = \\frac{\\lambda_{\\mathrm{rest},A}}{\\lambda_{\\mathrm{rest},B}}$'],
  [/delta = \[gamma \* \(1 - beta \* cos\(theta\)\)\]\^\(-1\)/g, '$\\delta = [\\gamma(1 - \\beta\\cos\\theta)]^{-1}$'],
  [/delta\^\(3 - alpha\)/g, '$\\delta^{3 - \\alpha}$'],
  [/delta\^\(2 - alpha\)/g, '$\\delta^{2 - \\alpha}$'],
  [/I_bol,obs = I_bol,emit \/ \(1 \+ z\)\^4/g, '$I_{\\mathrm{bol,obs}} = \\frac{I_{\\mathrm{bol,emit}}}{(1+z)^4}$'],
  [/lambda_obs = lambda_edge \* \(1 \+ z_abs\)/g, '$\\lambda_{\\mathrm{obs}} = \\lambda_{\\mathrm{edge}}(1+z_{\\mathrm{abs}})$'],
  [/A_lambda = tau_lambda \* 1\.086/g, '$A_\\lambda = 1.086\\,\\tau_\\lambda$'],
  [/E\(B - V\) = \(m_B - m_V\)_obs - \(m_B - m_V\)_intr = A_B - A_V/g, '$E(B-V) = (m_B - m_V)_{\\mathrm{obs}} - (m_B - m_V)_{\\mathrm{intr}} = A_B - A_V$'],
  [/R_V = A_V \/ E\(B - V\)/g, '$R_V = \\frac{A_V}{E(B-V)}$'],
  [/A_V = R_V \* E\(B - V\)/g, '$A_V = R_V\\,E(B-V)$'],
  [/3J = A cos\^2\(phi\) \+ B cos\(phi\) \+ C/g, '$^3J = A\\cos^2\\phi + B\\cos\\phi + C$'],
  [/3J_obs = sum_i\(p_i \* 3J_i\)/g, '$^3J_{\\mathrm{obs}} = \\sum_i p_i\\,^3J_i$'],
  [/\(J_aa \+ J_ee\)\/2/g, '$(J_{aa} + J_{ee})/2$'],
  [/\(J_ae \+ J_ea\)\/2/g, '$(J_{ae} + J_{ea})/2$'],
  [/\|delta_A - delta_B\| \/ J_AB/g, '$|\\delta_A - \\delta_B| / J_{AB}$'],
  [/\(D \+ J\)\/\(D - J\)/g, '$(D + J)/(D - J)$'],
  [/D = sqrt\(delta_nu\^2 \+ J\^2\)/g, '$D = \\sqrt{\\Delta\\nu^2 + J^2}$'],
  [/\+\/- delta_nu\/2/g, '$\\pm\\,\\Delta\\nu/2$'],
  [/k_c = pi \* delta_nu \/ sqrt\(2\)/g, '$k_c = \\pi\\Delta\\nu/\\sqrt{2}$'],
  [/delta_obs = p_A \* delta_A \+ p_B \* delta_B/g, '$\\delta_{\\mathrm{obs}} = p_A\\delta_A + p_B\\delta_B$'],
  [/\(M\+2\)\/M ~ 0\.32 n_Cl \+ 0\.97 n_Br \+ 0\.045 n_S/g, '$(M+2)/M \\approx 0.32\\,n_{\\mathrm{Cl}} + 0.97\\,n_{\\mathrm{Br}} + 0.045\\,n_{\\mathrm{S}}$'],
  [/d\(mu\)\/dQ != 0/g, '$\\frac{d\\mu}{dQ} \\neq 0$'],
  [/nu_iso \/ nu_orig ~ sqrt\(mu_orig \/ mu_iso\)/g, '$\\nu_{\\mathrm{iso}}/\\nu_{\\mathrm{orig}} \\approx \\sqrt{\\mu_{\\mathrm{orig}}/\\mu_{\\mathrm{iso}}}$'],
  [/sqrt\(mu_orig \/ mu_iso\)/g, '$\\sqrt{\\mu_{\\mathrm{orig}}/\\mu_{\\mathrm{iso}}}$'],
  [/proportional to nu\^\+2/g, '$\\propto \\nu^{+2}$'],
  [/proportional to lambda\^-4/g, '$\\propto \\lambda^{-4}$'],
  [/alpha_thin = -\(p - 1\)\/2/g, '$\\alpha_{\\mathrm{thin}} = -\\frac{p-1}{2}$'],
  [/exp\(-h\*nu \/ \(k\*T_e\)\)/g, '$\\exp(-h\\nu / kT_e)$'],
  [/k\*T_e/g, '$kT_e$'],
  [/B_nu proportional to nu\^2/g, '$B_\\nu \\propto \\nu^2$'],
  [/B_lambda proportional to lambda\^\(-4\)/g, '$B_\\lambda \\propto \\lambda^{-4}$'],
  [/F_nu proportional to nu\^alpha/g, '$F_\\nu \\propto \\nu^{\\alpha}$'],
  [/F_lambda is proportional to lambda\^\(-2 - alpha\)/g, '$F_\\lambda \\propto \\lambda^{-2-\\alpha}$'],
  [/\(1 \+ z_cosmo\)\*\(1 \+ z_pec\) - 1/g, '$(1+z_{\\mathrm{cosmo}})(1+z_{\\mathrm{pec}}) - 1$'],
  [/R = lambda \/ delta_lambda/g, '$R = \\lambda / \\Delta\\lambda$'],
  [/delta\(m\/z\) = 1\.003\/z/g, '$\\Delta(m/z) = 1.003/z$'],
  [/I_c \* exp\(-tau_source\)/g, '$I_c e^{-\\tau_{\\mathrm{source}}}$'],
  [/cos\^2\(theta\)/g, '$\\cos^2\\theta$'],
  [/cos\(theta\)/g, '$\\cos\\theta$'],
  [/nu\^\(5\/2\)/g, '$\\nu^{5/2}$'],
  [/\(1 \+ z\)\^\(-4\)/g, '$(1+z)^{-4}$'],
  [/m\^\(-1\/2\)/g, '$m^{-1/2}$'],
  [/tau_0 >> 10\^3/g, '$\\tau_0 \\gg 10^3$'],
  [/tau_0 << 1/g, '$\\tau_0 \\ll 1$'],
  [/tau_edge >> 1/g, '$\\tau_{\\mathrm{edge}} \\gg 1$'],
  [/tau_nu ~ 1/g, '$\\tau_\\nu \\approx 1$'],
  [/T_b >> 10\^12 K/g, '$T_b \\gg 10^{12}\\,\\mathrm{K}$'],
  [/\(1 \+ z\) >> 1/g, '$(1+z) \\gg 1$'],
  [/k\*T >> E_b - E_a/g, '$kT \\gg E_b - E_a$'],
  [/h\*nu << k\*T/g, '$h\\nu \\ll kT$'],
  [/h\*nu >> k\*T/g, '$h\\nu \\gg kT$'],
  [/Delta_E << k\*T/g, '$\\Delta E \\ll kT$'],
  [/k << delta_omega/g, '$k \\ll \\Delta\\omega$'],
  [/k >> delta_omega/g, '$k \\gg \\Delta\\omega$'],
  [/p_A >> p_B/g, '$p_A \\gg p_B$'],
  [/R_V >> 3\.1/g, '$R_V \\gg 3.1$'],
  [/delta_v < FWHM_total/g, '$\\Delta v < \\mathrm{FWHM}_{\\mathrm{total}}$'],
  [/delta_nu -> 0/g, '$\\Delta\\nu \\to 0$'],
  [/X_ion -> 1/g, '$X_{\\mathrm{ion}} \\to 1$'],
  [/n->pi\*/g, '$n \\to \\pi^*$'],
  [/pi->pi\*/g, '$\\pi \\to \\pi^*$'],
  [/Delta G\^ddagger/g, '$\\Delta G^\\ddagger$'],
  [/delta_nu \/ J/g, '$\\Delta\\nu / J$'],
  [/delta_nu/g, '$\\Delta\\nu$'],
  [/delta_omega/g, '$\\Delta\\omega$'],
  [/delta_lambda/g, '$\\Delta\\lambda$'],
  [/nu\*F_nu/g, '$\\nu F_\\nu$'],
  [/B_nu\(T\)/g, '$B_\\nu(T)$'],
  [/B_lambda\(T\)/g, '$B_\\lambda(T)$'],
  [/\bB_nu\b/g, '$B_\\nu$'],
  [/\bB_lambda\b/g, '$B_\\lambda$'],
  [/\bS_nu\b/g, '$S_\\nu$'],
  [/\bd_L\b/g, '$d_L$'],
  [/\bnu_sa\b/g, '$\\nu_{\\mathrm{sa}}$'],
  [/lambda_max/g, '$\\lambda_{\\max}$'],
  [/nu_max/g, '$\\nu_{\\max}$'],
  [/lambda_eff/g, '$\\lambda_{\\mathrm{eff}}$'],
  [/lambda_obs/g, '$\\lambda_{\\mathrm{obs}}$'],
  [/lambda_rest/g, '$\\lambda_{\\mathrm{rest}}$'],
  [/W_lambda/g, '$W_\\lambda$'],
  [/W_blend < W_1 \+ W_2/g, '$W_{\\mathrm{blend}} < W_1 + W_2$'],
  [/F_nu/g, '$F_\\nu$'],
  [/F_lambda/g, '$F_\\lambda$'],
  [/F_bol/g, '$F_{\\mathrm{bol}}$'],
  [/A_V/g, '$A_V$'],
  [/R_V/g, '$R_V$'],
  [/A_B/g, '$A_B$'],
  [/P_e/g, '$P_e$'],
  [/T_eff/g, '$T_{\\mathrm{eff}}$'],
  [/T_star/g, '$T_*$'],
  [/T_ion/g, '$T_{\\mathrm{ion}}$'],
  [/T_e/g, '$T_e$'],
  [/T_b/g, '$T_b$'],
  [/T_c/g, '$T_c$'],
  [/n_e/g, '$n_e$'],
  [/N_H_I/g, '$N_{\\mathrm{H\\,I}}$'],
  [/N_H/g, '$N_{\\mathrm{H}}$'],
  [/N_ion/g, '$N_{\\mathrm{ion}}$'],
  [/N_E/g, '$N_E$'],
  [/N_i/g, '$N_i$'],
  [/N_tot/g, '$N_{\\mathrm{tot}}$'],
  [/N_j/g, '$N_j$'],
  [/g_b \/ g_a/g, '$g_b / g_a$'],
  [/\bg_i\b/g, '$g_i$'],
  [/\bC_f\b/g, '$C_f$'],
  [/\bxi_t\b/g, '$\\xi_t$'],
  [/\bm_R\b/g, '$m_R$'],
  [/\bM_Q\b/g, '$M_Q$'],
  [/sigma_edge/g, '$\\sigma_{\\mathrm{edge}}$'],
  [/p_A/g, '$p_A$'],
  [/p_B/g, '$p_B$'],
  [/z_abs/g, '$z_{\\mathrm{abs}}$'],
  [/z_cosmo/g, '$z_{\\mathrm{cosmo}}$'],
  [/z_em/g, '$z_{\\mathrm{em}}$'],
  [/z_tot/g, '$z_{\\mathrm{tot}}$'],
  [/\bv_r\b/g, '$v_r$'],
  [/v_pec \/ c/g, '$v_{\\mathrm{pec}}/c$'],
  [/v\*sin\(i\)/g, '$v\\sin i$'],
  [/3J\(H,H\)/g, '$^3J(\\mathrm{H,H})$'],
  [/3J_cis/g, '$^3J_{\\mathrm{cis}}$'],
  [/3J_trans/g, '$^3J_{\\mathrm{trans}}$'],
  [/3J/g, '$^3J$'],
  [/J_AB/g, '$J_{AB}$'],
  [/3N - 6/g, '$3N - 6$'],
  [/3N - 5/g, '$3N - 5$'],
  [/C_n/g, '$C_n$'],
  [/S_n/g, '$S_n$'],
  [/n >= 2/g, '$n \\ge 2$'],
  [/phi ~ 180 deg/g, '$\\phi \\approx 180^\\circ$'],
  [/phi ~ 60 deg/g, '$\\phi \\approx 60^\\circ$'],
  [/~55 deg/g, '$\\approx 55^\\circ$'],
  [/~120 deg/g, '$\\approx 120^\\circ$'],
  [/2175 A/g, '$2175\\,\\text{\\AA}$'],
  [/cm\^-1/g, '$\\mathrm{cm}^{-1}$'],
  [/1H\/13C NMR/g, '$^1\\mathrm{H}/^{13}\\mathrm{C}$ NMR'],
  [/1H NMR/g, '$^1\\mathrm{H}$ NMR'],
  [/13C\/12C/g, '$^{13}\\mathrm{C}/^{12}\\mathrm{C}$'],
  [/13C/g, '$^{13}\\mathrm{C}$'],
  [/12C/g, '$^{12}\\mathrm{C}$'],
  [/18O\/16O/g, '$^{18}\\mathrm{O}/^{16}\\mathrm{O}$'],
  [/18O/g, '$^{18}\\mathrm{O}$'],
  [/81Br\/79Br/g, '$^{81}\\mathrm{Br}/^{79}\\mathrm{Br}$'],
  [/37Cl\/35Cl/g, '$^{37}\\mathrm{Cl}/^{35}\\mathrm{Cl}$'],
  [/34S/g, '$^{34}\\mathrm{S}$'],
  [/2H/g, '$^{2}\\mathrm{H}$'],
  [/R-C#C-R/g, '$\\mathrm{R{-}C{\\equiv}C{-}R}$'],
  [/C#C/g, '$\\mathrm{C{\\equiv}C}$'],
  [/M\+\./g, '$\\mathrm{M}^{+\\bullet}$'],
  [/\[M\+Na\]\+/g, '$[\\mathrm{M}+\\mathrm{Na}]^+$'],
  [/\[M\+NH4\]\+/g, '$[\\mathrm{M}+\\mathrm{NH}_4]^+$'],
  [/\[M\+K\]\+/g, '$[\\mathrm{M}+\\mathrm{K}]^+$'],
  [/\[M\+H\]\+/g, '$[\\mathrm{M}+\\mathrm{H}]^+$'],
  [/\[M-H\]-/g, '$[\\mathrm{M}-\\mathrm{H}]^-$'],
  [/\bAA'BB'\b/g, "$\\mathrm{AA'BB'}$"],
  [/\bAA'XX'\b/g, "$\\mathrm{AA'XX'}$"],
  [/\bA2B2\b/g, '$\\mathrm{A_2B_2}$'],
  [/\bCH2\b/g, '$\\mathrm{CH_2}$'],
  [/\bCO2\b/g, '$\\mathrm{CO_2}$'],
  [/\bSO2\b/g, '$\\mathrm{SO_2}$'],
  [/\bPO4\b/g, '$\\mathrm{PO_4}$'],
  [/\bepsilon\b/g, '$\\varepsilon$'],
  [/\bdelta\b/g, '$\\delta$'],
  [/\btheta\b/g, '$\\theta$'],
  [/\bphi\b/g, '$\\phi$'],
  [/\bsigma\b/g, '$\\sigma$'],
  [/\bchi_j\b/g, '$\\chi_j$'],
  [/\bf_1\/f_2\b/g, '$f_1/f_2$'],
  [/\bZ_A \/ Z_B\b/g, '$Z_A / Z_B$'],
  [/\b\[Z\/H\]\b/g, '$[Z/\\mathrm{H}]$'],
];

/**
 * Only applies ASCII-to-LaTeX rules to plain-text regions outside existing
 * $...$ or $$...$$ delimiters so explicit LaTeX is never double-wrapped.
 */
export function normalizeAsciiMath(input: string): string {
  if (!input) return '';
  const protectedTokens: string[] = [];
  const stash = (token: string) => {
    const id = protectedTokens.length;
    protectedTokens.push(token);
    return `\uE000${id}\uE001`;
  };

  // Preserve any pre-existing $$...$$ or $...$ math verbatim
  let out = input.replace(/(\$\$[\s\S]*?\$\$|\$[^$]+?\$)/g, (m) => stash(m));

  // Apply ASCII-to-LaTeX rules once, stashing each converted $...$ immediately
  for (const [pattern, replacement] of ASCII_TO_LATEX_RULES) {
    out = out.replace(pattern, () => stash(replacement));
  }

  // Restore all stashed LaTeX blocks
  return out.replace(/\uE000(\d+)\uE001/g, (_, idx) => protectedTokens[Number(idx)] ?? '');
}

/**
 * Splits a string containing $$...$$ and $...$ math delimiters into typed
 * segments for safe React + KaTeX rendering.
 */
export function parseMathSegments(input: string): MathSegment[] {
  const normalized = normalizeAsciiMath(input);
  if (!normalized) return [];

  const segments: MathSegment[] = [];
  const regex = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: normalized.slice(lastIndex, match.index),
      });
    }

    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({
        type: 'display-math',
        value: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({
        type: 'inline-math',
        value: token.slice(1, -1).trim(),
      });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < normalized.length) {
    segments.push({
      type: 'text',
      value: normalized.slice(lastIndex),
    });
  }

  return segments;
}
