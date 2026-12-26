import type { ConceptGuide } from '@/src/types/spectra';

export const ASTRONOMY_GUIDES: Record<string, ConceptGuide> = {
  sed_representation_scaling: {
    displayEquation:
      'F_\\lambda = F_\\nu\\,\\frac{c}{\\lambda^2} \\qquad \\nu F_\\nu = \\lambda F_\\lambda',
    equationCaption: 'Jacobian conversion linking frequency flux density, wavelength flux density, and the $\\nu F_\\nu$ SED',
    variables: [
      { symbol: 'F_\\nu', meaning: 'Specific flux density per unit frequency (e.g., $\\mathrm{Jy} = 10^{-26}\\,\\mathrm{W\\,m^{-2}\\,Hz^{-1}}$).' },
      { symbol: 'F_\\lambda', meaning: 'Specific flux density per unit wavelength (e.g., $\\mathrm{erg\\,s^{-1}\\,cm^{-2}\\,\\text{\\AA}^{-1}}$).' },
      { symbol: '\\lambda_{\\max}, \\nu_{\\max}', meaning: 'Peak positions in $B_\\lambda$ ($2.898\\,\\mathrm{mm\\,K}/T$) vs. $B_\\nu$ ($5.099\\,\\mathrm{mm\\,K}/T$)—they do NOT coincide!' },
    ],
    plainSummary:
      'Total energy arriving in an infinitesimal slice of light must be identical whether you measure slice width in nanometers ($d\\lambda$) or hertz ($d\\nu$). Because $|d\\nu/d\\lambda| = c/\\lambda^2$ stretches rapidly toward the red, plotting $F_\\lambda$ vs. $F_\\nu$ vs. $\\nu F_\\nu$ literally moves the peak of the *exact same star* across the spectrum.',
    deepWalkthrough: [
      {
        heading: 'Why $B_\\lambda(T)$ and $B_\\nu(T)$ peak at different wavelengths',
        body: 'For the Sun ($T \\approx 5780\\,\\mathrm{K}$), $B_\\lambda$ peaks near $501\\,\\mathrm{nm}$ (green), $\\nu B_\\nu = \\lambda B_\\lambda$ peaks near $635\\,\\mathrm{nm}$ (orange-red), and $B_\\nu$ peaks near $882\\,\\mathrm{nm}$ (near-infrared). Differentiating the wrong form shifts the Wien constant from $2.821$ to $3.921$ to $4.965$ in $x = hc/(\\lambda kT)$.',
      },
      {
        heading: 'Converting power-law spectral indices cleanly',
        body: 'Radio and X-ray astronomers frequently write $F_\\nu \\propto \\nu^\\alpha$. Substituting $\\nu = c/\\lambda$ into the Jacobian yields $F_\\lambda \\propto \\lambda^{-\\alpha} \\cdot \\lambda^{-2} = \\lambda^{-2-\\alpha}$. Notice the factor of $-2$! In the Rayleigh–Jeans tail, $B_\\nu \\propto \\nu^{+2}$ corresponds to $B_\\lambda \\propto \\lambda^{-4}$.',
      },
      {
        heading: 'Why $\\nu F_\\nu$ is preferred for multi-band SEDs',
        body: 'Integrating $\\int F_\\nu\\,d\\nu = \\int (\\nu F_\\nu)\\,d(\\ln\\nu)$ reveals visually which decade of frequency carries the most energy per logarithmic bin. A flat $\\nu F_\\nu$ curve ($\\alpha = -1$) delivers equal power in radio, optical, and X-ray octaves.',
      },
    ],
    takeaway: 'Never read a peak wavelength without first naming the axis units: $F_\\lambda$, $F_\\nu$, and $\\nu F_\\nu$ peak at three different places.',
  },

  composite_sed_crossband: {
    displayEquation:
      'F_{\\nu,\\mathrm{total}}(\\nu) = F_{\\nu,\\mathrm{BB}}(\\nu; T_*) + F_{\\nu,\\mathrm{synch}}(\\nu; \\nu_{\\mathrm{sa}}, p) + F_{\\nu,\\mathrm{ff}}(\\nu; T_e)',
    equationCaption: 'Additive multi-band spectral energy distribution combining thermal, non-thermal, and free-free emission',
    variables: [
      { symbol: 'T_*', meaning: 'Stellar or accretion-disk thermal blackbody temperature.' },
      { symbol: 'p, \\alpha_{\\mathrm{thin}}', meaning: 'Relativistic electron index $N(E) \\propto E^{-p}$, yielding optically thin slope $\\alpha_{\\mathrm{thin}} = -(p-1)/2$.' },
      { symbol: '\\nu_{\\mathrm{sa}}', meaning: 'Synchrotron self-absorption turnover frequency where optical depth $\\tau_\\nu \\approx 1$.' },
      { symbol: 'T_e', meaning: 'Plasma electron temperature setting the bremsstrahlung exponential cutoff $e^{-h\\nu/kT_e}$.' },
    ],
    plainSummary:
      'Real astrophysical objects—active galaxies, binary stars, supernova remnants—rarely shine by a single mechanism. Radio waves may come from spiraling relativistic electrons, optical light from warm stars, and X-rays from multimillion-kelvin plasma. Reading only one band hides the rest of the engine.',
    deepWalkthrough: [
      {
        heading: 'Identifying each emission signature by its slope',
        body: 'Synchrotron self-absorption rises steeply as $\\nu^{+5/2}$ below $\\nu_{\\mathrm{sa}}$, then turns over to $\\nu^{-(p-1)/2}$ (commonly $-0.5$ to $-1.0$). Thermal blackbodies rise as $\\nu^{+2}$ and plunge exponentially past $h\\nu \\sim kT_*$. Optically thin bremsstrahlung stays nearly flat ($\\nu^{-0.1}$) until it cuts off sharply at $h\\nu \\sim kT_e$.',
      },
      {
        heading: 'Why brightness temperature exposes non-thermal sources',
        body: 'If you invert radio flux density into an equivalent blackbody temperature $T_b$ and get $T_b \\gg 10^{12}\\,\\mathrm{K}$, thermal emission is ruled out (above that limit, inverse-Compton cooling collapses the electron energy immediately). Non-thermal synchrotron or relativistic beaming must be active.',
      },
      {
        heading: 'Single-band degeneracies',
        body: 'Fitting just two adjacent filters cannot separate a cool large blackbody from a hot small reddened one, nor distinguish a synchrotron power law from a curved disk tail. Wide wavelength leverage breaks those degeneracies.',
      },
    ],
    takeaway: 'Match the shape *and* slope across radio, optical, and X-ray windows together—never extrapolate a single power law across hidden bands.',
  },

  boltzmann_excitation_lock: {
    displayEquation:
      '\\frac{N_b}{N_a} = \\frac{g_b}{g_a}\\,\\exp\\!\\left(-\\frac{E_b - E_a}{kT}\\right) \\qquad \\frac{N_i}{N_{\\mathrm{stage}}} = \\frac{g_i e^{-E_i/kT}}{U(T)}',
    equationCaption: 'Boltzmann population ratio in local thermodynamic equilibrium (LTE) coupled to partition function $U(T)$',
    variables: [
      { symbol: 'g_a, g_b', meaning: 'Statistical weights (number of degenerate quantum substates, e.g., $g_n = 2n^2$ for hydrogen).' },
      { symbol: 'E_b - E_a', meaning: 'Excitation energy difference between upper and lower levels ($\text{eV}$).' },
      { symbol: 'U(T)', meaning: 'Partition function $U(T) = \\sum_k g_k e^{-E_k/kT}$ summing over all bound states in that ion.' },
    ],
    plainSummary:
      'To create an absorption line, atoms must first sit in the *lower* level of that transition. At low temperature, almost every atom sits in the ground state ($n=1$), leaving excited levels like hydrogen’s $n=2$ nearly empty. Heating the gas populates $n=2$ exponentially—until temperature climbs so high that collisions start ripping electrons away completely.',
    deepWalkthrough: [
      {
        heading: 'Why Balmer lines peak in A-type stars (~10,000 K)',
        body: 'Hydrogen Balmer absorption starts from $n=2$ ($10.2\\,\\mathrm{eV}$ above ground). Cool K/M stars ($3500\\,\\mathrm{K}$) have too little thermal energy to excite electrons to $n=2$. Hot O/B stars ($30{,}000\\,\\mathrm{K}$) excite easily, *but* Saha ionization strips hydrogen into bare protons ($\\mathrm{H\\,II}$). The product of rising Boltzmann excitation and falling neutrality peaks sharply near A0V ($9500\\text{–}10{,}000\\,\\mathrm{K}$).',
      },
      {
        heading: 'Reading excitation temperature from a straight-line plot',
        body: 'Taking logarithms gives $\\ln(N_i / g_i) = -\\frac{1}{kT}E_i + \\ln(N_{\\mathrm{stage}}/U)$. Plotting $\\ln(N_i/g_i)$ vs. $E_i$ produces a straight line whose slope is $-1/(kT)$—a classic Olympiad diagnostic that does not even require knowing $U(T)$!',
      },
      {
        heading: 'High-temperature saturation',
        body: 'When $kT \\gg (E_b - E_a)$, the exponential factor approaches $1$ and $N_b/N_a$ saturates cleanly at $g_b/g_a$. Past that threshold, the line ratio loses its sensitivity as a thermometer.',
      },
    ],
    takeaway: 'Never confuse a weak absorption line with low abundance—always check whether the atom is simply sitting in the wrong excitation level or ionization stage.',
  },

  saha_pressure_ionization: {
    displayEquation:
      '\\frac{N_{j+1}\\,P_e}{N_j} = \\frac{2\\,U_{j+1}(T)}{U_j(T)}\\left(\\frac{2\\pi m_e}{h^2}\\right)^{3/2}\\!(kT)^{5/2}\\exp\\!\\left(-\\frac{\\chi_j}{kT}\\right)',
    equationCaption: 'Saha ionization equilibrium relating consecutive ionization stages to temperature $T$ and electron pressure $P_e$',
    variables: [
      { symbol: 'N_{j+1}/N_j', meaning: 'Number ratio of the next higher ion to the lower ion (e.g., $\\mathrm{H\\,II}/\\mathrm{H\\,I}$).' },
      { symbol: 'P_e', meaning: 'Electron pressure $P_e = n_e kT$ ($\text{dyn cm}^{-2}$ in cgs).' },
      { symbol: '\\chi_j', meaning: 'Ionization energy required to remove one electron from stage $j$ ($13.6\\,\\mathrm{eV}$ for $\\mathrm{H\\,I}$).' },
    ],
    plainSummary:
      'Ionization is a chemical tug-of-war: high temperature ($kT$) kicks electrons off atoms, while high electron pressure ($P_e$) crowds free electrons around ions and forces them to recombine. That is why two stars with the *exact same temperature* look different if one is a compact dwarf and the other is a puffed-up supergiant.',
    deepWalkthrough: [
      {
        heading: 'How Saha separates dwarfs from supergiants',
        body: 'A supergiant ($\\log g \\approx 1.0$) has a much lower atmospheric density and electron pressure $P_e$ than a main-sequence dwarf ($\\log g \\approx 4.5$) at identical $T_{\\mathrm{eff}}$. Because $N_{j+1}/N_j \\propto 1/P_e$, the lower-pressure supergiant is **more strongly ionized** at the exact same temperature.',
      },
      {
        heading: 'Tracing constant-ionization contours in $(T, \\log P_e)$',
        body: 'Holding $N_{j+1}/N_j$ fixed forces $P_e$ to rise rapidly with $T$ because of the exponential factor $e^{-\\chi_j/kT}$. Measuring one ionized-to-neutral line ratio (such as $\\mathrm{Fe\\,II}/\\mathrm{Fe\\,I}$) defines a diagnostic curve; adding a continuum temperature $T_{\\mathrm{eff}}$ pins down $P_e$ uniquely.',
      },
      {
        heading: 'Extreme limits and Inglis–Teller merging',
        body: 'At very high density, neighboring atoms disturb the outermost bound orbitals so strongly that upper quantum levels dissolve into a premature continuum (pressure ionization). At very high $T$, complete stripping eliminates bound-bound lines altogether.',
      },
    ],
    takeaway: 'Temperature drives ionization upward; electron pressure pushes recombination backward. Spectral type alone does not fix $T_{\\mathrm{eff}}$ without gravity/$P_e$.',
  },

  curve_of_growth_saturation: {
    displayEquation:
      'W_\\lambda = \\int \\left(1 - \\frac{I_\\lambda}{I_c}\\right) d\\lambda \\;\\propto\\; \\begin{cases} N f \\lambda^2 & \\tau_0 \\ll 1\\; (\\text{linear}) \\\\ b\\sqrt{\\ln\\tau_0} & 1 \\lesssim \\tau_0 \\lesssim 10^3\\; (\\text{flat}) \\\\ \\sqrt{N f \\gamma \\lambda^4} & \\tau_0 \\gg 10^3\\; (\\text{damping}) \\end{cases}',
    equationCaption: 'The three asymptotic regimes of the Curve of Growth linking equivalent width $W_\\lambda$ to column density $N$',
    variables: [
      { symbol: 'W_\\lambda', meaning: 'Equivalent width: the width of a $100\\%$-black rectangle matching the line’s missing flux area.' },
      { symbol: '\\tau_0', meaning: 'Optical depth at exact line center, proportional to $N f \\lambda / b$.' },
      { symbol: 'b', meaning: 'Doppler velocity parameter combining thermal and microturbulent motion ($\\mathrm{km\\,s^{-1}}$).' },
      { symbol: '\\gamma', meaning: 'Lorentzian natural/collisional damping constant driving the broad far wings.' },
    ],
    plainSummary:
      'Equivalent width tells you how much light an absorption line removes, *not* directly how many atoms are in the way. Early on, doubling the gas doubles the line depth (linear). Once the line center hits pitch black, adding $10\\times$ more gas barely moves the area (flat saturation plateau). Only when far Lorentzian wings finally take over does width grow again as $\\sqrt{N}$.',
    deepWalkthrough: [
      {
        heading: 'Using the doublet-ratio test to detect saturation',
        body: 'Two lines sharing the same lower state (like the $\\mathrm{Na\\,I\\,D}$ or $\\mathrm{C\\,IV}$ doublet) have a known oscillator-strength ratio (often $f_1/f_2 = 2:1$). If both are optically thin, $W_1/W_2 \\approx 2$. If $W_1/W_2$ slides toward $1:1$, the core has saturated and naive linear abundance formulas drastically underestimate $N$.',
      },
      {
        heading: 'Why damped Lyman-$\\alpha$ wings measure $N_{\\mathrm{H}}$ cleanly',
        body: 'At extreme neutral hydrogen column densities ($N_{\\mathrm{H}} \\gtrsim 10^{20}\\,\\mathrm{cm}^{-2}$), the line exits the useless flat plateau and enters the square-root damping regime. Those wide Lorentzian wings are insensitive to the Doppler parameter $b$ and lock down $N_{\\mathrm{H}}$ tightly.',
      },
      {
        heading: 'Redshift scaling of equivalent width',
        body: 'Because cosmological redshift stretches every wavelength interval by $(1+z)$ while leaving dimensionless depth $I_\\lambda/I_c$ untouched, observed equivalent width always satisfies $W_{\\mathrm{obs}} = (1+z)\\,W_{\\mathrm{rest}}$.',
      },
    ],
    takeaway: 'Always identify which branch of the Curve of Growth a line sits on before converting $W_\\lambda$ into an elemental abundance.',
  },

  broadening_and_blends: {
    displayEquation:
      '\\phi_V(\\Delta\\lambda) = (G \\ast L)(\\Delta\\lambda) \\qquad \\sigma_v = \\sqrt{\\frac{kT}{m} + \\xi_t^2}',
    equationCaption: 'Voigt profile convolution and combined thermal plus microturbulent velocity dispersion',
    variables: [
      { symbol: 'G, L', meaning: 'Gaussian core (thermal/turbulent Doppler motions) and Lorentzian wings (natural lifetime & collisions).' },
      { symbol: 'm', meaning: 'Ion mass; thermal width scales as $m^{-1/2}$, whereas turbulence $\\xi_t$ broadens all species equally.' },
      { symbol: 'v\\sin i', meaning: 'Projected stellar rotational velocity creating a flat-bottomed dish-like kernel.' },
      { symbol: 'R = \\lambda/\\Delta\\lambda', meaning: 'Spectrograph resolving power; sets the narrowest observable line width (LSF floor).' },
    ],
    plainSummary:
      'No spectral line is an infinitely thin spike. Atomic lifetime paints Lorentzian wings, random gas motion smears a Gaussian core, bulk rotation flattens the dish, and the telescope optics convolve everything one more time with the instrumental line-spread function (LSF).',
    deepWalkthrough: [
      {
        heading: 'Separating temperature from bulk turbulence',
        body: 'A single line’s width mixes thermal motion ($kT/m$) with turbulence ($\\xi_t^2$) and rotation ($v\\sin i$). Comparing a light ion (like $\\mathrm{O\\,VI}$) to a heavy ion (like $\\mathrm{Fe\\,XVII}$) in the same gas breaks the tie: because $m_{\\mathrm{Fe}} \\gg m_{\\mathrm{O}}$, iron traces turbulence while oxygen retains the extra thermal kick.',
      },
      {
        heading: 'The instrumental resolution floor',
        body: 'Whenever a true line is narrower than the spectrograph resolution $\\Delta\\lambda_{\\mathrm{inst}} = \\lambda/R$, the detector reports the instrument’s own PSF width. Blindly inserting that measured FWHM into the thermal formula biases gas temperatures steeply upward.',
      },
      {
        heading: 'Blended multiplets',
        body: 'When two lines sit closer than $\\mathrm{FWHM}_{\\mathrm{total}}$ (such as $\\mathrm{H}\\alpha$ flanked by $[\\mathrm{N\\,II}]$), a single Gaussian fit merges their areas and overestimates the main component’s equivalent width. Inspecting residual asymmetry catches hidden blends immediately.',
      },
    ],
    takeaway: 'Check the instrument floor $R$ and compare ions of different mass before interpreting a broad line as hot gas.',
  },

  velocity_redshift_locking: {
    displayEquation:
      '1 + z_{\\mathrm{tot}} = (1 + z_{\\mathrm{cosmo}})(1 + z_{\\mathrm{pec}}) \\qquad \\delta = \\frac{1}{\\gamma(1 - \\beta\\cos\\theta)}',
    equationCaption: 'Multiplicative redshift composition and special-relativistic Doppler beaming factor $\\delta$',
    variables: [
      { symbol: 'z_{\\mathrm{cosmo}}, z_{\\mathrm{pec}}', meaning: 'Cosmological expansion redshift and local peculiar velocity redshift.' },
      { symbol: '\\beta = v/c', meaning: 'Dimensionless jet or source speed relative to the speed of light.' },
      { symbol: '\\gamma = (1-\\beta^2)^{-1/2}', meaning: 'Lorentz factor governing time dilation and transverse redshift.' },
      { symbol: '\\theta', meaning: 'Angle between the jet velocity vector and the observer’s line of sight.' },
    ],
    plainSummary:
      'When an entire galaxy or binary moves coherently, *every* spectral line stretches by the exact same multiplier $(1 + z_{\\mathrm{tot}})$. That preserves wavelength *ratios* ($\\lambda_A / \\lambda_B$) like a rigid comb, letting you nail down both redshift and element identity even when lines jump far out of the visible band.',
    deepWalkthrough: [
      {
        heading: 'Why one line is never enough',
        body: 'An isolated bright emission line at $656\\,\\mathrm{nm}$ could be $\\mathrm{H}\\alpha$ at $z=0$, $[\\mathrm{O\\,II}]$ at $z=0.76$, or Lyman-$\\alpha$ at $z=4.4$. Only a *second* locked line or a continuum break fixes $(1+z)$ uniquely by matching the log-wavelength spacing comb.',
      },
      {
        heading: 'Why you multiply $(1+z)$ factors instead of adding',
        body: 'Non-relativistic intuition tempts students to write $z_{\\mathrm{tot}} \\approx z_{\\mathrm{cosmo}} + v/c$. At high redshift, the exact relation is $(1+z_{\\mathrm{cosmo}})(1+z_{\\mathrm{pec}}) - 1$, leaving a crucial cross-term $z_{\\mathrm{cosmo}}\\cdot z_{\\mathrm{pec}}$.',
      },
      {
        heading: 'Relativistic beaming and transverse redshift',
        body: 'Even moving strictly sideways ($\\theta = 90^\\circ$, $\\cos\\theta = 0$), time dilation produces a nonzero transverse redshift $z = \\gamma - 1$. For jets aimed near our line of sight ($\\theta \\to 0^\\circ$), $\\delta$ skyrockets and amplifies observed power-law flux ($F_\\nu \\propto \\nu^\\alpha$) as $\\delta^{3 - \\alpha}$ for a moving discrete blob and $\\delta^{2 - \\alpha}$ for a steady continuous jet.',
      },
    ],
    takeaway: 'Match multi-line combs in $\\log\\lambda$ space (constant shift!) and always combine cosmological and peculiar redshifts multiplicatively.',
  },

  cosmological_surface_brightness: {
    displayEquation:
      'I_{\\mathrm{bol,obs}} = \\frac{I_{\\mathrm{bol,emit}}}{(1+z)^4} \\qquad m_R = M_Q + 5\\log_{10}\\!\\left(\\frac{d_L}{10\\,\\mathrm{pc}}\\right) + K_{QR}(z)',
    equationCaption: 'Tolman surface-brightness dimming and photometric $K$-correction connecting fixed observer bands to rest-frame SEDs',
    variables: [
      { symbol: 'I_{\\mathrm{bol}}', meaning: 'Bolometric surface brightness (energy per unit time, area, and solid angle).' },
      { symbol: 'd_L', meaning: 'Luminosity distance, related to angular-diameter distance by $d_L = (1+z)^2 d_A$.' },
      { symbol: 'K_{QR}(z)', meaning: 'Photometric correction accounting for the shifting portion of the rest-frame spectrum falling inside a fixed filter.' },
    ],
    plainSummary:
      'Expanding space dims distant galaxies far faster than inverse-square geometry alone would suggest. Even before worrying about distance, every photon loses energy by $(1+z)$, arrival rate slows by $(1+z)$, and the angular area relation injects two more factors of $(1+z)$—combining into the famous $(1+z)^{-4}$ Tolman law.',
    deepWalkthrough: [
      {
        heading: 'Where all four powers of $(1+z)$ come from',
        body: 'One factor comes from redshifted photon energy ($h\\nu_{\\mathrm{obs}} = h\\nu_{\\mathrm{emit}}/(1+z)$). One comes from cosmological time dilation between arriving photons. Two more come from the relation between luminosity distance and angular-diameter distance ($d_L / d_A = (1+z)^2$). Together, extended galaxies fade dramatically at high $z$.',
      },
      {
        heading: 'How negative $K$-corrections defeat distance dimming',
        body: 'For dusty submillimeter galaxies, the steep Rayleigh–Jeans dust tail rises sharply toward shorter rest-frame wavelengths. As $z$ increases, a fixed submm filter samples brighter and brighter parts of the rest-frame peak—almost completely canceling inverse-square dimming from $z \\approx 1$ to $z \\approx 8$!',
      },
      {
        heading: 'Emission lines jumping across filter edges',
        body: 'When a strong emission line like $[\\mathrm{O\\,III}]$ or $\\mathrm{H}\\alpha$ sweeps across the sharp edge of a fixed bandpass filter, the galaxy’s measured color jumps suddenly—easily masquerading as a continuum break if ignored.',
      },
    ],
    takeaway: 'Track both the geometric $(1+z)^{-4}$ dimming and which rest-frame slice of the SED slides inside each fixed telescope filter.',
  },

  extinction_rv_effective_wavelength: {
    displayEquation:
      'A_\\lambda = 1.086\\,\\tau_\\lambda \\qquad R_V = \\frac{A_V}{E(B-V)} \\qquad E(B-V) = A_B - A_V',
    equationCaption: 'Pogson optical-depth conversion and selective extinction ratio $R_V$',
    variables: [
      { symbol: 'A_\\lambda', meaning: 'Total extinction in magnitudes at wavelength $\\lambda$.' },
      { symbol: 'E(B-V)', meaning: 'Color excess: observed $(B-V)$ minus intrinsic $(B-V)_0$.' },
      { symbol: 'R_V', meaning: 'Total-to-selective extinction ratio ($\approx 3.1$ in diffuse Milky Way dust; up to $5+$ in dense clouds).' },
    ],
    plainSummary:
      'Interstellar dust grains scatter and absorb blue light much more efficiently than red light. That makes distant stars look both dimmer ($A_V$) and redder ($E(B-V)$). Crucially, the exact shape of the curve depends on dust grain size, summarized by $R_V$.',
    deepWalkthrough: [
      {
        heading: 'Why $A_\\lambda = 1.086\\,\\tau_\\lambda$ is exact',
        body: 'Since transmitted flux drops as $F = F_0 e^{-\\tau_\\lambda}$, Pogson’s magnitude law gives $A_\\lambda = -2.5\\log_{10}(e^{-\\tau_\\lambda}) = 2.5(\\log_{10} e)\\,\\tau_\\lambda \\approx 1.0857\\,\\tau_\\lambda$.',
      },
      {
        heading: 'Small grains vs. large (gray) grains',
        body: 'Standard diffuse Galactic dust has $R_V \\approx 3.1$ and a prominent ultraviolet absorption bump near $2175\\,\\text{\\AA}$ from small carbonaceous grains. Inside dense molecular clouds, grains grow larger and scatter all optical colors more evenly—driving $R_V$ to $4.5\\text{–}6$, so total dimming $A_V$ can be huge even when reddening $E(B-V)$ looks modest.',
      },
      {
        heading: 'Effective-wavelength drift inside broad filters',
        body: 'Because the blue edge of the $B$ filter gets extinguished harder than its red edge, heavy dust pushes the filter’s flux-weighted $\\lambda_{\\mathrm{eff}}$ toward the red—curving the reddening vector on color–color diagrams.',
      },
    ],
    takeaway: 'Never plug in $R_V = 3.1$ automatically; always check grain environment and remember that extinction curves broadband effective wavelengths.',
  },

  absorption_edges_screening: {
    displayEquation:
      'I_{\\mathrm{obs}}(\\lambda) = I_{\\mathrm{emit}}(\\lambda)\\,\\exp\\!\\left[-N_{\\mathrm{ion}}\\,\\sigma(\\lambda)\\right]\\,\\cdot\\,\\mathrm{QE}(\\lambda) \\qquad \\lambda_{\\mathrm{obs}} = \\lambda_{\\mathrm{edge}}(1+z_{\\mathrm{abs}})',
    equationCaption: 'Foreground photoelectric edge attenuation and detector quantum-efficiency screening',
    variables: [
      { symbol: 'N_{\\mathrm{ion}}', meaning: 'Foreground absorbing column density along the line of sight ($\\mathrm{cm}^{-2}$).' },
      { symbol: '\\sigma(\\lambda)', meaning: 'Photoionization cross section, jumping vertically at $\\lambda_{\\mathrm{edge}}$ and falling roughly as $(\\lambda/\\lambda_{\\mathrm{edge}})^3$ blueward.' },
      { symbol: 'z_{\\mathrm{abs}}', meaning: 'Redshift of the intervening absorber—which can be completely smaller than the source redshift $z_{\\mathrm{em}}$!' },
      { symbol: '\\mathrm{QE}(\\lambda)', meaning: 'Instrumental quantum efficiency and filter transmission envelope.' },
    ],
    plainSummary:
      'When a photon has just enough energy to rip an electron cleanly out of a hydrogen atom ($91.2\\,\\mathrm{nm}$, the Lyman limit) or an X-ray inner shell (a K-edge), opacity suddenly jumps like a brick wall. The tricky part in real spectra is proving whether a cliff came from the source, a foreground gas cloud, or the telescope’s own detector.',
    deepWalkthrough: [
      {
        heading: 'Separate foreground $z_{\\mathrm{abs}}$ from host $z_{\\mathrm{em}}$',
        body: 'Light from a distant quasar at $z_{\\mathrm{em}} = 3.5$ passes through unrelated gas clouds along the way. A cloud at $z_{\\mathrm{abs}} = 2.4$ carves a Lyman break at $91.2\\,\\mathrm{nm} \\times (1+2.4) = 310\\,\\mathrm{nm}$. Assigning that break to the quasar itself would get its distance wildly wrong.',
      },
      {
        heading: 'Saturation gives only a lower limit on column density',
        body: 'Because transmission drops as $e^{-\\tau_{\\mathrm{edge}}}$, once $\\tau_{\\mathrm{edge}} \\gg 1$ (say $\\tau = 5$ vs. $\\tau = 50$), transmitted flux sits flat near zero. Without measuring the recovery slope further blueward or fitting damping wings, you can only set a lower bound on $N_{\\mathrm{ion}}$.',
      },
      {
        heading: 'Instrumental cutoffs mimicking physics',
        body: 'CCDs lose quantum efficiency steeply in the UV and near-IR, and X-ray detectors suffer window edges and photon pile-up. Always divide out the known detector response curve $\\mathrm{QE}(\\lambda)$ before declaring a continuum turnover.',
      },
    ],
    takeaway: 'Check the detector $\\mathrm{QE}$ curve first, then ask whether a sharp flux cliff belongs to an intervening absorber ($z_{\\mathrm{abs}} < z_{\\mathrm{em}}$) rather than the source.',
  },
};
