import {
  BeerLambertVisualizer,
  BinaryRvZeemanVisualizer,
  RadiativeTransferVisualizer,
  TwoDNmrVisualizer,
} from '@/src/components/visuals/BridgeVisuals';
import {
  BoltzmannVisualizer,
  SahaVisualizer,
} from '@/src/components/visuals/astronomy/EquilibriumVisuals';
import {
  CompositeSedVisualizer,
  SedRepresentationVisualizer,
} from '@/src/components/visuals/astronomy/ContinuumVisuals';
import {
  AbsorptionEdgeVisualizer,
  ExtinctionCurveVisualizer,
} from '@/src/components/visuals/astronomy/ExtinctionVisuals';
import {
  RedshiftLockVisualizer,
  SurfaceBrightnessVisualizer,
} from '@/src/components/visuals/astronomy/ShiftVisuals';
import {
  BroadeningVisualizer,
  CurveOfGrowthVisualizer,
} from '@/src/components/visuals/astronomy/TransferVisuals';
import {
  FermiIsotopeVisualizer,
  IrSymmetryVisualizer,
  UvVisVisualizer,
} from '@/src/components/visuals/chemistry/IrUvVisuals';
import {
  IsotopeEnvelopeVisualizer,
  McLaffertyVisualizer,
} from '@/src/components/visuals/chemistry/MsVisuals';
import {
  DynamicExchangeVisualizer,
  KarplusVisualizer,
  StrongCouplingVisualizer,
} from '@/src/components/visuals/chemistry/NmrVisuals';
import {
  IhdVisualizer,
  TopicityVisualizer,
} from '@/src/components/visuals/chemistry/StoichiometryVisuals';

interface VisualRouterProps {
  conceptId: string;
}

export function VisualRouter({ conceptId }: VisualRouterProps) {
  switch (conceptId) {
    // Chemistry (12)
    case 'ihd_heteroatom_generalization':
      return <IhdVisualizer />;
    case 'topicity_and_symmetry_orbits':
      return <TopicityVisualizer />;
    case 'karplus_dihedral_coupling':
      return <KarplusVisualizer />;
    case 'first_order_vs_strong_coupling':
      return <StrongCouplingVisualizer />;
    case 'dynamic_exchange_and_tautomerism':
      return <DynamicExchangeVisualizer />;
    case 'chem_2d_nmr_and_noe':
      return <TwoDNmrVisualizer />;
    case 'ir_selection_and_mutual_exclusion':
      return <IrSymmetryVisualizer />;
    case 'fermi_resonance_and_isotopic_shifts':
      return <FermiIsotopeVisualizer />;
    case 'orbital_overlap_and_selection_rules':
      return <UvVisVisualizer />;
    case 'chem_beer_lambert_and_quantitation':
      return <BeerLambertVisualizer />;
    case 'isotope_envelope_and_adduct_deconvolution':
      return <IsotopeEnvelopeVisualizer />;
    case 'rearrangement_and_fragmentation_ladders':
      return <McLaffertyVisualizer />;

    // Astronomy (12)
    case 'sed_representation_scaling':
      return <SedRepresentationVisualizer />;
    case 'composite_sed_crossband':
      return <CompositeSedVisualizer />;
    case 'boltzmann_excitation_lock':
      return <BoltzmannVisualizer />;
    case 'saha_pressure_ionization':
      return <SahaVisualizer />;
    case 'curve_of_growth_saturation':
      return <CurveOfGrowthVisualizer />;
    case 'broadening_and_blends':
      return <BroadeningVisualizer />;
    case 'astro_radiative_transfer_equation':
      return <RadiativeTransferVisualizer />;
    case 'velocity_redshift_locking':
      return <RedshiftLockVisualizer />;
    case 'cosmological_surface_brightness':
      return <SurfaceBrightnessVisualizer />;
    case 'astro_doppler_radial_velocity_and_zeeman':
      return <BinaryRvZeemanVisualizer />;
    case 'extinction_rv_effective_wavelength':
      return <ExtinctionCurveVisualizer />;
    case 'absorption_edges_screening':
      return <AbsorptionEdgeVisualizer />;

    default:
      return (
        <div className="p-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-slate-200">
          Interactive diagram unavailable for this concept.
        </div>
      );
  }
}
