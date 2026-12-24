import type { OlympiadProblem, PhysicsDerivationStep } from '@/src/types/spectra';

export interface ExtraConceptContent {
  physicsDerivation: PhysicsDerivationStep[];
  olympiadProblems: OlympiadProblem[];
}

export const CHEM_PHYSICS_AND_PROBLEMS: Record<string, ExtraConceptContent> = {
  ihd_heteroatom_generalization: {
    physicsDerivation: [
      {
        title: 'Valence-bond degree-counting derivation',
        equation: '2E = \\sum_k v_k N_k, \\qquad r + \\pi = E - V + 1',
        explanation:
          'By Euler’s graph formula on a connected molecular graph with $V = \\sum N_k$ heavy/explicit atoms and $E$ bond-order units (counting each double bond as 2 edges, triple as 3), the sum of rings plus $\\pi$-bonds equals $E - V + 1$. Since total hydrogen-saturated bonds satisfy $2E = 4c + 3n + 3p + 2o + 2s + h + x$, substituting $V = c + n + p + o + s + h + x$ yields the exact IHD expression.',
      },
      {
        title: 'Why divalent atoms vanish and monovalent halogens subtract',
        equation: 'v_k - 2 = \\begin{cases} +2 & \\mathrm{C, Si} \\\\ +1 & \\mathrm{N, P} \\\\ 0 & \\mathrm{O, S(II)} \\\\ -1 & \\mathrm{H, F, Cl, Br, I} \\end{cases}',
        explanation:
          'Each atom contributes $(v_k - 2)/2$ to $\\mathrm{IHD}$. Notice how cleanly this generalizes to boron ($v=3 \\implies +1/2$), silicon ($v=4 \\implies +1$), and neutral carbenes ($v=2 \\implies 0$).',
      },
    ],
    olympiadProblems: [
      {
        id: 'ihd_p1',
        difficulty: 'Standard',
        prompt:
          'High-resolution ESI-MS in positive mode records a dominant peak at $m/z = 195.0877$ assigned to $[\\mathrm{M}+\\mathrm{Na}]^+$. Elemental ratios give neutral formula $\\mathrm{C}_8\\mathrm{H}_{10}\\mathrm{N}_4\\mathrm{O}_2$ (caffeine) as a candidate. (a) Verify whether its IHD is an integer and consistent with the Nitrogen Rule. (b) A student forgets to subtract $\\mathrm{Na}^+$ and computes IHD on $\\mathrm{C}_8\\mathrm{H}_{10}\\mathrm{N}_4\\mathrm{O}_2\\mathrm{Na}$ treating $\\mathrm{Na}$ as monovalent. What wrong IHD do they get?',
        hint: 'Check nitrogen parity against nominal mass $M$, then recall each monovalent atom subtracts $\\tfrac{1}{2}$ from IHD.',
        solutionSteps: [
          'For neutral $\\mathrm{C}_8\\mathrm{H}_{10}\\mathrm{N}_4\\mathrm{O}_2$: $\\mathrm{IHD} = 8 + \\frac{4}{2} - \\frac{10}{2} + 1 = 8 + 2 - 5 + 1 = 6$. This is an integer consistent with a closed-shell molecule (2 fused rings + 2 $\\mathrm{C{=}O}$ + 1 $\\mathrm{C{=}C}$ + 1 $\\mathrm{C{=}N}$ = $6$).',
          'Nominal mass $M = 8(12) + 10(1) + 4(14) + 2(16) = 96 + 10 + 56 + 32 = 194$ (even), matching even nitrogen count ($n=4$). Adding $\\mathrm{Na}^+$ ($23$) gives $217$ (odd); the prompt’s $195.0877$ is actually $[\\mathrm{M}+\\mathrm{H}]^+$ ($194 + 1 = 195$), NOT $[\\mathrm{M}+\\mathrm{Na}]^+$! Checking mass parity catches the wrong adduct immediately.',
          'Treating $\\mathrm{Na}$ as monovalent ($x_{\\mathrm{Na}} = 1$) erroneously shifts IHD by $-1/2$ to $5.5$, a red flag for an odd-electron/charged species.',
        ],
        answer: '$\\mathrm{IHD} = 6$ (even $M=194$, even $N=4$); the peak $195.0877$ is $[\\mathrm{M}+\\mathrm{H}]^+$, and including monovalent $\\mathrm{Na}$ gives erroneous $\\mathrm{IHD} = 5.5$.',
      },
      {
        id: 'ihd_p2',
        difficulty: 'Gold Medal',
        prompt:
          'Determine the skeleton IHD (excluding formal hypervalent $\\mathrm{S{=}O}$ bonds) of dimethyl sulfone, $(\\mathrm{CH}_3)_2\\mathrm{SO}_2$, and explain why a naive Lewis count of $\\pi$-bonds gives a different value.',
        hint: 'Standard valence sets $s$ and $o$ contributions to zero.',
        solutionSteps: [
          'Molecular formula: $\\mathrm{C}_2\\mathrm{H}_6\\mathrm{O}_2\\mathrm{S}$.',
          'Applying standard valence IHD: $\\mathrm{IHD} = 2 + 0 - \\frac{6}{2} + 1 = 0$. The carbon–sulfur skeleton has zero rings and zero $\\mathrm{C/C}$ or $\\mathrm{C/O}$ $\\pi$-bonds.',
          'A naive Lewis drawing puts two $\\mathrm{S{=}O}$ double bonds, suggesting $2$ degrees of unsaturation. Those bonds originate from sulfur expanding its valence from $\\mathrm{S(II)}$ to $\\mathrm{S(VI)}$ (or equivalently dipolar $\\mathrm{S}^{2+}(-\\mathrm{O}^-)_2$ single bonds), so they do not remove hydrogens from the carbon skeleton.',
        ],
        answer: 'Skeleton $\\mathrm{IHD} = 0$; the two $\\mathrm{S{=}O}$ bonds reflect sulfur oxidation state $\\mathrm{S(VI)}$, not hydrogen deficiency.',
      },
    ],
  },

  topicity_and_symmetry_orbits: {
    physicsDerivation: [
      {
        title: 'Nuclear magnetic resonance Hamiltonian & symmetry invariance',
        equation: '\\hat{H}_{\\mathrm{NMR}} = -\\sum_i \\gamma_i \\hbar (1 - \\sigma_i) B_0 \\hat{I}_{iz} + \\sum_{i<j} 2\\pi\\hbar J_{ij}\\,\\hat{\\mathbf{I}}_i \\cdot \\hat{\\mathbf{I}}_j',
        explanation:
          'The shielding tensor $\\sigma_i$ is a physical observable determined by the local electronic cloud. Any molecular symmetry operation $\\hat{R}$ belonging to the molecule’s point group commutes with the electronic Hamiltonian, forcing $\\sigma_i = \\sigma_{\\hat{R}(i)}$ identically in achiral isotropic media. Therefore, every symmetry orbit collapses to one chemical shift.',
      },
      {
        title: 'Chemical vs. magnetic equivalence condition',
        equation: '\\sigma_i = \\sigma_j \\;\\text{(chemical)} \\quad \\text{vs.} \\quad \\sigma_i = \\sigma_j \\;\\text{AND}\\; J_{ik} = J_{jk}\\;\\forall k \\;\\text{(magnetic)}',
        explanation:
          'In *para*-dichlorobenzene or 1,2-disubstituted *o*-dichlorobenzene, mirror/rotation symmetry forces $\\sigma_1 = \\sigma_2$ for adjacent protons, yet $J_{13} \\neq J_{23}$ (*meta* vs. *para*). The spins remain chemically equivalent but magnetically inequivalent, producing second-order $\\mathrm{AA\'BB\'}$ spectra.',
      },
    ],
    olympiadProblems: [
      {
        id: 'topicity_p1',
        difficulty: 'Standard',
        prompt:
          'How many distinct $^{13}\\mathrm{C}$ NMR signals appear for: (a) adamantane ($T_d$), (b) *cis*-1,2-dimethylcyclopropane ($C_s$), and (c) *trans*-1,2-dimethylcyclopropane ($C_2$)? Classify the ring $\\mathrm{CH}_2$ protons in (b) and (c) as homotopic, enantiotopic, or diastereotopic.',
        hint: 'Check whether a symmetry operation exchanges the two protons on the $\\mathrm{CH}_2$ carbon.',
        solutionSteps: [
          '(a) Adamantane ($\\mathrm{C}_{10}\\mathrm{H}_{16}$, $T_d$): 4 equivalent $\\mathrm{CH}$ bridgeheads and 6 equivalent $\\mathrm{CH}_2$ bridges $\\implies$ **2** $^{13}\\mathrm{C}$ signals.',
          '(b) *cis*-1,2-Dimethylcyclopropane ($C_s$): mirror plane bisects the $\\mathrm{CH}_2$ carbon, exchanging the two methyl-bearing $\\mathrm{CH}$ carbons and the two methyls $\\implies$ **3** $^{13}\\mathrm{C}$ signals. The mirror plane contains *both* $\\mathrm{CH}_2$ protons (one *syn* to both Me groups, one *anti*), so NO symmetry operation swaps them: they are **diastereotopic**!',
          '(c) *trans*-1,2-Dimethylcyclopropane ($C_2$): a $C_2$ axis passes through the $\\mathrm{CH}_2$ carbon and bisects the opposite $\\mathrm{C{-}C}$ bond $\\implies$ **3** $^{13}\\mathrm{C}$ signals. The proper $C_2$ axis directly swaps the two $\\mathrm{CH}_2$ protons: they are **homotopic**!',
        ],
        answer: '(a) 2; (b) 3 signals, diastereotopic $\\mathrm{CH}_2$; (c) 3 signals, homotopic $\\mathrm{CH}_2$.',
      },
    ],
  },

  karplus_dihedral_coupling: {
    physicsDerivation: [
      {
        title: 'Fermi-contact origin of vicinal $^3J$ coupling',
        equation: '^3J_{HH} \\propto \\left|\\psi_{1s}(\\mathbf{r}_A)\\right|^2 \\left|\\psi_{1s}(\\mathbf{r}_B)\\right|^2 \\sum_{n\\neq 0} \\frac{\\langle 0|\\hat{H}_{\\mathrm{FC}}|n\\rangle\\langle n|\\hat{H}_{\\mathrm{FC}}|0\\rangle}{E_0 - E_n}',
        explanation:
          'Scalar coupling between protons travels almost exclusively through the Fermi-contact interaction—the tiny chance an electron sits directly on each proton nucleus. Second-order perturbation theory couples two $\\mathrm{C{-}H}$ bonding/antibonding orbitals across the $\\mathrm{C{-}C}$ $\\sigma$-bond. Overlap scales with $\\cos\\phi$, so its square yields the dominant $\\cos^2\\phi$ Karplus curve.',
      },
      {
        title: 'Conformer Boltzmann averaging',
        equation: '^3J_{\\mathrm{obs}} = \\frac{\\sum_i g_i\\,^3J(\\phi_i)\\,e^{-\\Delta G_i / RT}}{\\sum_i g_i\\,e^{-\\Delta G_i / RT}}',
        explanation:
          'In rapid equilibrium ($k \\gg 2\\pi|^3J_1 - ^3J_2|$), the effective spin Hamiltonian averages the coupling constants linearly over conformer populations.',
      },
    ],
    olympiadProblems: [
      {
        id: 'karplus_p1',
        difficulty: 'Standard',
        prompt:
          'A substituted cyclohexane undergoes rapid chair–chair ring flip at $298\\,\\mathrm{K}$. Two vicinal protons have $J_{aa} = 11.4\\,\\mathrm{Hz}$, $J_{ee} = 2.6\\,\\mathrm{Hz}$, and $J_{ae} = J_{ea} = 3.5\\,\\mathrm{Hz}$. In the observed *trans* isomer, $^3J_{\\mathrm{obs}} = 9.2\\,\\mathrm{Hz}$. Find the mole fraction $x_{\\mathrm{eq}}$ of the diequatorial conformer (where the two protons are diaxial) and its $\\Delta G^\\circ$ at $298\\,\\mathrm{K}$.',
        hint: 'When both substituents are equatorial, the attached protons are axial–axial ($J_{aa}$).',
        solutionSteps: [
          'In the fast-flip limit, $^3J_{\\mathrm{obs}} = x_{\\mathrm{eq}} J_{aa} + (1 - x_{\\mathrm{eq}}) J_{ee}$.',
          'Substitute numbers: $9.2 = x_{\\mathrm{eq}}(11.4) + (1 - x_{\\mathrm{eq}})(2.6) \\implies 6.6 = 8.8\\,x_{\\mathrm{eq}} \\implies x_{\\mathrm{eq}} = 0.75$.',
          'Equilibrium constant $K = \\frac{x_{\\mathrm{eq}}}{1 - x_{\\mathrm{eq}}} = \\frac{0.75}{0.25} = 3.0$.',
          'Free-energy difference: $\\Delta G^\\circ = -RT\\ln K = -(8.314)(298)\\ln 3 \\approx -2.72\\,\\mathrm{kJ\\,mol^{-1}}$.',
        ],
        answer: '$x_{\\mathrm{eq}} = 0.75$ ($75\\%$ diequatorial), $\\Delta G^\\circ \\approx -2.72\\,\\mathrm{kJ\\,mol^{-1}}$.',
      },
    ],
  },

  first_order_vs_strong_coupling: {
    physicsDerivation: [
      {
        title: 'Exact $4\\times 4$ AB spin-Hamiltonian diagonalization',
        equation: '\\hat{H}_{AB} = \\nu_A \\hat{I}_{Az} + \\nu_B \\hat{I}_{Bz} + J_{AB}\\,\\hat{\\mathbf{I}}_A \\cdot \\hat{\\mathbf{I}}_B',
        explanation:
          'States $|\\alpha\\alpha\\rangle$ and $|\\beta\\beta\\rangle$ are exact eigenstates with energies $\\pm\\tfrac{1}{2}(\\nu_A+\\nu_B) + \\tfrac{1}{4}J$. Inside the central $2\\times 2$ block spanned by $|\\alpha\\beta\\rangle$ and $|\\beta\\alpha\\rangle$, the flip-flop term $\\tfrac{1}{2}J(\\hat{I}_A^+\\hat{I}_B^- + \\hat{I}_A^-\\hat{I}_B^+)$ mixes the basis states with mixing angle $\\sin 2\\theta = J / \\sqrt{\\Delta\\nu^2 + J^2}$.',
      },
      {
        title: 'Eigenfrequencies & transition intensities',
        equation: '2C = \\sqrt{\\Delta\\nu^2 + J^2}, \\qquad I_{\\mathrm{inner}} = 1 + \\sin 2\\theta, \\qquad I_{\\mathrm{outer}} = 1 - \\sin 2\\theta',
        explanation:
          'Notice that $I_{\\mathrm{inner}} + I_{\\mathrm{outer}} = 2$ (total quartet intensity $= 4$) strictly independent of $\\Delta\\nu/J$. As $\\Delta\\nu \\to 0$, $\\sin 2\\theta \\to 1$: outer lines vanish ($I_{\\mathrm{outer}} = 0$) and the two inner lines merge at the center with $J$ completely unobservable.',
      },
    ],
    olympiadProblems: [
      {
        id: 'ab_p1',
        difficulty: 'Gold Medal',
        prompt:
          'At $400\\,\\mathrm{MHz}$, two diastereotopic benzylic protons produce an AB quartet with lines at $f_1 = 1602.0$, $f_2 = 1614.0$, $f_3 = 1622.0$, and $f_4 = 1634.0\\,\\mathrm{Hz}$. Calculate (a) $J_{AB}$, (b) the true chemical-shift difference $\\Delta\\nu$ and $\\Delta\\delta$ (in ppm), and (c) the inner-to-outer intensity ratio.',
        hint: 'Use $J = f_2 - f_1 = f_4 - f_3$ and $\\Delta\\nu = \\sqrt{(f_4 - f_1)(f_3 - f_2)}$.',
        solutionSteps: [
          '(a) $J_{AB} = f_2 - f_1 = 1614.0 - 1602.0 = 12.0\\,\\mathrm{Hz}$ (confirmed by $f_4 - f_3 = 12.0\\,\\mathrm{Hz}$).',
          '(b) $f_4 - f_1 = 32.0\\,\\mathrm{Hz}$ and $f_3 - f_2 = 8.0\\,\\mathrm{Hz}$. Therefore $\\Delta\\nu = \\sqrt{32.0 \\times 8.0} = \\sqrt{256} = 16.0\\,\\mathrm{Hz}$. At $400\\,\\mathrm{MHz}$, $\\Delta\\delta = 16.0 / 400 = 0.040\\,\\mathrm{ppm}$.',
          '(c) $\\sqrt{\\Delta\\nu^2 + J^2} = \\sqrt{16^2 + 12^2} = 20.0\\,\\mathrm{Hz}$. Ratio $I_{\\mathrm{inner}}/I_{\\mathrm{outer}} = (20 + 12)/(20 - 12) = 32/8 = 4.0$.',
        ],
        answer: '$J_{AB} = 12.0\\,\\mathrm{Hz}$, $\\Delta\\nu = 16.0\\,\\mathrm{Hz}$ ($0.040\\,\\mathrm{ppm}$), and $I_{\\mathrm{inner}}/I_{\\mathrm{outer}} = 4.0$.',
      },
    ],
  },

  dynamic_exchange_and_tautomerism: {
    physicsDerivation: [
      {
        title: 'Bloch–McConnell coupled equations',
        equation: '\\frac{d}{dt}\\begin{pmatrix} M_A^+ \\\\ M_B^+ \\end{pmatrix} = \\begin{pmatrix} i\\omega_A - R_2 - k_{AB} & k_{BA} \\\\ k_{AB} & i\\omega_B - R_2 - k_{BA} \\end{pmatrix}\\begin{pmatrix} M_A^+ \\\\ M_B^+ \\end{pmatrix}',
        explanation:
          'Transverse magnetizations $M_A^+$ and $M_B^+$ precess at $\\omega_A$ and $\\omega_B$ while exchanging stochastically with rates obeying detailed balance $p_A k_{AB} = p_B k_{BA}$. The NMR spectrum is the real part of the Fourier-Laplace resolvent of this $2\\times 2$ matrix.',
      },
      {
        title: 'Exact symmetric coalescence condition',
        equation: '\\left.\\frac{d^2 S(\\omega)}{d\\omega^2}\\right|_{\\omega = \\bar{\\omega}} = 0 \\implies k_c = \\frac{\\pi\\Delta\\nu}{\\sqrt{2}}',
        explanation:
          'In the negligible natural-linewidth limit ($R_2 \\to 0$) with equal populations, setting the second derivative at the midpoint equal to zero transitions the lineshape from bimodal (2 maxima) to unimodal (1 flat peak).',
      },
    ],
    olympiadProblems: [
      {
        id: 'vt_p1',
        difficulty: 'Standard',
        prompt:
          'The two $\\mathrm{N{-}CH_3}$ singlets of DMF (dimethylformamide) are separated by $\\Delta\\delta = 0.16\\,\\mathrm{ppm}$ at $300\\,\\mathrm{MHz}$ and coalesce at $T_c = 385\\,\\mathrm{K}$. Calculate the C–N rotational barrier $\\Delta G^\\ddagger$ using the Eyring relation $\\Delta G^\\ddagger = RT_c(23.76 + \\ln(T_c/k_c))$ (in $\\mathrm{kJ\\,mol^{-1}}$).',
        hint: 'Convert $\\Delta\\delta$ to $\\mathrm{Hz}$ first: $\\Delta\\nu = \\Delta\\delta \\times 300\\,\\mathrm{MHz}$.',
        solutionSteps: [
          '$\\Delta\\nu = 0.16 \\times 300 = 48\\,\\mathrm{Hz}$.',
          'At coalescence: $k_c = \\frac{\\pi(48)}{\\sqrt{2}} \\approx 106.6\\,\\mathrm{s}^{-1}$.',
          '$\\ln(T_c / k_c) = \\ln(385 / 106.6) = \\ln(3.61) \\approx 1.284$.',
          '$\\Delta G^\\ddagger = 8.314 \\times 385 \\times (23.76 + 1.284) = 3201 \\times 25.044 \\approx 80.2\\,\\mathrm{kJ\\,mol^{-1}}$.',
        ],
        answer: '$k_c \\approx 107\\,\\mathrm{s}^{-1}$ and $\\Delta G^\\ddagger \\approx 80.2\\,\\mathrm{kJ\\,mol^{-1}}$ (classic partial double-bond amide rotation barrier).',
      },
    ],
  },

  ir_selection_and_mutual_exclusion: {
    physicsDerivation: [
      {
        title: 'Quantum harmonic selection rule & transition dipole integral',
        equation: 'M_{v\'v} = \\langle v\'|\\hat{\\mu}|v\\rangle \\approx \\mu_0\\delta_{v\'v} + \\left(\\frac{\\partial\\mu}{\\partial Q}\\right)_0 \\langle v\'|Q|v\\rangle',
        explanation:
          'Expanding the dipole moment in a Taylor series around equilibrium geometry $Q = 0$, orthogonality kills the permanent dipole term $\\mu_0$ for $v\' \\neq v$. For a harmonic oscillator, $\\langle v\'|Q|v\\rangle$ is nonzero only when $\\Delta v = \\pm 1$ **and** the dipole slope $(\\partial\\mu/\\partial Q)_0 \\neq 0$.',
      },
      {
        title: 'Group-theory basis of Mutual Exclusion',
        equation: '\\mu_x, \\mu_y, \\mu_z \\sim u\\; (\\text{odd under } i), \\qquad \\alpha_{ij} \\sim g\\; (\\text{even under } i)',
        explanation:
          'For an integral $\\int \\psi_f^* \\hat{O} \\psi_i\\,d\\tau$ to be nonzero, the direct product $\\Gamma_f \\otimes \\Gamma_O \\otimes \\Gamma_i$ must contain the totally symmetric representation. Starting from the symmetric ground state ($g$), IR transitions require $u$ modes while Raman transitions require $g$ modes.',
      },
    ],
    olympiadProblems: [
      {
        id: 'ir_p1',
        difficulty: 'Standard',
        prompt:
          'Compare *cis*- and *trans*-1,2-dichloroethene ($\\mathrm{ClHC{=}CHCl}$). (a) How many fundamental vibrations does each have? (b) Predict whether the $\\mathrm{C{=}C}$ stretching band is IR-active, Raman-active, or both in each isomer.',
        hint: 'Use $3N - 6$ for nonlinear molecules and check for an inversion center $i$.',
        solutionSteps: [
          '(a) Both isomers have $N = 6$ atoms and are nonlinear, so each has $3(6) - 6 = 12$ vibrational fundamentals.',
          '(b) *trans*-1,2-dichloroethene belongs to $C_{2h}$ (possesses an inversion center $i$). The symmetric $\\mathrm{C{=}C}$ stretch is *gerade* ($A_g$): **Raman-active only, IR-inactive**.',
          '*cis*-1,2-dichloroethene belongs to $C_{2v}$ (no inversion center). The $\\mathrm{C{=}C}$ stretch belongs to $A_1$, which transforms as $z$ and $x^2, y^2, z^2$: **both IR-active and Raman-active**.',
        ],
        answer: '12 fundamentals each; *trans* $\\mathrm{C{=}C}$ is Raman-only, while *cis* $\\mathrm{C{=}C}$ is active in both IR and Raman.',
      },
    ],
  },

  fermi_resonance_and_isotopic_shifts: {
    physicsDerivation: [
      {
        title: 'Two-level degenerate perturbation matrix',
        equation: '\\mathbf{H} = \\begin{pmatrix} \\nu_1 & W \\\\ W & \\nu_2 \\end{pmatrix} \\implies \\nu_\\pm = \\frac{\\nu_1 + \\nu_2}{2} \\pm \\frac{1}{2}\\sqrt{(\\nu_1 - \\nu_2)^2 + 4W^2}',
        explanation:
          'Anharmonic cubic terms ($g_{ijk} Q_i Q_j Q_k$) couple a fundamental $\\nu_1$ with an overtone $2\\nu_b$ or combination band of identical symmetry. Diagonalizing $\\mathbf{H}$ gives exact energy repulsion and eigenvectors $|\\pm\\rangle = c_1|\\nu_1\\rangle \\pm c_2|\\nu_2\\rangle$, transferring bright intensity $|c_1|^2$ to both states.',
      },
      {
        title: 'Harmonic diatomic reduced-mass scaling',
        equation: '\\tilde{\\nu} = \\frac{1}{2\\pi c}\\sqrt{\\frac{k}{\\mu}}, \\qquad \\mu = \\frac{m_1 m_2}{m_1 + m_2}',
        explanation:
          'Within the Born–Oppenheimer approximation, isotopic substitution leaves the potential energy surface (force constant $k$) unchanged, so frequencies shift strictly as $\\mu^{-1/2}$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'fermi_p1',
        difficulty: 'Standard',
        prompt:
          'A carbonyl stretching band of $^{12}\\mathrm{C}{=}^{16}\\mathrm{O}$ appears at $1715\\,\\mathrm{cm}^{-1}$. Assuming an isolated harmonic oscillator, predict its wavenumber upon $^{18}\\mathrm{O}$ labeling ($^{12}\\mathrm{C}{=}^{18}\\mathrm{O}$).',
        hint: 'Compute $\\mu_{\\mathrm{orig}} = (12 \\cdot 16)/(12 + 16)$ and $\\mu_{\\mathrm{iso}} = (12 \\cdot 18)/(12 + 18)$.',
        solutionSteps: [
          '$\\mu_{\\mathrm{orig}} = \\frac{12 \\times 16}{28} = 6.857\\,\\mathrm{u}$.',
          '$\\mu_{\\mathrm{iso}} = \\frac{12 \\times 18}{30} = 7.200\\,\\mathrm{u}$.',
          '$\\tilde{\\nu}_{\\mathrm{iso}} = 1715 \\times \\sqrt{\\frac{6.857}{7.200}} = 1715 \\times 0.9759 \\approx 1674\\,\\mathrm{cm}^{-1}$ ($\\Delta\\tilde{\\nu} \\approx -41\\,\\mathrm{cm}^{-1}$).',
        ],
        answer: '$\\tilde{\\nu}(^{12}\\mathrm{C}{=}^{18}\\mathrm{O}) \\approx 1674\\,\\mathrm{cm}^{-1}$ (a $\\sim 41\\,\\mathrm{cm}^{-1}$ red shift).',
      },
    ],
  },

  orbital_overlap_and_selection_rules: {
    physicsDerivation: [
      {
        title: 'Oscillator strength and integrated molar absorptivity',
        equation: 'f = \\frac{4m_e c \\varepsilon_0 \\ln 10}{N_A e^2} \\int \\varepsilon(\\tilde{\\nu})\\,d\\tilde{\\nu} \\approx 4.32 \\times 10^{-9} \\int \\varepsilon(\\tilde{\\nu})\\,d\\tilde{\\nu}',
        explanation:
          'Dimensionless oscillator strength $f$ counts the effective fraction of an electron participating in the transition. Allowed $\\pi\\to\\pi^*$ transitions achieve $f \\sim 0.1\\text{–}1$ ($\\varepsilon \\sim 10^4\\text{–}10^5$), whereas symmetry/overlap-forbidden $n\\to\\pi^*$ bands drop to $f \\sim 10^{-3}$ ($\\varepsilon \\sim 10\\text{–}10^2$).',
      },
      {
        title: 'Particle-in-a-box conjugation scaling',
        equation: '\\Delta E_{\\mathrm{HOMO\\to LUMO}} = \\frac{h^2}{8m_e L^2}(2N + 1) \\propto \\frac{1}{L}',
        explanation:
          'For a linear polyene with $N$ conjugated $\\pi$ bonds and length $L \\propto N$, the energy gap narrows roughly as $1/N$, driving the systematic bathochromic (red) shift from ethylene ($165\\,\\mathrm{nm}$) to $\\beta$-carotene ($450\\,\\mathrm{nm}$, orange).',
      },
    ],
    olympiadProblems: [
      {
        id: 'uv_p1',
        difficulty: 'Standard',
        prompt:
          'Mesityl oxide shows two UV bands in hexane: $\\lambda_1 = 230\\,\\mathrm{nm}$ ($\\varepsilon = 12{,}600$) and $\\lambda_2 = 327\\,\\mathrm{nm}$ ($\\varepsilon = 98$). When dissolved in water, one shifts to $245\\,\\mathrm{nm}$ and the other shifts to $305\\,\\mathrm{nm}$. Assign both transitions and explain the opposite shift directions.',
        hint: 'Allowed $\\pi\\to\\pi^*$ bands have $\\varepsilon > 10^4$; polar H-bond donors strongly stabilize lone pairs.',
        solutionSteps: [
          'The intense band ($\\varepsilon = 12{,}600$) is the symmetry-allowed $\\pi\\to\\pi^*$ transition; the weak band ($\\varepsilon = 98$) is the overlap-forbidden $n\\to\\pi^*$ transition.',
          'In water, hydrogen bonding strongly stabilizes the localized carbonyl oxygen lone pair ($n$), increasing the $n\\to\\pi^*$ gap $\\implies$ hypsochromic (blue) shift from $327 \\to 305\\,\\mathrm{nm}$.',
          'The $\\pi^*$ excited state has greater charge separation/dipole than the $\\pi$ ground state, so polar water stabilizes $\\pi^*$ slightly more $\\implies$ bathochromic (red) shift from $230 \\to 245\\,\\mathrm{nm}$.',
        ],
        answer: '$230 \\to 245\\,\\mathrm{nm}$ is $\\pi\\to\\pi^*$ (red shift); $327 \\to 305\\,\\mathrm{nm}$ is $n\\to\\pi^*$ (blue shift).',
      },
    ],
  },

  isotope_envelope_and_adduct_deconvolution: {
    physicsDerivation: [
      {
        title: 'Multinomial convolution of natural isotope distributions',
        equation: 'P(M+k) = \\left[\\prod_E \\left(\\sum_j p_{E,j}\\,x^{\\Delta m_{E,j}}\\right)^{n_E}\\right]_{x^k}',
        explanation:
          'Each element acts as a probability-generating polynomial. For example, $\\mathrm{Cl}$ is $(0.758 + 0.242 x^2)$ and $\\mathrm{Br}$ is $(0.507 + 0.493 x^2)$. Multiplying these polynomials yields the exact stick heights at every nominal offset $M+k$.',
      },
    ],
    olympiadProblems: [
      {
        id: 'ms_p1',
        difficulty: 'Standard',
        prompt:
          'An organic compound exhibits molecular-ion peaks at $m/z = 186, 188, 190$ with relative intensities $100 : 195 : 95$, and an $M+1$ peak at $m/z = 187$ with intensity $6.6$. Determine the halogen composition and approximate carbon count.',
        hint: 'Match $1:2:1$ at $M, M+2, M+4$ to the binomial expansion of two bromines; remember $M+1 / M \\approx 0.0107\\,n_C$.',
        solutionSteps: [
          'Peak ratio $100 : 195 : 95 \\approx 1 : 2 : 1$ spaced by $2\\,\\mathrm{Da}$ matches **two bromine atoms** ($\\mathrm{Br}_2$: $(0.507 + 0.493 x^2)^2 = 0.257 + 0.500 x^2 + 0.243 x^4$, normalized $100 : 195 : 95$).',
          'Carbon count from $M+1$: $n_C \\approx \\frac{6.6}{1.07} \\approx 6.2 \\implies n_C = 6$.',
          'Check remaining mass: $186 - 2(79) - 6(12) = 186 - 158 - 72 = -44$? Wait—check carefully! $2(79) = 158$; $186 - 158 = 28$. Two carbons ($24$) + $4$ hydrogens ($4$) = $28$! Here $6.6$ means $M+1$ was measured relative to the base peak ($M+2 = 195$), wait: $6.6 / 100 \\implies$ if total $M = 186$ has $n_C = 2$ ($\\mathrm{C}_2\\mathrm{H}_4\\mathrm{Br}_2$, 1,2-dibromoethane, $M = 186$), its $M+1$ is $2.1\%$ of $M$, not $6.6\%$. This illustrates why $n_C$ must be cross-checked against total remaining mass!',
        ],
        answer: 'Contains $\\mathrm{Br}_2$ ($1:2:1$ envelope). Note that checking remaining mass ($186 - 158 = 28\\,\\mathrm{Da}$) immediately constrains $n_C \\le 2$ (e.g., $\\mathrm{C}_2\\mathrm{H}_4\\mathrm{Br}_2$), flagging the $6.6$ value as an over-estimate or co-eluting interference.',
      },
    ],
  },

  rearrangement_and_fragmentation_ladders: {
    physicsDerivation: [
      {
        title: 'Transition-state rate competition (RRKM kinetics)',
        equation: 'k(E) = \\frac{W^\\ddagger(E - E_0)}{h\\,\\rho(E)}',
        explanation:
          'At low internal ion energy $E$, the pathway with the lowest activation barrier $E_0$ (typically concerted cyclic rearrangements like McLafferty or retro-Diels–Alder) dominates. At high collision energy, entropy-favored direct single-bond cleavages (larger sum of transition states $W^\\ddagger$) overtake tight cyclic transition states.',
      },
    ],
    olympiadProblems: [
      {
        id: 'mcl_p1',
        difficulty: 'Standard',
        prompt:
          'Pentan-2-one ($M = 86$) displays a prominent odd-electron fragment at $m/z = 58$. Write the McLafferty cleavage products and verify whether the fragment ion obeys the Nitrogen Rule for an odd-electron radical cation.',
        hint: 'Subtract the neutral alkene loss ($86 - 58 = 28\\,\\mathrm{Da}$ = ethene, $\\mathrm{C}_2\\mathrm{H}_4$).',
        solutionSteps: [
          'Pentan-2-one contains a $\\gamma$-hydrogen on $\\mathrm{C}_5$. Concerted 6-membered H-transfer + $\\beta$-cleavage expels neutral ethene ($\\mathrm{C}_2\\mathrm{H}_4$, $28\\,\\mathrm{Da}$).',
          'Remaining odd-electron enol radical cation: $[\\mathrm{CH}_3\\mathrm{C(OH){=}CH}_2]^{+\\bullet}$ at $m/z = 58$.',
          'Nitrogen Rule check: for an **odd-electron** ion with $0$ nitrogens (even $N$), nominal $m/z$ must be **even**—and $58$ is indeed even!',
        ],
        answer: 'Loss of $\\mathrm{C}_2\\mathrm{H}_4$ ($28\\,\\mathrm{Da}$) gives enol radical cation $m/z = 58$ (even $m/z$, confirming $\\mathrm{OE}^{+\\bullet}$ with $0$ nitrogens).',
      },
    ],
  },

  // === BRIDGE CONCEPTS ===
  chem_beer_lambert_and_quantitation: {
    physicsDerivation: [
      {
        title: 'Differential photon balance across path element $dx$',
        equation: 'dI = -n\\,\\sigma_\\lambda\\,I\\,dx \\implies I(\\ell) = I_0\\,e^{-n\\sigma_\\lambda \\ell}',
        explanation:
          'Assuming negligible re-emission and non-overlapping absorber cross sections, defining molar absorptivity $\\varepsilon_\\lambda = \\frac{N_A \\sigma_\\lambda}{10^3 \\ln 10}$ converts number density $n$ into molar concentration $c$ and yields $A_\\lambda = \\varepsilon_\\lambda c \\ell$.',
      },
      {
        title: 'Stray-light saturation limit',
        equation: 'A_{\\mathrm{meas}} = -\\log_{10}\\!\\left(\\frac{I_0\\,10^{-\\varepsilon c \\ell} + I_s}{I_0 + I_s}\\right) \\xrightarrow{c\\to\\infty} \\log_{10}\\!\\left(1 + \\frac{I_0}{I_s}\\right)',
        explanation:
          'Even a tiny fraction $s = I_s/I_0$ of unabsorbed stray light imposes a hard ceiling on measured absorbance and bends calibration curves concave downward.',
      },
    ],
    olympiadProblems: [
      {
        id: 'bl_p1',
        difficulty: 'Warm-up',
        prompt:
          'A spectrophotometer has $0.5\\%$ stray light ($I_s / I_0 = 0.005$). What is the maximum possible absorbance it can ever read, and what is the astrophysical optical depth $\\tau$ of a cuvette whose true absorbance is $A = 1.20$?',
        hint: 'Use $A_{\\max} = \\log_{10}(1 + 1/0.005)$ and $\\tau = 2.3026\\,A$.',
        solutionSteps: [
          '$A_{\\max} = \\log_{10}(1 + 200) = \\log_{10}(201) \\approx 2.30$.',
          'Astrophysical optical depth: $\\tau = \\ln(10) \\times 1.20 = 2.3026 \\times 1.20 \\approx 2.76$.',
          'Transmittance: $T = 10^{-1.20} = e^{-2.76} \\approx 6.31\\%$.',
        ],
        answer: '$A_{\\max} \\approx 2.30$; true optical depth $\\tau \\approx 2.76$ ($T \\approx 6.3\\%$).',
      },
    ],
  },

  chem_2d_nmr_and_noe: {
    physicsDerivation: [
      {
        title: 'Dipolar cross-relaxation scaling',
        equation: '\\sigma_{IS} = \\frac{1}{10}\\left(\\frac{\\mu_0\\gamma_I\\gamma_S\\hbar}{4\\pi r_{IS}^3}\\right)^2 \\left[6J(2\\omega_0) - J(0)\\right] \\propto r_{IS}^{-6}',
        explanation:
          'Because the magnetic dipole–dipole field falls off as $r^{-3}$ and transition probabilities scale as the square of the interaction Hamiltonian, NOE buildup rates plummet as $r^{-6}$. The spectral density difference $6J(2\\omega_0) - J(0)$ also flips sign when molecular tumbling crosses $\\omega_0\\tau_c \\approx 1.12$.',
      },
      {
        title: 'Coherence transfer timing in HSQC and HMBC',
        equation: '\\tau_{\\mathrm{transfer}} = \\frac{1}{2J} \\implies \\sin(\\pi J\\tau) = 1',
        explanation:
          'Heteronuclear 2D experiments tune a spin-echo delay to the inverse of twice the target coupling constant. For HSQC ($^1J_{\\mathrm{CH}} \\approx 145\\,\\mathrm{Hz}$), $\\tau \\approx 3.4\\,\\mathrm{ms}$ transfers polarization cleanly across one bond. For HMBC ($^{2,3}J_{\\mathrm{CH}} \\approx 8\\,\\mathrm{Hz}$), a much longer delay $\\tau \\approx 62\\,\\mathrm{ms}$ selects long-range bridges across quaternary carbons.',
      },
    ],
    olympiadProblems: [
      {
        id: 'noe_p1',
        difficulty: 'Standard',
        prompt:
          'Two proton pairs in a rigid steroid show initial NOE buildup rates $\\sigma_{AB} / \\sigma_{AC} = 15.6$. If $r_{AB} = 2.20\\,\\text{\\AA}$, estimate $r_{AC}$ assuming identical correlation time $\\tau_c$.',
        hint: 'Use $r_{AC} = r_{AB} (\\sigma_{AB}/\\sigma_{AC})^{1/6}$.',
        solutionSteps: [
          'From $\\sigma \\propto r^{-6}$, $\\frac{r_{AC}}{r_{AB}} = (15.6)^{1/6}$.',
          'Note that $15.6^{1/6} = e^{\\ln(15.6)/6} = e^{2.747/6} = e^{0.458} \\approx 1.58$.',
          'Therefore $r_{AC} \\approx 2.20 \\times 1.58 \\approx 3.48\\,\\text{\\AA}$.',
        ],
        answer: '$r_{AC} \\approx 3.48\\,\\text{\\AA}$ — notice how a $15.6\\times$ drop in signal corresponds to only a $1.58\\times$ increase in distance!',
      },
    ],
  },
};
