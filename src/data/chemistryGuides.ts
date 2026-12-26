import type { ConceptGuide } from '@/src/types/spectra';

export const CHEMISTRY_GUIDES: Record<string, ConceptGuide> = {
  ihd_heteroatom_generalization: {
    displayEquation:
      '\\mathrm{IHD} = c + \\frac{n + p}{2} - \\frac{h + x}{2} + 1',
    equationCaption: 'Generalized Index of Hydrogen Deficiency for neutral formulas $\\mathrm{C}_c\\mathrm{H}_h\\mathrm{N}_n\\mathrm{O}_o\\mathrm{X}_x\\mathrm{P}_p\\mathrm{S}_s$',
    variables: [
      { symbol: 'c', meaning: 'Number of tetravalent carbon atoms (each bonds to 4 partners).' },
      { symbol: 'h, x', meaning: 'Monovalent hydrogen ($h$) and halogen ($x$: F, Cl, Br, I) atoms.' },
      { symbol: 'n, p', meaning: 'Trivalent nitrogen ($n$) and phosphorus ($p$) atoms.' },
      { symbol: 'o, s', meaning: 'Divalent oxygen and sulfur; they add zero net shift under standard valence.' },
    ],
    plainSummary:
      'Think of IHD as a strict bookkeeping tool before you even look at a spectrum peak. Every saturated acyclic molecule with $c$ carbons holds the maximum possible number of monovalent bonds ($2c + 2$). Each missing pair of hydrogens means electrons were used to close a ring or form a $\\pi$-bond.',
    deepWalkthrough: [
      {
        heading: 'Why each element shifts the formula the way it does',
        body: 'Replacing a $-\\mathrm{H}$ with a halogen ($-\\mathrm{X}$) keeps total valence identical, so $x$ adds directly to $h$. Replacing a $\\mathrm{CH}_2$ unit with $-\\mathrm{O}-$ or $-\\mathrm{S}-$ drops one carbon and two hydrogens together, leaving the missing-H count unchanged. Replacing $\\mathrm{CH}_2$ with $-\\mathrm{NH}-$ drops one carbon and only one hydrogen, so each nitrogen requires $+\\tfrac{1}{2}$ in the formula.',
      },
      {
        heading: 'Reading half-integer values and adducts',
        body: 'A closed-shell neutral molecule always yields an integer $\\mathrm{IHD} \\ge 0$. Note that a radical cation $\\mathrm{M}^{+\\bullet}$ has the *same* formula as $\\mathrm{M}$ and does **not** give a half-integer value. Half-integer values appear for neutral radicals, or when the formula is applied directly to protonated/adduct ions such as $[\\mathrm{M}+\\mathrm{H}]^+$ (which shifts $h$ by $1$ and changes $\\mathrm{IHD}$ by $\\tfrac{1}{2}$).',
      },
      {
        heading: 'Handling hypervalent sulfur and phosphorus',
        body: 'In a sulfone ($-\\mathrm{SO}_2-$) or phosphate ($-\\mathrm{PO}_4$), the extra $\\mathrm{S{=}O}$ or $\\mathrm{P{=}O}$ double bonds are written as formal double bonds even though they are largely polarized single bonds. Standard IHD counts them as zero unsaturation, so always separate your carbon-skeleton rings/$\\pi$-bonds from heteroatom-oxide bonds.',
      },
    ],
    takeaway: 'Compute IHD first, confirm integer vs. adduct parity from MS, and never confuse a hypervalent oxide with a hidden double bond.',
  },

  topicity_and_symmetry_orbits: {
    displayEquation:
      '\\hat{R}\\,\\mathbf{r}_i = \\mathbf{r}_j \\implies \\text{same orbit } (\\delta_i = \\delta_j)',
    equationCaption: 'Point-group symmetry maps equivalent nuclei onto a single chemical-shift orbit',
    variables: [
      { symbol: '\\hat{R}', meaning: 'A symmetry operation of the molecule ($C_n$ rotation, $\\sigma$ reflection, or $S_n$ improper rotation).' },
      { symbol: '\\mathbf{r}_i, \\mathbf{r}_j', meaning: '3D positions of two candidate nuclei (e.g., two protons on a $\\mathrm{CH}_2$ group).' },
      { symbol: '\\delta_i = \\delta_j', meaning: 'Identical chemical shift in achiral media on the NMR timescale.' },
    ],
    plainSummary:
      'A symmetry orbit is simply the family of atoms that swap places whenever you apply a symmetry operation that leaves the molecule indistinguishable. Fewer orbits mean fewer unique signals in $^{13}\\mathrm{C}$ and $^1\\mathrm{H}$ NMR—even if the molecule contains many atoms.',
    deepWalkthrough: [
      {
        heading: 'How to distinguish homotopic, enantiotopic, and diastereotopic pairs',
        body: 'Use the substitution test mentally: replace one proton with a dummy label $\\mathrm{D}$, then repeat for its partner. If the two labeled molecules are identical (connected by a proper $C_n$ axis, $n \\ge 2$), the pair is homotopic. If they are non-superimposable mirror images (connected by $\\sigma$, $i$, or $S_n$, with **no** proper $C_n$ axis swapping them), they are enantiotopic. If they are diastereomers (no symmetry operation swaps them), they are diastereotopic (though their peaks can still accidentally overlap).',
      },
      {
        heading: 'Why chiral media split only enantiotopic protons',
        body: 'In an ordinary achiral solvent, enantiotopic protons experience mirror-image environments with identical energy, so their $\\delta$ values match exactly. Adding a chiral solvating agent breaks mirror symmetry and turns those mirror-image interactions into diastereomeric ones, revealing two distinct peaks.',
      },
      {
        heading: 'Chemical equivalence is not magnetic equivalence',
        body: 'Two nuclei can share the exact same chemical shift ($\\delta_A = \\delta_{A\'}$) yet couple with different $J$ values to a third spin $B$ (for instance, *ortho* vs. *para* distances across a ring). Such $\\mathrm{AA\'BB\'}$ systems yield complex symmetric multiplets rather than simple doublets.',
      },
    ],
    takeaway: 'Count symmetry orbits using the molecule’s real 3D point group—not its flat 2D drawing—to predict the true number of NMR lines.',
  },

  karplus_dihedral_coupling: {
    displayEquation:
      '^3J(\\phi) = A\\cos^2\\phi + B\\cos\\phi + C',
    equationCaption: 'The Karplus relation linking vicinal $^3J(\\mathrm{H,H})$ coupling to the $\\mathrm{H{-}C{-}C{-}H}$ dihedral angle $\\phi$',
    variables: [
      { symbol: '^3J(\\phi)', meaning: 'Three-bond vicinal spin-spin coupling constant in $\\mathrm{Hz}$.' },
      { symbol: '\\phi', meaning: 'Dihedral torsion angle between the two $\\mathrm{C{-}H}$ bonds along the $\\mathrm{C{-}C}$ axis ($0^\\circ$ to $360^\\circ$).' },
      { symbol: 'A, B, C', meaning: 'Empirical parameters ($A \\approx 7.8\\,\\mathrm{Hz}$, $B \\approx -1.1\\,\\mathrm{Hz}$, $C \\approx 1.4\\,\\mathrm{Hz}$ for alkanes), shifted by electronegative substituents.' },
    ],
    plainSummary:
      'Spin coupling between two neighboring protons travels through shared bonding electrons. With the alkane constants above ($A = 7.8, B = -1.1, C = 1.4\\,\\mathrm{Hz}$), aligned $\\mathrm{C{-}H}$ bonds give about $8\\,\\mathrm{Hz}$ at $0^\\circ$ (eclipsed) and about $10\\,\\mathrm{Hz}$ at $180^\\circ$ (antiperiplanar). At $90^\\circ$ they are perpendicular, overlap vanishes, and $^3J$ drops to its minimum near $1.4\\,\\mathrm{Hz}$.',
    deepWalkthrough: [
      {
        heading: 'Why antiperiplanar ($180^\\circ$) beats synperiplanar ($0^\\circ$)',
        body: 'Notice the linear $B\\cos\\phi$ term with $B < 0$. At $180^\\circ$, $\\cos\\phi = -1$, so $-B$ adds positively; at $0^\\circ$, $\\cos\\phi = +1$, so $B$ subtracts slightly. Physically, anti-aligned $\\sigma$ and $\\sigma^*$ orbitals communicate more efficiently through the intervening $\\mathrm{C{-}C}$ bond.',
      },
      {
        heading: 'Conformer averaging in flexible molecules',
        body: 'When a bond rotates or a ring flips faster than the NMR timescale, you never observe an individual conformer’s $^3J_i$. Instead, the spectrometer measures a Boltzmann-weighted average: $^3J_{\\mathrm{obs}} = \\sum_i p_i\\,^3J_i$, where $p_i \\propto e^{-\\Delta G_i / RT}$. In a $50{:}50$ cyclohexane chair flip, *trans* hydrogens average $(J_{aa} + J_{ee})/2$ and *cis* hydrogens average $(J_{ae} + J_{ea})/2$.',
      },
      {
        heading: 'Electronegativity attenuation and degeneracy',
        body: 'Electronegative atoms like $\\mathrm{O}$ or $\\mathrm{F}$ pull electron density out of the $\\mathrm{C{-}H}$ coupling pathway and lower $^3J$. Also notice the symmetry trap: with these constants, $4.5\\,\\mathrm{Hz}$ hits the curve at about $45^\\circ$ and $124^\\circ$, so a single $J$ cannot uniquely assign $\\phi$ without supporting NOE or ring constraints.',
      },
    ],
    takeaway: 'Large $^3J$ ($>9\\,\\mathrm{Hz}$) strongly points to aligned/antiperiplanar bonds, while intermediate $^3J$ ($4\\text{–}6\\,\\mathrm{Hz}$) can mean either averaging or an ambiguous angle.',
  },

  first_order_vs_strong_coupling: {
    displayEquation:
      '\\frac{I_{\\mathrm{inner}}}{I_{\\mathrm{outer}}} = \\frac{\\sqrt{\\Delta\\nu^2 + J^2} + J}{\\sqrt{\\Delta\\nu^2 + J^2} - J}',
    equationCaption: 'Roofing intensity ratio for a strongly coupled two-spin $\\mathrm{AB}$ quartet',
    variables: [
      { symbol: '\\Delta\\nu', meaning: 'Chemical-shift separation in $\\mathrm{Hz}$: $\\Delta\\nu = |\\delta_A - \\delta_B| \\cdot \\nu_0$.' },
      { symbol: 'J', meaning: 'Scalar coupling constant $J_{AB}$ in $\\mathrm{Hz}$ (independent of magnet strength $B_0$).' },
      { symbol: 'I_{\\mathrm{inner}}, I_{\\mathrm{outer}}', meaning: 'Intensities of the two inner vs. two outer lines of the quartet.' },
    ],
    plainSummary:
      'Textbook $n+1$ splitting trees assume that two coupled nuclei resonate at very different frequencies ($\\Delta\\nu / J > 6\\text{–}10$). When their signals move close together, quantum states mix: the two inner peaks lean upward like a pitched roof while the two outer peaks shrink.',
    deepWalkthrough: [
      {
        heading: 'Why increasing magnet strength ($B_0$) simplifies AB quartets',
        body: 'A chemical shift difference in $\\mathrm{ppm}$ is fixed by molecular electronics, so converting it to $\\mathrm{Hz}$ multiplies by the spectrometer frequency ($300, 500, 700\\,\\mathrm{MHz}$). Meanwhile, $J$ stays constant in $\\mathrm{Hz}$. Going to a stronger magnet raises $\\Delta\\nu / J$ and pushes an $\\mathrm{AB}$ quartet toward a clean first-order $\\mathrm{AX}$ doublet-pair (though a stronger magnet does **not** remove intrinsic magnetic inequivalence in $\\mathrm{AA\'BB\'}$ systems).',
      },
      {
        heading: 'Finding the true chemical shift inside a skewed quartet',
        body: 'In a strongly roofed $\\mathrm{AB}$ quartet, the true chemical shifts are **not** halfway between the tall and short peaks of each doublet. Instead, compute $\\Delta\\nu = \\sqrt{(f_4 - f_1)(f_3 - f_2)}$ (since $f_3 - f_1 = f_4 - f_2 = D = \\sqrt{\\Delta\\nu^2 + J^2}$); each true shift sits at the quartet center $\\pm \\Delta\\nu/2$.',
      },
      {
        heading: 'Deceptively simple spectra at $\\Delta\\nu \\to 0$',
        body: 'When $\\Delta\\nu$ approaches zero, the outer lines vanish completely and the inner lines merge into a single sharp line ($\\mathrm{A}_2$ limit). Total integrated area stays conserved—nothing disappeared; the coupling simply became hidden.',
      },
    ],
    takeaway: 'Check $\\Delta\\nu / J$ in Hz before counting $n+1$ peaks; roofing always points toward the coupled partner.',
  },

  dynamic_exchange_and_tautomerism: {
    displayEquation:
      'k_c = \\frac{\\pi\\,\\Delta\\nu}{\\sqrt{2}} \\qquad \\Delta G^\\ddagger = RT_c\\left(23.76 + \\ln\\frac{T_c}{k_c}\\right)',
    equationCaption: 'Coalescence exchange rate (equal populations) and Eyring activation free energy ($\\mathrm{J\\,mol^{-1}}$)',
    variables: [
      { symbol: 'k', meaning: 'First-order rate constant of interconversion between sites $A$ and $B$ ($\\mathrm{s}^{-1}$).' },
      { symbol: '\\Delta\\nu', meaning: 'Frequency separation between the frozen slow-exchange peaks ($\\mathrm{Hz}$).' },
      { symbol: 'T_c', meaning: 'Coalescence temperature where two separate peaks just merge into one flat-topped maximum ($\\mathrm{K}$).' },
      { symbol: '\\Delta G^\\ddagger', meaning: 'Free-energy barrier separating the two exchanging states.' },
    ],
    plainSummary:
      'NMR works like a camera shutter with speed roughly $1 / \\Delta\\nu$. At low temperature ($k \\ll \\Delta\\omega$), the shutter freezes each state and you see two sharp peaks. At high temperature ($k \\gg \\Delta\\omega$), the two states blur cleanly into one sharp weighted average. In between, lines broaden drastically and merge.',
    deepWalkthrough: [
      {
        heading: 'Three exchange regimes to recognize instantly',
        body: 'Slow exchange gives distinct peaks at $\\delta_A$ and $\\delta_B$ with areas $p_A$ and $p_B$. Intermediate exchange near $k_c \\approx \\pi\\Delta\\nu/\\sqrt{2}$ smears them into a wide hump—sometimes so broad it disappears into baseline noise. Fast exchange narrows the single signal to $\\delta_{\\mathrm{obs}} = p_A\\delta_A + p_B\\delta_B$.',
      },
      {
        heading: 'Why higher-field spectrometers raise $T_c$',
        body: 'Because $\\Delta\\nu$ in $\\mathrm{Hz}$ increases linearly with $B_0$, a molecule with the exact same barrier $\\Delta G^\\ddagger$ must rotate faster (higher $k_c$) to coalesce on a $700\\,\\mathrm{MHz}$ magnet than on a $300\\,\\mathrm{MHz}$ magnet—so $T_c$ shifts upward.',
      },
      {
        heading: 'Unequal populations ($p_A \\neq p_B$)',
        body: 'When one tautomer or conformer dominates (say $p_A = 0.90$), the minor peak sits at only $10\\%$ height and widens out below baseline noise long before the major peak noticeably shifts. Never conclude a minor tautomer is absent from one room-temperature spectrum.',
      },
    ],
    takeaway: 'Broad or “missing” NMR lines in amides, rings, or $\\mathrm{OH}/\\mathrm{NH}$ groups are often dynamic exchange, not decomposition.',
  },

  ir_selection_and_mutual_exclusion: {
    displayEquation:
      'I_{\\mathrm{IR}} \\propto \\left|\\frac{d\\boldsymbol{\\mu}}{dQ}\\right|^2 \\qquad I_{\\mathrm{Raman}} \\propto \\left|\\frac{d\\boldsymbol{\\alpha}}{dQ}\\right|^2',
    equationCaption: 'IR requires a changing dipole moment $\\boldsymbol{\\mu}$; Raman requires a changing polarizability $\\boldsymbol{\\alpha}$',
    variables: [
      { symbol: 'Q', meaning: 'Normal vibrational coordinate describing the collective motion of all atoms.' },
      { symbol: '\\boldsymbol{\\mu}', meaning: 'Electric dipole moment vector of the molecule.' },
      { symbol: '\\boldsymbol{\\alpha}', meaning: 'Molecular polarizability tensor (ease of distorting the electron cloud).' },
    ],
    plainSummary:
      'Infrared light can only pump energy into a vibration that rocks the molecule’s charge separation back and forth. If a molecule stretches perfectly symmetrically around a center of inversion, the opposite bond dipoles cancel at every instant—making that bond completely silent in IR.',
    deepWalkthrough: [
      {
        heading: 'Counting normal modes ($3N - 6$ vs. $3N - 5$)',
        body: 'Every atom has 3 spatial coordinates ($3N$ total degrees of freedom). Three describe whole-molecule translation, and three describe rotation (only two for a linear molecule, because spinning along the bond axis moves no nuclei). The remaining vibrations form the normal modes.',
      },
      {
        heading: 'Why symmetric and antisymmetric modes split',
        body: 'Two identical bonds connected at an atom (like the two $\\mathrm{C{=}O}$ bonds in $\\mathrm{CO}_2$ or a cyclic anhydride) do not vibrate independently. They couple into an in-phase (symmetric) stretch and an out-of-phase (antisymmetric) stretch with distinct wavenumbers.',
      },
      {
        heading: 'The Rule of Mutual Exclusion',
        body: 'When a molecule has an inversion center $i$, every normal mode is either *gerade* ($g$, symmetric under inversion) or *ungerade* ($u$, antisymmetric). Because $\\boldsymbol{\\mu}$ is a vector ($u$) and $\\boldsymbol{\\alpha}$ is quadratic ($g$), only $g$ modes can be Raman-active and only $u$ modes can be IR-active—so no mode can be active in both (and some modes are silent in both).',
      },
    ],
    takeaway: 'A missing $\\mathrm{C{=}C}$ or $\\mathrm{C{\\equiv}C}$ IR band never proves the bond is absent—check inversion symmetry first.',
  },

  fermi_resonance_and_isotopic_shifts: {
    displayEquation:
      '\\nu_{\\pm} = \\frac{\\nu_1 + \\nu_2}{2} \\pm \\frac{1}{2}\\sqrt{(\\nu_1 - \\nu_2)^2 + 4W^2} \\qquad \\frac{\\nu_{\\mathrm{iso}}}{\\nu_{\\mathrm{orig}}} \\approx \\sqrt{\\frac{\\mu_{\\mathrm{orig}}}{\\mu_{\\mathrm{iso}}}}',
    equationCaption: 'Fermi doublet energy repulsion (left) and harmonic reduced-mass isotope scaling (right)',
    variables: [
      { symbol: '\\nu_1, \\nu_2', meaning: 'Unperturbed frequencies of the bright fundamental and nearby dark overtone/combination band.' },
      { symbol: 'W', meaning: 'Anharmonic coupling matrix element between the two states ($\\mathrm{cm}^{-1}$).' },
      { symbol: '\\mu', meaning: 'Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$ of the oscillating bond.' },
    ],
    plainSummary:
      'When a strong fundamental vibration happens to sit near the same energy as a weak overtone (same symmetry), anharmonicity mixes them. They push each other apart symmetrically and share brightness, turning one expected peak into a pair of peaks—like the famous aldehyde doublet near $2720$ and $2820\\,\\mathrm{cm}^{-1}$.',
    deepWalkthrough: [
      {
        heading: 'How to recognize Fermi resonance in a real spectrum',
        body: 'As the unperturbed gap $|\\nu_1 - \\nu_2|$ shrinks toward zero, the two mixed peaks repel to a minimum spacing of $2W$ and equalize in intensity. Unlike two distinct functional groups, a Fermi doublet collapses as soon as isotopic labeling shifts one mode out of resonance.',
      },
      {
        heading: 'Harmonic isotope scaling as a labeling probe',
        body: 'Replacing $\\mathrm{H}$ with $\\mathrm{D}$ nearly doubles the reduced mass of a $\\mathrm{C{-}H}$ bond while keeping the electronic force constant $k$ virtually unchanged. Thus $\\nu_{\\mathrm{C{-}D}} / \\nu_{\\mathrm{C{-}H}} = \\sqrt{\\mu_{\\mathrm{CH}}/\\mu_{\\mathrm{CD}}} \\approx 0.73$ (dropping $\\sim 3000$ to $\\sim 2200\\,\\mathrm{cm}^{-1}$).',
      },
      {
        heading: 'Where simple two-mass scaling breaks down',
        body: 'If a bond is tightly coupled to neighboring ring stretches (for example $\\mathrm{C{=}O}$ mixed with $\\mathrm{C{-}C}$), moving one atom’s mass shifts the effective force constant and eigenvector too, so expect the observed shift to be somewhat smaller than the idealized diatomic prediction.',
      },
    ],
    takeaway: 'Use isotope substitution to verify both peak identity and whether a doublet is Fermi resonance rather than two different bonds.',
  },

  orbital_overlap_and_selection_rules: {
    displayEquation:
      '\\varepsilon \\propto |\\langle\\psi_f|\\hat{\\boldsymbol{\\mu}}|\\psi_i\\rangle|^2 \\qquad \\Delta E_{\\mathrm{eff}}(\\theta) \\sim \\Delta E_0 + \\Delta E_{\\pi}(1 - |\\cos\\theta|)',
    equationCaption: 'Transition dipole intensity and torsional modulation of conjugated $\\pi\\to\\pi^*$ overlap',
    variables: [
      { symbol: '\\varepsilon', meaning: 'Molar absorptivity (Beer-Lambert law $A = \\varepsilon c \\ell$), measuring band intensity.' },
      { symbol: '\\theta', meaning: 'Inter-ring or bond twist angle between adjacent conjugated $p$ orbitals ($0^\\circ$ planar, $90^\\circ$ orthogonal).' },
    ],
    plainSummary:
      'Color and UV-Vis absorption depend on two separate numbers: *where* the peak falls (HOMO–LUMO energy gap) and *how tall* it is (orbital overlap). Allowed $\\pi\\to\\pi^*$ transitions share the same plane and absorb strongly ($\\varepsilon \\sim 10^4$); orthogonal $n\\to\\pi^*$ transitions barely overlap and stay weak ($\\varepsilon \\sim 10^1\\text{–}10^2$).',
    deepWalkthrough: [
      {
        heading: 'Why twisting a conjugated molecule blue-shifts its spectrum',
        body: 'Conjugation stabilizes bonding and lowers the HOMO–LUMO gap only when adjacent $p$ orbitals stay parallel ($\\theta \\approx 0^\\circ$). Steric bulk twists the bond toward $90^\\circ$, attenuating orbital overlap with $\\cos\\theta$ (and absorption strength roughly with $\\cos^2\\theta$), which raises $\\Delta E$ (blue shift) and reduces $\\varepsilon$.',
      },
      {
        heading: 'Opposite solvatochromic shifts of $n\\to\\pi^*$ and $\\pi\\to\\pi^*$',
        body: 'In polar hydrogen-bonding solvents, the localized ground-state lone pair ($n$) is stabilized strongly—widening the $n\\to\\pi^*$ gap and causing a **hypsochromic (blue) shift**. Conversely, the more polar $\\pi^*$ excited state is stabilized more than $\\pi$, causing a **bathochromic (red) shift**.',
      },
      {
        heading: 'Cross-conjugation vs. linear conjugation',
        body: 'High $\\mathrm{IHD}$ does not guarantee color. If $\\pi$ bonds branch off a shared center (cross-conjugated) or sit separated by $sp^3$ carbons, electrons cannot delocalize end-to-end and absorption stays hidden in the UV.',
      },
    ],
    takeaway: 'Read both $\\lambda_{\\max}$ (gap) and $\\varepsilon$ (selection rule & planarity), and track how solvent polarity pushes $n\\to\\pi^*$ and $\\pi\\to\\pi^*$ apart.',
  },

  isotope_envelope_and_adduct_deconvolution: {
    displayEquation:
      '\\Delta(m/z) = \\frac{1.003}{z} \\qquad \\frac{M{+}2}{M} \\approx 0.32\\,n_\\mathrm{Cl} + 0.97\\,n_\\mathrm{Br} + 0.045\\,n_\\mathrm{S}',
    equationCaption: 'Isotopologue peak spacing for charge state $z$ and small-estimate $M{+}2/M$ ratios (use full binomial expansion for $2+$ halogens)',
    variables: [
      { symbol: 'z', meaning: 'Net ion charge state; doubly charged ions compress the $1.003\\,\\mathrm{Da}$ $^{13}\\mathrm{C}$ spacing to $0.5015$.' },
      { symbol: 'M, M{+}1, M{+}2', meaning: 'Monoisotopic ion peak and peaks shifted by $+1$ or $+2$ nominal mass units.' },
      { symbol: '\\text{Adducts}', meaning: 'ESI neutral-molecule carriers: $[\\mathrm{M}+\\mathrm{H}]^+$ ($+1.007$), $[\\mathrm{M}+\\mathrm{NH}_4]^+$ ($+18.034$), $[\\mathrm{M}+\\mathrm{Na}]^+$ ($+22.990$), $[\\mathrm{M}+\\mathrm{K}]^+$ ($+38.964$).' },
    ],
    plainSummary:
      'Every molecule carries a statistical fingerprint from naturally heavy isotopes like $^{13}\\mathrm{C}$ ($1.07\\%$), $^{34}\\mathrm{S}$ ($4.25\\%$), $^{37}\\mathrm{Cl}$ ($24.2\\%$), and $^{81}\\mathrm{Br}$ ($49.3\\%$). By convolving each element’s exact abundance distribution, mass spectrometry counts heteroatoms even before fragmentation.',
    deepWalkthrough: [
      {
        heading: 'Reading the classic $\\mathrm{Cl}$ and $\\mathrm{Br}$ ratios cleanly',
        body: 'One chlorine gives $(M{+}2)/M \\approx 0.32$ ($M : M{+}2 \\approx 3:1$). One bromine gives $(M{+}2)/M \\approx 0.97$ (nearly $1:1$). For two or more halogens, use the full binomial pattern—for example, two bromines give a $1:2:1$ triplet spanning $M, M{+}2, M{+}4$.',
      },
      {
        heading: 'Why $M{+}2$ alone does not guarantee a halogen',
        body: 'Sulfur contributes $(M{+}2)/M \\approx 0.045$ per atom, silicon contributes $\\sim 0.034$, and large carbon chains accumulate $^{13}\\mathrm{C}_2$ pairs. (Note that two oxygens contribute only $\\sim 0.4\\%$ at $M{+}2$ and cannot imitate $\\mathrm{Cl}$ or $\\mathrm{Br}$.) Always combine accurate mass defects with the full $M, M{+}1, M{+}2$ ratio.',
      },
      {
        heading: 'Separating adducts from fragments in ESI-MS',
        body: 'Soft electrospray ionization often produces a ladder of intact molecules carrying $\\mathrm{H}^+$, $\\mathrm{NH}_4^+$, $\\mathrm{Na}^+$, and $\\mathrm{K}^+$. A $21.98\\,\\mathrm{Da}$ gap between two strong peaks signals $[\\mathrm{M}+\\mathrm{Na}]^+ - [\\mathrm{M}+\\mathrm{H}]^+$, immediately pinning down the neutral mass $M$.',
      },
    ],
    takeaway: 'Check charge spacing $\\Delta(m/z) = 1.003/z$ first, lock neutral mass $M$ via adduct differences, then match the whole isotope envelope.',
  },

  rearrangement_and_fragmentation_ladders: {
    displayEquation:
      '\\mathrm{OE}^{+\\bullet} \\xrightarrow{\\text{McLafferty}} \\mathrm{OE}^{+\\bullet}_{\\text{enol}} + \\mathrm{EE}_{\\text{alkene}}',
    equationCaption: 'Even-electron neutral loss preserves odd-electron ion parity in the McLafferty rearrangement',
    variables: [
      { symbol: '\\mathrm{OE}^{+\\bullet}', meaning: 'Odd-electron radical cation (e.g., an EI molecular ion $\\mathrm{M}^{+\\bullet}$).' },
      { symbol: '\\mathrm{EE}', meaning: 'Even-electron closed-shell species (stable neutral alkene or closed-shell cation).' },
      { symbol: 'd_{\\gamma\\text{-H}\\cdots\\mathrm{O}}', meaning: 'Through-space distance to the carbonyl oxygen in the 6-membered cyclic transition state ($\\le 2.5\\,\\text{\\AA}$ favorable).' },
    ],
    plainSummary:
      'Ions do not shatter randomly in a mass spectrometer; they follow low-barrier organic mechanisms. The two workhorse rearrangements for structure proofs are the **McLafferty rearrangement** (transfer of a $\\gamma$-hydrogen through a six-membered ring) and **retro-Diels–Alder cleavage** (unzipping a cyclohexene back into diene + dienophile).',
    deepWalkthrough: [
      {
        heading: 'Geometric prerequisite for McLafferty cleavage',
        body: 'The acceptor carbonyl oxygen and a $\\gamma$-hydrogen must be able to approach within roughly $2.3\\text{–}2.5\\,\\text{\\AA}$ to form a chair-like six-membered transition state. If a rigid ring locks the $\\gamma$-H far away, the diagnostic McLafferty peak disappears even though the ketone is present.',
      },
      {
        heading: 'Electron-parity clues in fragmentation ladders',
        body: 'Simple bond cleavage of an $\\mathrm{OE}^{+\\bullet}$ ion yields an even-electron cation plus a radical. Concerted rearrangements (McLafferty, retro-Diels–Alder, dehydration) expel a neutral even-electron molecule and keep the fragment ion an odd-electron radical cation—so losing a neutral piece without nitrogen does **not** change whether $m/z$ is odd or even.',
      },
      {
        heading: 'Collision energy (CID) trade-offs',
        body: 'At low collision energy, only the lowest-barrier rearrangement pathways open. Raising CID energy drives consecutive secondary losses and direct charge-mediated cleavages that deplete the precursor ion and populate lower-$m/z$ fragments.',
      },
    ],
    takeaway: 'Use both mass differences and radical-cation parity to trace *why* a bond broke—never memorize isolated fragment numbers.',
  },
};
