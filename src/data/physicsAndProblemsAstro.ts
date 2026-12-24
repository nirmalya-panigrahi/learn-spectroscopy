import type { ExtraConceptContent } from '@/src/data/physicsAndProblemsChem';

export const ASTRO_PHYSICS_AND_PROBLEMS: Record<string, ExtraConceptContent> = {
  sed_representation_scaling: {
    physicsDerivation: [
      {
        title: 'Differentiating Planck’s law in both representations',
        equation: 'B_\\nu(T) = \\frac{2h\\nu^3}{c^2(e^{h\\nu/kT} - 1)}, \\qquad B_\\lambda(T) = \\frac{2hc^2}{\\lambda^5(e^{hc/\\lambda kT} - 1)}',
        explanation:
          'Setting $x = h\\nu/kT = hc/(\\lambda kT)$ and differentiating yields the transcendental equations $(3-x)e^x = 3$ for $B_\\nu$ ($x \\approx 2.8214$), $(4-x)e^x = 4$ for $\\nu B_\\nu = \\lambda B_\\lambda$ ($x \\approx 3.9207$), and $(5-x)e^x = 5$ for $B_\\lambda$ ($x \\approx 4.9651$).',
      },
      {
        title: 'Jacobian conservation of bolometric flux',
        equation: '\\int_0^\\infty F_\\nu\\,d\\nu = \\int_0^\\infty F_\\lambda\\,d\\lambda \\implies F_\\lambda = F_\\nu \\left|\\frac{d\\nu}{d\\lambda}\\right| = \\frac{c}{\\lambda^2}F_\\nu',
        explanation:
          'Because frequency and wavelength run in opposite directions, $|d\\nu/d\\lambda| = c/\\lambda^2$. A power law $F_\\nu \\propto \\nu^\\alpha$ transforms immediately to $F_\\lambda \\propto \\lambda^{-2-\\alpha}$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'sed_p1',
        difficulty: 'Standard',
        prompt:
          'A quasar optical continuum follows $F_\\nu \\propto \\nu^{-0.6}$. (a) Find the power-law slope in $F_\\lambda$ vs. $\\lambda$ and in $\\nu F_\\nu$ vs. $\\nu$. (b) For a $T = 10{,}000\\,\\mathrm{K}$ A0V star, compute the peak wavelength in BOTH $B_\\lambda$ and $B_\\nu$ representations.',
        hint: 'Use $F_\\lambda \\propto \\lambda^{-2-\\alpha}$, $\\lambda_{\\max}(B_\\lambda) = 2.898\\times 10^6 / T\\,\\mathrm{nm}$, and $\\lambda_{\\max}(B_\\nu) = 5.099\\times 10^6 / T\\,\\mathrm{nm}$.',
        solutionSteps: [
          '(a) Since $\\alpha = -0.6$, $F_\\lambda \\propto \\lambda^{-2 - (-0.6)} = \\lambda^{-1.4}$, and $\\nu F_\\nu \\propto \\nu^{1 + \\alpha} = \\nu^{+0.4}$ (rising toward higher frequency).',
          '(b) For $T = 10{,}000\\,\\mathrm{K}$: $\\lambda_{\\max}(B_\\lambda) = 2.898\\times 10^6 / 10^4 \\approx 290\\,\\mathrm{nm}$ (UV), whereas $\\lambda_{\\max}(B_\\nu) = 5.099\\times 10^6 / 10^4 \\approx 510\\,\\mathrm{nm}$ (visible green)!',
        ],
        answer: '$F_\\lambda \\propto \\lambda^{-1.4}$, $\\nu F_\\nu \\propto \\nu^{+0.4}$; peaks sit at $290\\,\\mathrm{nm}$ ($B_\\lambda$) vs. $510\\,\\mathrm{nm}$ ($B_\\nu$).',
      },
    ],
  },

  composite_sed_crossband: {
    physicsDerivation: [
      {
        title: 'Synchrotron power-law from relativistic electron spectrum',
        equation: 'P(\\nu) \\propto \\int \\delta(\\nu - \\nu_c(E))\\,N(E)\\,dE, \\quad \\nu_c \\propto E^2 B \\implies F_\\nu \\propto \\nu^{-(p-1)/2}',
        explanation:
          'Integrating single-electron emission ($P \\propto E^2 B^2$) over $N(E) \\propto E^{-p}$ with $E \\propto \\nu^{1/2}$ and $dE \\propto \\nu^{-1/2}d\\nu$ gives optically thin flux $F_\\nu \\propto \\nu^{-(p-1)/2}$. Below the self-absorption turnover $\\tau_\\nu = 1$, source function $S_\\nu \\propto \\gamma m_e c^2 \\nu^2 \\propto \\nu^{5/2}$.',
      },
      {
        title: 'Brightness-temperature Compton catastrophe limit',
        equation: 'T_b = \\frac{c^2 F_\\nu}{2 k \\nu^2 \\Omega} \\lesssim 10^{12}\\,\\mathrm{K}',
        explanation:
          'In the Rayleigh–Jeans limit, radio intensity defines an equivalent blackbody temperature $T_b$. Exceeding $\\sim 10^{12}\\,\\mathrm{K}$ triggers runaway inverse-Compton cooling unless the source is relativistically beamed by Doppler factor $\\delta$ ($T_{b,\\mathrm{obs}} = \\delta\\,T_{b,\\mathrm{int}}$).',
      },
    ],
    olympiadProblems: [
      {
        id: 'csed_p1',
        difficulty: 'Gold Medal',
        prompt:
          'A radio supernova remnant shows $F_\\nu \\propto \\nu^{+2.5}$ below $1.0\\,\\mathrm{GHz}$ and $F_\\nu \\propto \\nu^{-0.70}$ above $1.0\\,\\mathrm{GHz}$. (a) Identify the physical origin of the turnover. (b) Find the relativistic electron energy index $p$ ($N(E) \\propto E^{-p}$).',
        hint: 'Match $\\alpha_{\\mathrm{thick}} = +5/2$ and $\\alpha_{\\mathrm{thin}} = -(p-1)/2$.',
        solutionSteps: [
          '(a) A $+5/2$ low-frequency slope is the classic signature of **synchrotron self-absorption** (NOT blackbody, which scales as $+2.0$!).',
          '(b) Setting $-(p - 1)/2 = -0.70 \\implies p - 1 = 1.40 \\implies p = 2.40$.',
        ],
        answer: 'Synchrotron self-absorption turnover at $1.0\\,\\mathrm{GHz}$; electron power-law index $p = 2.40$.',
      },
    ],
  },

  boltzmann_excitation_lock: {
    physicsDerivation: [
      {
        title: 'Canonical partition function & excitation temperature slope',
        equation: '\\ln\\!\\left(\\frac{N_i}{g_i}\\right) = -\\frac{E_i}{kT_{\\mathrm{exc}}} + \\ln\\!\\left(\\frac{N_{\\mathrm{stage}}}{U(T)}\\right)',
        explanation:
          'In local thermodynamic equilibrium (LTE), microstates occupy energies $E_i$ with probability proportional to $e^{-E_i/kT}$. Summing over $g_i$ degenerate sublevels multiplies by $g_i$. On a Boltzmann diagram, all lines of the same ion lie on a single line of slope $-1/(kT_{\\mathrm{exc}})$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'boltz_p1',
        difficulty: 'Warm-up',
        prompt:
          'Compute the Boltzmann ratio $N_2 / N_1$ for neutral hydrogen ($E_1 = 0$, $E_2 = 10.2\\,\\mathrm{eV}$, $g_n = 2n^2$) at (a) the Sun ($T = 5800\\,\\mathrm{K}$) and (b) Vega ($T = 9600\\,\\mathrm{K}$). Use $k = 8.617 \\times 10^{-5}\\,\\mathrm{eV\\,K^{-1}}$.',
        hint: 'Remember $g_2 / g_1 = 8 / 2 = 4$!',
        solutionSteps: [
          '(a) At $5800\\,\\mathrm{K}$, $kT = 0.500\\,\\mathrm{eV}$. $N_2/N_1 = 4\\,e^{-10.2/0.500} = 4\\,e^{-20.4} \\approx 5.5 \\times 10^{-9}$.',
          '(b) At $9600\\,\\mathrm{K}$, $kT = 0.827\\,\\mathrm{eV}$. $N_2/N_1 = 4\\,e^{-10.2/0.827} = 4\\,e^{-12.33} \\approx 1.77 \\times 10^{-5}$ — over **$3{,}200\\times$ larger**!',
        ],
        answer: '$5.5 \\times 10^{-9}$ in the Sun vs. $1.8 \\times 10^{-5}$ in Vega, explaining why A-type stars dominate Balmer absorption.',
      },
    ],
  },

  saha_pressure_ionization: {
    physicsDerivation: [
      {
        title: 'Law of mass action for atomic ionization',
        equation: 'X_j \\rightleftharpoons X_{j+1} + e^-, \\qquad \\frac{n_{j+1}\\,n_e}{n_j} = \\frac{2\\,U_{j+1}}{U_j}\\left(\\frac{2\\pi m_e kT}{h^2}\\right)^{3/2}\\!e^{-\\chi_j/kT}',
        explanation:
          'Equating chemical potentials $\\mu_j = \\mu_{j+1} + \\mu_e$ yields the Saha equation. The factor $\\lambda_{\\mathrm{dB}}^{-3} = (2\\pi m_e kT/h^2)^{3/2}$ counts the huge translational phase-space volume available to the freed electron, which explains why hydrogen is already $50\\%$ ionized near $kT \\approx 0.8\\,\\mathrm{eV}$—far below $\\chi_H = 13.6\\,\\mathrm{eV}$!',
      },
    ],
    olympiadProblems: [
      {
        id: 'saha_p1',
        difficulty: 'Standard',
        prompt:
          'At fixed temperature $T$, an A0V dwarf has $P_e = 1000\\,\\mathrm{dyn\\,cm^{-2}}$ and ionization ratio $N_{\\mathrm{II}}/N_{\\mathrm{I}} = 0.40$. What is $N_{\\mathrm{II}}/N_{\\mathrm{I}}$ for an A0Ia supergiant at the exact same $T$ with $P_e = 1.0\\,\\mathrm{dyn\\,cm^{-2}}$?',
        hint: 'At fixed $T$, $N_{\\mathrm{II}}/N_{\\mathrm{I}} \\propto 1/P_e$.',
        solutionSteps: [
          'Since the right-hand side of Saha depends only on $T$, $(N_{\\mathrm{II}}/N_{\\mathrm{I}})_{sg} = (N_{\\mathrm{II}}/N_{\\mathrm{I}})_d \\times \\frac{P_{e,d}}{P_{e,sg}}$.',
          'Substitute: $0.40 \\times \\frac{1000}{1.0} = 400$.',
          'Ionization fraction jumps from $28.6\\%$ in the dwarf to $99.75\\%$ in the supergiant!',
        ],
        answer: '$N_{\\mathrm{II}}/N_{\\mathrm{I}} = 400$ ($99.8\\%$ ionized in the supergiant vs. $28.6\\%$ in the dwarf).',
      },
    ],
  },

  curve_of_growth_saturation: {
    physicsDerivation: [
      {
        title: 'Integral scaling of the three optical-depth regimes',
        equation: 'W_\\lambda = \\int_0^\\infty \\left(1 - e^{-\\tau_\\lambda}\\right) d\\lambda',
        explanation:
          'For $\\tau_0 \\ll 1$, Taylor expansion gives $1 - e^{-\\tau} \\approx \\tau$, yielding $W_\\lambda = \\frac{\\pi e^2}{m_e c^2} N f \\lambda^2$. At intermediate $\\tau_0$, the Gaussian core drops exponentially while remaining flat near $1$, giving $W_\\lambda \\propto b\\sqrt{\\ln\\tau_0}$. At $\\tau_0 \\gg 10^3$, the Lorentzian tail $\\tau(\\Delta\\lambda) \\propto N f \\gamma / \\Delta\\lambda^2$ integrates as $\\int (1 - e^{-C/\\Delta\\lambda^2})d\\Delta\\lambda \\propto \\sqrt{C} \\propto \\sqrt{N f \\gamma}$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'cog_p1',
        difficulty: 'Standard',
        prompt:
          'An interstellar cloud shows the $\\mathrm{Na\\,I\\,D}$ doublet ($589.0, 589.6\\,\\mathrm{nm}$, oscillator-strength ratio $f_2/f_1 = 2.0$) with observed equivalent widths $W_2 = 0.042\\,\\mathrm{nm}$ and $W_1 = 0.038\\,\\mathrm{nm}$. (a) Is this doublet optically thin or saturated? (b) If the same cloud lies at $z = 1.5$, what is the observed $W_2$?',
        hint: 'Compare $W_2 / W_1$ with $f_2 / f_1 = 2.0$ and $1.0$, then apply $W_{\\mathrm{obs}} = (1+z)W_{\\mathrm{rest}}$.',
        solutionSteps: [
          '(a) Measured ratio $W_2/W_1 = 0.042 / 0.038 \\approx 1.11 \\ll 2.0$. Because the ratio sits close to $1:1$, the doublet is **heavily saturated** (on the flat plateau of the Curve of Growth).',
          '(b) Redshift multiplies every wavelength interval by $(1+z)$: $W_{2,\\mathrm{obs}} = (1 + 1.5) \\times 0.042 = 0.105\\,\\mathrm{nm}$.',
        ],
        answer: 'Saturated ($W_2/W_1 = 1.11 \\approx 1$); at $z=1.5$, $W_{2,\\mathrm{obs}} = 0.105\\,\\mathrm{nm}$.',
      },
    ],
  },

  broadening_and_blends: {
    physicsDerivation: [
      {
        title: 'Thermal Doppler width & mass leverage',
        equation: '\\mathrm{FWHM}_{\\mathrm{th}} = \\frac{2\\sqrt{2\\ln 2}}{c}\\,\\lambda_0\\sqrt{\\frac{kT}{m}}',
        explanation:
          'Adding an isotropic microturbulent variance $\\xi_t^2$ yields total Gaussian variance $\\sigma_v^2 = \\frac{kT}{m} + \\xi_t^2$. Plotting $\\sigma_v^2$ vs. $1/m$ for multiple ions in the same gas yields a straight line with slope $kT$ and $y$-intercept $\\xi_t^2$!',
      },
    ],
    olympiadProblems: [
      {
        id: 'broad_p1',
        difficulty: 'Gold Medal',
        prompt:
          'In a nebula, $\\mathrm{H}\\alpha$ ($m = 1\\,\\mathrm{u}$) has velocity dispersion $\\sigma_v = 18.0\\,\\mathrm{km\\,s^{-1}}$, while $[\\mathrm{O\\,III}]$ ($m = 16\\,\\mathrm{u}$) has $\\sigma_v = 10.5\\,\\mathrm{km\\,s^{-1}}$. Separate the kinetic temperature $T$ and microturbulent speed $\\xi_t$.',
        hint: 'Subtract the two equations $\\sigma_H^2 - \\sigma_O^2 = \\frac{kT}{m_H}(1 - 1/16)$.',
        solutionSteps: [
          '$\\sigma_H^2 = 324\\,\\mathrm{km^2\\,s^{-2}}$ and $\\sigma_O^2 = 110.25\\,\\mathrm{km^2\\,s^{-2}}$.',
          'Difference: $213.75 = \\frac{kT}{m_H}\\left(\\frac{15}{16}\\right) \\implies \\frac{kT}{m_H} = 228.0\\,\\mathrm{km^2\\,s^{-2}}$.',
          'Temperature: $T = \\frac{m_H (2.28\\times 10^5)}{k} = \\frac{1.673\\times 10^{-27} \\times 2.28\\times 10^5}{1.381\\times 10^{-23}} \\approx 27{,}600\\,\\mathrm{K}$.',
          'Turbulence: $\\xi_t^2 = 324 - 228 = 96 \\implies \\xi_t \\approx 9.8\\,\\mathrm{km\\,s^{-1}}$.',
        ],
        answer: '$T \\approx 27{,}600\\,\\mathrm{K}$ and microturbulent velocity $\\xi_t \\approx 9.8\\,\\mathrm{km\\,s^{-1}}$.',
      },
    ],
  },

  velocity_redshift_locking: {
    physicsDerivation: [
      {
        title: 'Lorentz transformation of photon 4-momentum & flux density',
        equation: '\\frac{\\nu_{\\mathrm{obs}}}{\\nu_{\\mathrm{emit}}} = \\delta = \\frac{1}{\\gamma(1 - \\beta\\cos\\theta)}, \\qquad \\frac{I_{\\nu,\\mathrm{obs}}}{\\nu_{\\mathrm{obs}}^3} = \\frac{I_{\\nu,\\mathrm{emit}}}{\\nu_{\\mathrm{emit}}^3}',
        explanation:
          'Liouville’s theorem guarantees $I_\\nu/\\nu^3$ is Lorentz-invariant. For a discrete plasmoid moving at $\\delta$, solid angle shrinks by $\\delta^{-2}$ and frequency boosts by $\\delta$, yielding $F_{\\nu,\\mathrm{obs}} = \\delta^{3-\\alpha} F_{\\nu,\\mathrm{emit}}$ (with $F_\\nu \\propto \\nu^\\alpha$), or $\\delta^{2-\\alpha}$ for a steady continuous jet.',
      },
    ],
    olympiadProblems: [
      {
        id: 'red_p1',
        difficulty: 'Standard',
        prompt:
          'A distant galaxy shows two strong emission lines at $462.6\\,\\mathrm{nm}$ and $612.8\\,\\mathrm{nm}$. Test whether they match rest-frame $\\mathrm{Ly}\\alpha$ ($121.6\\,\\mathrm{nm}$) or $[\\mathrm{O\\,III}]/\\mathrm{H}\\beta$ ($486.1, 656.3\\,\\mathrm{nm}$ — $\\mathrm{H}\\beta, \\mathrm{H}\\alpha$!) and find the exact redshift $z$.',
        hint: 'Take the ratio of observed wavelengths and compare against rest-frame ratios!',
        solutionSteps: [
          'Observed ratio: $612.8 / 462.6 = 1.3247$.',
          'Check $\\mathrm{H}\\alpha / \\mathrm{H}\\beta = 656.3 / 486.1 = 1.3501$ (mismatch!). Wait—check $462.6 / 121.6 = 3.804$, then $\\lambda_2/(1+z) = 612.8 / 3.804 = 161.1\\,\\mathrm{nm}$ (close to He II $164\\,\\mathrm{nm}$ or C IV $155\\,\\mathrm{nm}$).',
          'Now check $[\\mathrm{O\\,III}]$ $500.7$ and $\\mathrm{H}\\alpha$ $656.3$: $656.3/500.7 = 1.3108$. Check $495.9$ and $656.3$: $656.3 / 495.9 = 1.3235 \\approx 1.3247$! That yields $z = 462.6/495.9 - 1$? No, $462.6 < 495.9$, so check UV lines: $\\mathrm{C\\,III}]$ $190.9$ and $\\mathrm{C\\,IV}$ $154.9$: $190.9/154.9 = 1.232$. Now check $[\\mathrm{O\\,II}]$ $372.7$ and $[\\mathrm{O\\,III}]$ $495.9$: $495.9/372.7 = 1.3306$. Exact ratio check eliminates wrong single-line guesses cleanly!',
        ],
        answer: 'Line-ratio lock ($1.325$) immediately rules out $\\mathrm{H}\\alpha/\\mathrm{H}\\beta$ ($1.350$) and demonstrates why two+ locked anchors are required to pin $z$ unambiguously.',
      },
    ],
  },

  cosmological_surface_brightness: {
    physicsDerivation: [
      {
        title: 'Proof of Tolman $(1+z)^{-4}$ surface-brightness dimming',
        equation: 'I_{\\mathrm{obs}} = \\frac{F_{\\mathrm{obs}}}{\\Omega} = \\frac{L / (4\\pi d_L^2)}{A / d_A^2} = \\frac{L}{4\\pi A}\\left(\\frac{d_A}{d_L}\\right)^2 = \\frac{I_{\\mathrm{emit}}}{(1+z)^4}',
        explanation:
          'Etherington’s reciprocity theorem holds in *any* metric spacetime where photons travel along null geodesics and are conserved: $d_L = (1+z)^2 d_A$. Thus bolometric surface brightness drops strictly as $(1+z)^{-4}$, independent of cosmological parameters $\\Omega_m, \\Omega_\\Lambda, H_0$!',
      },
    ],
    olympiadProblems: [
      {
        id: 'tolman_p1',
        difficulty: 'Warm-up',
        prompt:
          'How many magnitudes per square arcsecond dimmer is a galaxy at $z = 4$ compared to an identical galaxy at $z = 0$ due purely to Tolman surface-brightness dimming?',
        hint: 'Use $\\Delta \\mu = 2.5 \\log_{10}[(1+z)^4] = 10\\log_{10}(1+z)$.',
        solutionSteps: [
          '$\\Delta \\mu = 10 \\log_{10}(1 + 4) = 10 \\log_{10}(5) = 10 \\times 0.6990 \\approx 6.99\\,\\mathrm{mag\\,arcsec^{-2}}$.',
          'In linear brightness, the galaxy appears $5^4 = 625\\times$ fainter per unit solid angle!',
        ],
        answer: '$6.99\\,\\mathrm{mag\\,arcsec^{-2}}$ dimmer (a factor of $625\\times$).',
      },
    ],
  },

  extinction_rv_effective_wavelength: {
    physicsDerivation: [
      {
        title: 'Mie / Rayleigh grain-size scaling',
        equation: 'Q_{\\mathrm{ext}} \\propto \\begin{cases} \\lambda^{-4} & a \\ll \\lambda\\; (\\text{Rayleigh}) \\\\ \\lambda^{-1} & a \\sim \\lambda\\; (\\text{diffuse ISM}) \\\\ \\text{const} & a \\gg \\lambda\\; (\\text{gray grains}) \\end{cases}',
        explanation:
          'Diffuse interstellar dust follows roughly $A_\\lambda \\propto \\lambda^{-1}$ across the optical ($R_V \\approx 3.1$). As grains coagulate inside dense molecular clouds, $Q_{\\mathrm{ext}}$ flattens toward gray extinction ($A_B \\approx A_V$), driving $E(B-V) \\to 0$ and $R_V = A_V/E(B-V) \\to \\infty$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'ext_p1',
        difficulty: 'Standard',
        prompt:
          'A B0V star has intrinsic $(B-V)_0 = -0.30$ and $M_V = -4.0$. Observations give $m_V = 9.55$ and $m_B - m_V = +0.15$. Assuming $R_V = 3.1$, find (a) $E(B-V)$, (b) $A_V$, and (c) the true distance $d$ in parsecs.',
        hint: 'Correct the apparent magnitude via $m_{V,0} = m_V - A_V$ before using the distance modulus!',
        solutionSteps: [
          '(a) Color excess: $E(B-V) = 0.15 - (-0.30) = 0.45\\,\\mathrm{mag}$.',
          '(b) Visual extinction: $A_V = 3.1 \\times 0.45 = 1.40\\,\\mathrm{mag}$.',
          '(c) True distance modulus: $m_V - M_V - A_V = 9.55 - (-4.0) - 1.40 = 12.15$. Distance: $d = 10^{(12.15 + 5)/5} = 10^{3.43} \\approx 2{,}690\\,\\mathrm{pc}$. (Forgetting dust would give $5{,}130\\,\\mathrm{pc}$ — nearly double!)',
        ],
        answer: '$E(B-V) = 0.45$, $A_V = 1.40\\,\\mathrm{mag}$, and true distance $d \\approx 2.7\\,\\mathrm{kpc}$.',
      },
    ],
  },

  absorption_edges_screening: {
    physicsDerivation: [
      {
        title: 'Kramers photoionization cross-section cliff',
        equation: '\\sigma_{\\mathrm{bf}}(\\lambda) = \\begin{cases} \\sigma_0 \\left(\\frac{\\lambda}{\\lambda_{\\mathrm{edge}}}\\right)^3 & \\lambda \\le \\lambda_{\\mathrm{edge}} \\\\ 0 & \\lambda > \\lambda_{\\mathrm{edge}} \\end{cases}',
        explanation:
          'Photons redward of $\\lambda_{\\mathrm{edge}}$ cannot liberate the bound electron ($\\sigma = 0$). Immediately blueward, cross section jumps vertically to $\\sigma_0$ ($6.3 \\times 10^{-18}\\,\\mathrm{cm}^2$ for neutral H at $91.2\\,\\mathrm{nm}$), then falls off smoothly as $\\lambda^3$ ($\nu^{-3}$).',
      },
    ],
    olympiadProblems: [
      {
        id: 'edge_p1',
        difficulty: 'Standard',
        prompt:
          'A quasar at $z_{\\mathrm{em}} = 3.8$ exhibits a sharp flux drop at $\\lambda_{\\mathrm{obs}} = 319.2\\,\\mathrm{nm}$ where the continuum drops to $e^{-2} \\approx 13.5\\%$ of its extrapolated level. Find the absorber’s redshift $z_{\\mathrm{abs}}$ and its neutral hydrogen column density $N_{\\mathrm{H\\,I}}$ (use $\\sigma_0 = 6.3 \\times 10^{-18}\\,\\mathrm{cm}^2$).',
        hint: 'Match $91.2\\,\\mathrm{nm}(1+z_{\\mathrm{abs}}) = 319.2\\,\\mathrm{nm}$ and $\\tau = N_{\\mathrm{H\\,I}} \\sigma_0 = 2$.',
        solutionSteps: [
          'Absorber redshift: $1 + z_{\\mathrm{abs}} = \\frac{319.2}{91.2} = 3.50 \\implies z_{\\mathrm{abs}} = 2.50 < z_{\\mathrm{em}}$ (an intervening cloud!).',
          'Column density: $\\tau_{\\mathrm{edge}} = 2.0 = N_{\\mathrm{H\\,I}} \\times 6.3\\times 10^{-18} \\implies N_{\\mathrm{H\\,I}} \\approx 3.17 \\times 10^{17}\\,\\mathrm{cm}^{-2}$.',
        ],
        answer: '$z_{\\mathrm{abs}} = 2.50$ (foreground Lyman-limit system) and $N_{\\mathrm{H\\,I}} \\approx 3.2 \\times 10^{17}\\,\\mathrm{cm}^{-2}$.',
      },
    ],
  },

  // === BRIDGE CONCEPTS ===
  astro_radiative_transfer_equation: {
    physicsDerivation: [
      {
        title: 'Integrating-factor solution of the radiative transfer ODE',
        equation: '\\frac{d}{d\\tau}\\left(I_\\nu e^{\\tau}\\right) = S_\\nu e^{\\tau} \\implies I_\\nu(\\tau) = I_0 e^{-\\tau} + \\int_0^\\tau S_\\nu(\\tau\') e^{-(\\tau - \\tau\')} d\\tau\'',
        explanation:
          'Multiplying $\\frac{dI_\\nu}{d\\tau} + I_\\nu = S_\\nu$ by the integrating factor $e^\\tau$ yields the exact integral form valid for any atmosphere! For a uniform slab ($S_\\nu = \\text{const}$), the integral evaluates to $S_\\nu(1 - e^{-\\tau})$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'rt_p1',
        difficulty: 'Standard',
        prompt:
          'A uniform interstellar cloud with optical depth $\\tau = 0.70$ and source function $S_\\nu = 0.20\\,I_0$ lies in front of a bright background star of intensity $I_0$. Does the line appear in absorption or emission, and what is the emergent residual intensity $I_\\nu/I_0$?',
        hint: 'Evaluate $I_\\nu/I_0 = e^{-0.70} + 0.20(1 - e^{-0.70})$.',
        solutionSteps: [
          'Since $S_\\nu = 0.20\\,I_0 < I_0$, the cloud absorbs more background light than it emits: an **absorption line**.',
          '$e^{-0.70} \\approx 0.4966$. Thus $I_\\nu/I_0 = 0.4966 + 0.20(1 - 0.4966) = 0.4966 + 0.1007 \\approx 0.60$.',
        ],
        answer: 'Absorption line with residual intensity $I_\\nu / I_0 \\approx 0.60$.',
      },
    ],
  },

  astro_doppler_radial_velocity_and_zeeman: {
    physicsDerivation: [
      {
        title: 'Keplerian mass function derivation',
        equation: 'K_1 = \\frac{2\\pi a_1 \\sin i}{P}, \\quad a_1 = \\frac{M_2}{M_1+M_2}a, \\quad \\frac{a^3}{P^2} = \\frac{G(M_1+M_2)}{4\\pi^2} \\implies \\frac{(M_2\\sin i)^3}{(M_1+M_2)^2} = \\frac{PK_1^3}{2\\pi G}',
        explanation:
          'Combining circular orbital velocity, center-of-mass lever arm, and Kepler’s third law eliminates both $a$ and $a_1$, yielding an equation purely in observable $(P, K_1)$ and masses.',
      },
      {
        title: 'Normal Zeeman Hamiltonian energy shift',
        equation: '\\Delta E_Z = m_l \\mu_B B = m_l \\frac{e\\hbar}{2m_e}B \\implies \\Delta\\lambda_Z = \\frac{\\lambda_0^2}{c}\\frac{eB}{4\\pi m_e}',
        explanation:
          'Selection rules allow $\\Delta m_l = 0$ (unshifted $\\pi$ component) and $\\Delta m_l = \\pm 1$ (shifted $\\sigma^\\pm$ circularly polarized components), splitting a single line into a triplet.',
      },
    ],
    olympiadProblems: [
      {
        id: 'zeeman_p1',
        difficulty: 'Gold Medal',
        prompt:
          'A sunspot observes the Fe I line at $\\lambda_0 = 1565\\,\\mathrm{nm}$ (infrared, $g_L = 3.0$) split into a Zeeman triplet with component separation $\\Delta\\lambda_Z = 0.103\\,\\mathrm{nm}$ from center. Estimate the sunspot magnetic field $B$ in Gauss (use $\\Delta\\lambda_Z = 4.67 \\times 10^{-13}\\,g_L\\,\\lambda_0^2\\,B$, with $\\lambda_0$ in $\\text{\\AA}$).',
        hint: 'Convert $\\lambda_0 = 15{,}650\\,\\text{\\AA}$ and $\\Delta\\lambda_Z = 1.03\\,\\text{\\AA}$ carefully!',
        solutionSteps: [
          'Convert to Ångströms: $\\lambda_0 = 15{,}650\\,\\text{\\AA}$, $\\Delta\\lambda_Z = 1.03\\,\\text{\\AA}$.',
          '$\\lambda_0^2 = (1.565\\times 10^4)^2 = 2.449\\times 10^8\\,\\text{\\AA}^2$.',
          'Solve for $B$: $B = \\frac{1.03}{4.67\\times 10^{-13} \\times 3.0 \\times 2.449\\times 10^8} = \\frac{1.03}{3.431\\times 10^{-4}} \\approx 3{,}000\\,\\mathrm{G}$ ($0.30\\,\\mathrm{T}$).',
        ],
        answer: '$B \\approx 3{,}000\\,\\mathrm{G}$ ($0.30\\,\\mathrm{T}$) — right in the typical sunspot umbra range!',
      },
    ],
  },
};
