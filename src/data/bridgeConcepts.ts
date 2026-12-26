import type { ConceptGuide, SpectraLibrary, UnifiedConcept } from '@/src/types/spectra';

export const BRIDGE_CONCEPTS_CHEM: Omit<UnifiedConcept, 'index' | 'totalInDiscipline'>[] = [
  {
    id: 'chem_beer_lambert_and_quantitation',
    discipline: 'chemistry',
    sectionId: 'sec_uv_vis_conjugation',
    sectionTitle: 'Electronic Transitions & Conjugation',
    sectionFocus: 'Connecting orbital overlap, quantitative attenuation, and solvent dipoles to absorption spectra.',
    modality: 'UV-Vis / IR',
    title: 'Beer–Lambert Law, Optical Depth & Stray-Light Deviations',
    statement:
      'Attenuation of monochromatic light through a homogeneous absorbing medium follows $I = I_0 e^{-\\tau} = I_0\\,10^{-\\varepsilon c \\ell}$, linking chemistry absorbance $A = \\varepsilon c \\ell$ directly to astrophysical optical depth $\\tau = 2.303\\,A$.',
    keyInvariants: [
      'Absorbance is additive for non-interacting mixtures: $A_{\\mathrm{total}}(\\lambda) = \\sum_i \\varepsilon_i(\\lambda) c_i \\ell$.',
      'At an isosbestic point ($\\varepsilon_A(\\lambda_{\\mathrm{iso}}) = \\varepsilon_B(\\lambda_{\\mathrm{iso}})$), absorbance stays invariant during $A \\rightleftharpoons B$ conversion.',
      'Exact bridge to astronomy: $\\tau_\\lambda = \\ln(10)\\,A_\\lambda \\approx 2.303\\,A_\\lambda$ and magnitude extinction $A_{\\mathrm{mag}} = 1.086\\,\\tau_\\lambda$.',
    ],
    boundaryLimits: [
      'Stray light $I_s$: measured absorbance saturates at $A_{\\max} = \\log_{10}((I_0 + I_s)/I_s)$ even as concentration climbs.',
      'Polychromatic light: if $\\varepsilon(\\lambda)$ varies across the slit bandwidth, the Beer–Lambert plot curves downward.',
      'Chemical deviations: protonation equilibria, dimerization, or refractive-index changes at high $c$ shift apparent $\\varepsilon$.',
    ],
    useCases: [
      'Simultaneous multi-component quantitation using two wavelengths ($2\\times 2$ linear system).',
      'Confirming clean two-species equilibria ($A \\rightleftharpoons B$) via a sharp isosbestic point.',
    ],
    commonPitfalls: [
      'Confusing base-10 absorbance $A$ with natural-log optical depth $\\tau$ (missing the $2.303$ factor).',
      'Reading absorbance above $2.0$ without checking stray-light roll-off.',
    ],
    controlsHint: ['concentration c', 'path length l', 'molar absorptivity epsilon', 'stray light fraction'],
    isBridge: true,
  },
  {
    id: 'chem_2d_nmr_and_noe',
    discipline: 'chemistry',
    sectionId: 'sec_nmr_spin_physics',
    sectionTitle: 'NMR Conformational & Spin Physics',
    sectionFocus: 'Linking 3D dihedral geometry, through-bond correlations, and through-space dipole proximity.',
    modality: '2D NMR / NOE',
    title: '2D NMR Correlation Maps (COSY, HSQC, HMBC) & NOE Proximity',
    statement:
      'Two-dimensional NMR maps scalar $J$-couplings along orthogonal frequency axes to establish exact atom connectivity, while the Nuclear Overhauser Effect (NOE) probes direct through-space dipolar relaxation whose initial build-up rate scales steeply as $r^{-6}$.',
    keyInvariants: [
      'COSY links $^1\\mathrm{H}$–$^1\\mathrm{H}$ pairs separated by $2$–$3$ bonds via off-diagonal cross-peaks.',
      'HSQC detects direct one-bond $^1J(\\mathrm{C,H}) \\approx 125\\text{–}170\\,\\mathrm{Hz}$ links; HMBC detects long-range $^{2,3}J(\\mathrm{C,H}) \\approx 5\\text{–}10\\,\\mathrm{Hz}$ links across quaternary carbons.',
      'The initial NOE build-up rate scales with cross-relaxation rate $\\sigma_{IS} \\propto r_{IS}^{-6}$, vanishing rapidly past $\\sim 4.5\\text{–}5\\,\\text{\\AA}$.',
    ],
    boundaryLimits: [
      'Dihedral Karplus node ($^3J \\approx 0$ at $\\phi \\approx 90^\\circ$): a true three-bond neighbor can miss its COSY or HMBC cross-peak.',
      'Spin diffusion in large molecules: indirect magnetization transfer $A \\to B \\to C$ creates false NOE cross-peaks.',
      'Near-zero NOE regime when $\\omega_0\\tau_c \\approx 1.12$ for mid-sized molecules ($\sim 1\\,\\mathrm{kDa}$); ROESY breaks the zero crossing.',
    ],
    useCases: [
      'Walking atom-by-atom across a fused natural-product carbon skeleton containing quaternary bridgeheads.',
      'Distinguishing $E/Z$ alkenes and axial/equatorial stereochemistry via strong NOE vs. weak NOE pairs.',
    ],
    commonPitfalls: [
      'Treating a missing HMBC cross-peak as proof that two atoms are far apart without checking Karplus angles.',
      'Converting a qualitative NOE peak linearly into distance instead of using the initial-rate $r^{-6}$ law.',
    ],
    controlsHint: ['2D experiment type', 'internuclear distance r', 'molecular tumbling time'],
    isBridge: true,
  },
];

export const BRIDGE_CONCEPTS_ASTRO: Omit<UnifiedConcept, 'index' | 'totalInDiscipline'>[] = [
  {
    id: 'astro_radiative_transfer_equation',
    discipline: 'astronomy',
    sectionId: 'sec_radiative_transfer_lines',
    sectionTitle: 'Radiative Transfer, Saturation & Broadening Kernels',
    sectionFocus: 'Connecting continuum emission, line absorption, and Kirchhoff regimes via optical depth.',
    modality: 'Radiative Transfer',
    title: 'Equation of Radiative Transfer & Kirchhoff Regimes',
    statement:
      'Specific intensity $I_\\nu$ traveling through a medium obeys $\\frac{dI_\\nu}{d\\tau_\\nu} = -I_\\nu + S_\\nu$. For a uniform slab with constant source function $S_\\nu = j_\\nu / \\alpha_\\nu$, the emergent intensity is $I_\\nu = I_0 e^{-\\tau_\\nu} + S_\\nu(1 - e^{-\\tau_\\nu})$.',
    keyInvariants: [
      'Optically thick limit ($\\tau_\\nu \\gg 1$): $I_\\nu \\to S_\\nu$ regardless of background $I_0$ (in LTE, $S_\\nu = B_\\nu(T)$).',
      'Optically thin emission ($I_0 = 0, \\tau_\\nu \\ll 1$): $I_\\nu \\approx \\tau_\\nu S_\\nu = j_\\nu L$ (measures total column emissivity).',
      'Absorption vs. emission line criterion: absorption appears when $S_\\nu < I_0$; emission appears when $S_\\nu > I_0$.',
    ],
    boundaryLimits: [
      'Pure scattering atmosphere ($j_\\nu \\to \\text{scattered } I_\\nu$): LTE breaks down ($S_\\nu \\neq B_\\nu(T)$), so temperature drops out of the core depth.',
      'Reversal / self-absorption core: when $\\tau_\\nu \\gg 1$ in a cooling outer layer, an emission line carves a dark self-absorbed dip at center.',
      'Exact bridge to chemistry: setting $S_\\nu = 0$ recovers the Beer–Lambert law $I_\\nu = I_0 e^{-\\tau_\\nu}$.',
    ],
    useCases: [
      'Explaining Kirchhoff’s three spectral types (continuous, emission, absorption) from one single equation.',
      'Determining the spin temperature and optical depth of interstellar 21 cm H I clouds.',
    ],
    commonPitfalls: [
      'Assuming every dense gas cloud produces absorption lines (if hotter than the background, it emits bright lines!).',
      'Ignoring background $I_0$ when measuring flux of a foreground nebula.',
    ],
    controlsHint: ['optical depth tau', 'source-to-background ratio S/I0'],
    isBridge: true,
  },
  {
    id: 'astro_doppler_radial_velocity_and_zeeman',
    discipline: 'astronomy',
    sectionId: 'sec_shifts_locking',
    sectionTitle: 'Doppler, Relativistic & Cosmological Shift Locking',
    sectionFocus: 'Linking orbital dynamics, spectral line splitting, and magnetic diagnostics to wavelength shifts.',
    modality: 'Dynamics & Magnetism',
    title: 'Spectroscopic Binaries, Exoplanet RV & Zeeman Splitting',
    statement:
      'Periodic non-relativistic Doppler shifts $v_r = c\\,\\Delta\\lambda/\\lambda_0$ reveal unseen binary or planetary companions through Keplerian orbital curves, while magnetic fields lift atomic sublevel degeneracies via the Zeeman effect ($\\Delta\\lambda_Z \\propto g_L B \\lambda_0^2$).',
    keyInvariants: [
      'Radial velocity semi-amplitude $K_1 = \\frac{2\\pi a_1 \\sin i}{P\\sqrt{1-e^2}}$ locks the inclination factor $\\sin i$ into the mass function.',
      'Double-lined binary mass ratio requires no inclination: $M_1 / M_2 = K_2 / K_1$.',
      'Zeeman wavelength splitting grows quadratically with wavelength: $\\Delta\\lambda_Z = 4.67 \\times 10^{-13}\\,g_L\\,\\lambda_0^2\\,B$ ($\\lambda_0$ in $\\text{\\AA}$, $B$ in $\\mathrm{G}$).',
    ],
    boundaryLimits: [
      'Face-on orbit ($i = 0^\\circ$): $\\sin i = 0$ makes $v_r(t) = 0$, hiding even massive companions from RV spectroscopy.',
      'Weak magnetic field ($\\Delta\\lambda_Z < \\Delta\\lambda_{\\mathrm{Doppler}}$): Zeeman components blur inside the thermal core; circular polarization (Stokes $V$) is required.',
      'Confusion with stellar spots: rotating magnetic starspots produce line-profile asymmetry mimicking low-amplitude exoplanet RV signals.',
    ],
    useCases: [
      'Deriving the binary mass function and minimum exoplanet mass $M_p \\sin i$ from an RV curve.',
      'Measuring sunspot magnetic field strength ($B \\sim 2\\text{–}4\\,\\mathrm{kG}$) from IR Zeeman triplets.',
    ],
    commonPitfalls: [
      'Forgetting $\\sin^3 i$ in the binary mass function $f(M) = \\frac{(M_2\\sin i)^3}{(M_1+M_2)^2}$.',
      'Using $\\Delta\\nu_Z \\propto B$ incorrectly as $\\Delta\\lambda_Z \\propto B\\lambda_0$ instead of $B\\lambda_0^2$.',
    ],
    controlsHint: ['inclination angle i', 'mass ratio M2/M1', 'magnetic field B'],
    isBridge: true,
  },
];

export const BRIDGE_GUIDES: Record<string, ConceptGuide> = {
  chem_beer_lambert_and_quantitation: {
    displayEquation:
      'A_\\lambda = -\\log_{10}\\!\\left(\\frac{I}{I_0}\\right) = \\varepsilon_\\lambda c \\ell = \\frac{\\tau_\\lambda}{\\ln 10}',
    equationCaption: 'Beer–Lambert attenuation connecting laboratory absorbance $A_\\lambda$ directly to astrophysical optical depth $\\tau_\\lambda$',
    variables: [
      { symbol: 'A_\\lambda', meaning: 'Dimensionless decadic absorbance measured by UV-Vis / IR spectrophotometers.' },
      { symbol: '\\varepsilon_\\lambda', meaning: 'Molar absorptivity ($\text{L mol}^{-1}\\text{ cm}^{-1}$) measuring transition cross section.' },
      { symbol: 'c, \\ell', meaning: 'Molar concentration ($\text{mol L}^{-1}$) and optical path length ($\text{cm}$).' },
      { symbol: '\\tau_\\lambda', meaning: 'Natural-log optical depth used in astrophysics ($\\tau_\\lambda = 2.3026\\,A_\\lambda$).' },
    ],
    plainSummary:
      'Every thin slice of solution absorbs the same *fraction* of remaining photons—not the same absolute number. Stacking those slices gives an exponential decay of light intensity. Taking the base-10 logarithm turns that exponential decay into a straight line proportional to concentration.',
    deepWalkthrough: [
      {
        heading: 'From differential absorption to exponential decay',
        body: 'In a slice of thickness $dx$, the fraction of light lost is $-dI/I = n\\,\\sigma_\\lambda\\,dx$, where $n$ is number density and $\\sigma_\\lambda$ is molecular cross section. Integrating from $0$ to $\\ell$ yields $I = I_0 e^{-\\tau_\\lambda}$ with $\\tau_\\lambda = n\\sigma_\\lambda\\ell$.',
      },
      {
        heading: 'The exact Chemistry–Astronomy conversion factor',
        body: 'Chemists convert base-$e$ to base-$10$: $A_\\lambda = \\tau_\\lambda / \\ln 10 \\approx 0.4343\\,\\tau_\\lambda$. Astronomers convert optical depth to magnitudes: $A_{\\mathrm{mag}} = 2.5\\log_{10}(e^{\\tau}) = 1.0857\\,\\tau_\\lambda$. One universal law, three unit systems.',
      },
      {
        heading: 'Spotting non-linear saturation from stray light',
        body: 'If $1\\%$ of source light leaks around the sample ($I_s / I_0 = 0.01$), even an infinitely concentrated black solution appears to transmit $1\\%$ light, pinning the measured ceiling at $A_{\\max} = \\log_{10}(101) \\approx 2.00$.',
      },
    ],
    takeaway: 'Absorbance is linear only inside the sweet spot ($0.1 \\lesssim A \\lesssim 1.5$); multiply $A$ by $2.303$ to switch cleanly to astrophysical optical depth $\\tau$.',
  },

  chem_2d_nmr_and_noe: {
    displayEquation:
      '\\left.\\frac{d\\eta}{dt}\\right|_{t\\to 0} \\propto \\sigma_{IS} \\propto \\frac{1}{r_{IS}^6} \\qquad ^1J(\\mathrm{C,H}) \\approx 500 \\times f_s',
    equationCaption: 'Initial NOE build-up rate ($r^{-6}$ through-space scaling) alongside $^1J(\\mathrm{C,H}) \\approx 500 \\times s\\text{-fraction}$',
    variables: [
      { symbol: 'r_{IS}', meaning: 'Direct 3D distance between spins $I$ and $S$ through space (not along bonds).' },
      { symbol: '\\sigma_{IS}', meaning: 'Cross-relaxation rate governing the initial NOE build-up rate.' },
      { symbol: '^1J(\\mathrm{C,H})', meaning: 'One-bond carbon–proton coupling ($\sim 125\\,\\mathrm{Hz}$ for $sp^3$ with $f_s = 0.25$, $\sim 167\\,\\mathrm{Hz}$ $sp^2$, $\sim 250\\,\\mathrm{Hz}$ $sp$).' },
    ],
    plainSummary:
      'When 1D peaks overlap hopelessly, spreading signals onto two frequency axes turns a crowded line into a clear grid. **COSY** connects protons talking through bonds, **HSQC** attaches each proton directly to its own carbon, **HMBC** jumps $2$–$3$ bonds over silent quaternary carbons, and **NOESY** reveals which atoms sit physically close in 3D space.',
    deepWalkthrough: [
      {
        heading: 'A clean IChO workflow across the four 2D maps',
        body: 'Start with **HSQC** to pair every $\\mathrm{CH}, \\mathrm{CH}_2, \\mathrm{CH}_3$ proton with its carbon (and flag diastereotopic $\\mathrm{CH}_2$ protons showing *two* spots on the same carbon line). Trace unbroken spin chains with **COSY**. Stitch chains across carbonyls or quaternary carbons using **HMBC**. Finally lock 3D stereochemistry with **NOESY/ROESY**.',
      },
      {
        heading: 'Why $r^{-6}$ makes NOE an unforgiving ruler',
        body: 'Because intensity falls as the sixth power of distance, moving two protons from $2.0\\,\\text{\\AA}$ to $4.0\\,\\text{\\AA}$ slashes the NOE signal by a factor of $2^6 = 64$. Thus even a weak true NOE is strong geometric evidence of close proximity ($< 4.5\\,\\text{\\AA}$).',
      },
      {
        heading: 'Avoiding the missing-cross-peak trap',
        body: 'A missing COSY or HMBC cross-peak never proves two atoms are unconnected—it may simply sit on the Karplus node ($\\phi \\approx 90^\\circ$) where $J \\approx 0$. Always confirm connectivity with orthogonal peaks.',
      },
    ],
    takeaway: 'Use HSQC to pair C–H atoms, COSY/HMBC to trace through-bond graphs, and NOE ($r^{-6}$) to lock real 3D geometry.',
  },

  astro_radiative_transfer_equation: {
    displayEquation:
      '\\frac{dI_\\nu}{d\\tau_\\nu} = -I_\\nu + S_\\nu \\implies I_\\nu(\\tau_\\nu) = I_0\\,e^{-\\tau_\\nu} + S_\\nu\\left(1 - e^{-\\tau_\\nu}\\right)',
    equationCaption: 'Formal solution of radiative transfer for a slab with constant source function $S_\\nu = j_\\nu / \\alpha_\\nu$',
    variables: [
      { symbol: 'I_\\nu', meaning: 'Specific intensity ($\text{W m}^{-2}\\text{ Hz}^{-1}\\text{ sr}^{-1}$).' },
      { symbol: '\\tau_\\nu', meaning: 'Total optical depth integrated along the ray: $\\tau_\\nu = \\int \\alpha_\\nu\\,ds$.' },
      { symbol: 'S_\\nu = j_\\nu/\\alpha_\\nu', meaning: 'Source function: ratio of emission coefficient to absorption coefficient.' },
      { symbol: 'I_0', meaning: 'Background intensity entering the far side of the slab.' },
    ],
    plainSummary:
      'As light passes through gas, two things happen simultaneously: the gas *absorbs* background light ($-I_\\nu$) and *adds* its own glow ($+S_\\nu$). The formal solution is simply a weighted blend between the background $I_0$ and the slab’s own source function $S_\\nu$—with $e^{-\\tau_\\nu}$ controlling the fade.',
    deepWalkthrough: [
      {
        heading: 'Unifying Kirchhoff’s three laws in one line',
        body: 'Rewrite the solution as $I_\\nu - I_0 = (S_\\nu - I_0)(1 - e^{-\\tau_\\nu})$. If $S_\\nu > I_0$, you see an **emission line** rising above continuum. If $S_\\nu < I_0$, you see an **absorption line** dipping below continuum. If $\\tau_\\nu \\gg 1$ everywhere in LTE, $I_\\nu \\to B_\\nu(T)$: a smooth **blackbody continuum**.',
      },
      {
        heading: 'How to read line saturation with thermal emission',
        body: 'Unlike naive pure absorption ($I_0 e^{-\\tau} \\to 0$), a real stellar atmosphere has finite $S_\\nu = B_\\nu(T_{\\mathrm{outer}}) > 0$. So even at infinite line-center optical depth $\\tau_0 \\to \\infty$, the core never drops below the outer photosphere’s blackbody brightness.',
      },
      {
        heading: 'Chemistry connection',
        body: 'Setting $S_\\nu = 0$ (room-temperature cuvette glowing negligibly in visible/UV) collapses radiative transfer straight back to Beer–Lambert: $I_\\nu = I_0 e^{-\\tau_\\nu}$.',
      },
    ],
    takeaway: 'Every spectrum is a competition between background $I_0$ and slab glow $S_\\nu$, smoothly interpolated by the optical depth $\\tau_\\nu$.',
  },

  astro_doppler_radial_velocity_and_zeeman: {
    displayEquation:
      '\\frac{(M_2 \\sin i)^3}{(M_1 + M_2)^2} = \\frac{P\\,K_1^3}{2\\pi G}(1-e^2)^{3/2} \\qquad \\Delta\\lambda_Z = \\frac{e\\,g_L\\,\\lambda_0^2}{4\\pi m_e c}\\,B',
    equationCaption: 'Binary mass function from spectroscopic radial velocities (left) and Zeeman magnetic triplet splitting (right)',
    variables: [
      { symbol: 'K_1', meaning: 'Peak radial-velocity semi-amplitude of the visible star ($\text{m s}^{-1}$).' },
      { symbol: 'i, e, P', meaning: 'Orbital inclination ($90^\\circ$ edge-on), eccentricity, and orbital period.' },
      { symbol: 'g_L', meaning: 'Effective Landé $g$-factor set by atomic spin-orbit coupling ($L, S, J$).' },
      { symbol: 'B', meaning: 'Magnetic field strength in the line-forming region ($\\mathrm{T}$ or $\\mathrm{G}$).' },
    ],
    plainSummary:
      'Even when a companion planet or neutron star is completely invisible, its gravity tugs the host star back and forth—creating a rhythmic blue- and red-shift wobble in every spectral line. Meanwhile, strong magnetic fields split single lines into polarization-coded triplets whose spacing measures $B$ directly across space.',
    deepWalkthrough: [
      {
        heading: 'Reading mass ratios from double-lined (SB2) vs. single-lined (SB1) systems',
        body: 'In an SB2 binary where *both* stars show moving lines, conservation of momentum around the center of mass gives $M_1 v_1 = M_2 v_2 \\implies M_1/M_2 = K_2/K_1$ with no inclination ambiguity. In an SB1 system (such as an exoplanet host), only $M_p \\sin i$ is recovered.',
      },
      {
        heading: 'Why astronomers hunt Zeeman splitting in the infrared',
        body: 'Magnetic splitting in frequency $\\Delta\\nu_Z = e g_L B / (4\\pi m_e)$ is independent of wavelength. Converting to wavelength via $|\\Delta\\lambda| = (\\lambda_0^2/c)\\Delta\\nu$ multiplies by $\\lambda_0^2$, while thermal Doppler width only scales as $\\lambda_0$. Thus the Zeeman-to-Doppler ratio rises linearly with $\\lambda_0$!',
      },
      {
        heading: 'Distinguishing orbital wobble from pulsation',
        body: 'A star pulsing radially changes temperature and spectral line *depth* along with velocity. A binary orbit shifts the entire line comb rigidly with nearly constant continuum color and line profile shape.',
      },
    ],
    takeaway: 'RV measures $M_2 \\sin i$ via $K_1^3 P$; Zeeman splitting favors long (IR) wavelengths where $\\Delta\\lambda_Z \\propto \\lambda_0^2 B$ outruns Doppler broadening.',
  },
};

/**
 * Inserts bridge concepts cleanly into their logical progression sections inside
 * the loaded library without modifying the existing JSON fetch hook.
 */
export function enrichWithBridgeConcepts(base: SpectraLibrary): SpectraLibrary {
  const insertAfter = (
    list: UnifiedConcept[],
    insertions: Array<{ afterSectionId: string; item: Omit<UnifiedConcept, 'index' | 'totalInDiscipline'> }>,
  ): UnifiedConcept[] => {
    const out: Array<Omit<UnifiedConcept, 'index' | 'totalInDiscipline'>> = list.map(
      ({ index: _i, totalInDiscipline: _t, ...rest }) => rest,
    );

    for (const { afterSectionId, item } of insertions) {
      let lastIdx = -1;
      out.forEach((c, idx) => {
        if (c.sectionId === afterSectionId) lastIdx = idx;
      });
      if (lastIdx >= 0) {
        out.splice(lastIdx + 1, 0, item);
      } else {
        out.push(item);
      }
    }

    const total = out.length;
    return out.map((c, idx) => ({
      ...c,
      index: idx + 1,
      totalInDiscipline: total,
    }));
  };

  return {
    chemistry: {
      ...base.chemistry,
      concepts: insertAfter(base.chemistry.concepts, [
        { afterSectionId: 'sec_nmr_spin_physics', item: BRIDGE_CONCEPTS_CHEM[1] },
        { afterSectionId: 'sec_uv_vis_conjugation', item: BRIDGE_CONCEPTS_CHEM[0] },
      ]),
    },
    astronomy: {
      ...base.astronomy,
      concepts: insertAfter(base.astronomy.concepts, [
        { afterSectionId: 'sec_radiative_transfer_lines', item: BRIDGE_CONCEPTS_ASTRO[0] },
        { afterSectionId: 'sec_shifts_locking', item: BRIDGE_CONCEPTS_ASTRO[1] },
      ]),
    },
  };
}
