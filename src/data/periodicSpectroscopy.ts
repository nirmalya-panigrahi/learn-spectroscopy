export type ElementCategory =
  | 'nonmetal'
  | 'noble-gas'
  | 'alkali'
  | 'alkaline'
  | 'metalloid'
  | 'halogen'
  | 'metal'
  | 'transition'
  | 'lanthanide'
  | 'actinide';

export type SpectralRegion = 'Optical' | 'UV' | 'X-ray' | 'IR / Radio' | 'Nuclear / Theory';

export interface ElementSpectroscopy {
  z: number;
  symbol: string;
  name: string;
  row: number;
  col: number;
  category: ElementCategory;
  mass: number;
  ieEv: number;
  primaryBand: SpectralRegion;
  diagLine: string;
  linesNm: number[];
  nmrIsotope: string;
  chemNote: string;
  astroNote: string;
}

/**
 * Compact tuple format keeps all 118 elements crisp, readable, and easy to audit:
 * [z, symbol, name, row, col, category, mass, ieEv, band, diagLine, linesNm, nmr, chemNote, astroNote]
 */
type ElementTuple = [
  number,
  string,
  string,
  number,
  number,
  ElementCategory,
  number,
  number,
  SpectralRegion,
  string,
  number[],
  string,
  string,
  string,
];

const RAW_ELEMENTS: ElementTuple[] = [
  [1,'H','Hydrogen',1,1,'nonmetal',1.008,13.598,'Optical','Hα 656.3 nm, Lyα 121.6 nm, 21 cm',[121.6,410.2,434.0,486.1,656.3],'¹H (I=1/2)','Primary NMR nucleus; O–H/C–H IR stretches','Balmer thermometer (A0V peak); 21 cm HI maps galaxies'],
  [2,'He','Helium',1,18,'noble-gas',4.003,24.587,'Optical','He I 587.6 nm, He II 468.6 nm',[388.9,447.1,468.6,587.6,667.8],'³He (I=1/2, rare)','Inert NMR/MS carrier; plasma emission','Defines O/B stars; discovered in solar spectrum'],
  [3,'Li','Lithium',2,1,'alkali',6.94,5.392,'Optical','Li I 670.8 nm doublet',[460.3,610.4,670.8],'⁷Li (I=3/2)','Battery/organolithium NMR & flame red line','Depleted in cool stars; Big Bang primordial tracer'],
  [4,'Be','Beryllium',2,2,'alkaline',9.012,9.323,'UV','Be II 313.0 nm doublet',[234.9,313.0,332.1],'⁹Be (I=3/2)','Organometallic ⁹Be NMR; X-ray window metal','Cosmic-ray spallation clock in halo stars'],
  [5,'B','Boron',2,13,'metalloid',10.81,8.298,'UV','B I 249.7 nm, B II 136.2 nm',[208.9,249.7,249.8],'¹¹B (I=3/2)','Characteristic ¹¹B NMR; B–H IR ~2550 cm⁻¹','Traces cosmic-ray spallation alongside Li & Be'],
  [6,'C','Carbon',2,14,'nonmetal',12.011,11.26,'UV','C IV 154.9 nm, C I 247.9 nm',[154.9,190.9,247.9,426.7],'¹³C (I=1/2, 1.07%)','Backbone of ¹³C NMR, IR, and MS M+1 ratio','CO rotational lines probe cold molecular clouds'],
  [7,'N','Nitrogen',2,15,'nonmetal',14.007,14.534,'Optical','[N II] 658.4 nm, N I 410 nm',[500.5,654.8,658.4],'¹⁴N (I=1), ¹⁵N (I=1/2)','Nitrogen Rule in MS; N–H/C≡N IR bands','[N II] nebular line diagnoses AGN vs. H II regions'],
  [8,'O','Oxygen',2,16,'nonmetal',15.999,13.618,'Optical','[O III] 500.7 nm, [O II] 372.7 nm',[372.7,495.9,500.7,630.0,777.4],'¹⁷O (I=5/2, 0.04%)','C=O/O–H IR; ¹⁸O isotope shift & mass defect','Most abundant metal; [O III] glows green in nebulae'],
  [9,'F','Fluorine',2,17,'halogen',18.998,17.423,'Optical','F I 685.6 nm, F II 384.7 nm',[384.7,623.9,685.6,739.9],'¹⁹F (I=1/2, 100%)','Huge ¹⁹F NMR window; C–F IR 1000–1400 cm⁻¹','Very high χ₁; rare trace element in AGB stars'],
  [10,'Ne','Neon',2,18,'noble-gas',20.18,21.565,'Optical','[Ne III] 386.9 nm, Ne I 640.2 nm',[540.1,585.2,614.3,640.2],'²¹Ne (I=3/2, 0.27%)','Bright orange-red discharge; ICP calibration','Mid-IR [Ne II] 12.8 μm probes obscured starbursts'],
  [11,'Na','Sodium',3,1,'alkali',22.99,5.139,'Optical','Na I D 589.0 / 589.6 nm',[568.8,589.0,589.6],'²³Na (I=3/2, 100%)','ESI [M+Na]⁺ (+22.99 Da); yellow flame D-line','Classic ISM absorption doublet & exoplanet probe'],
  [12,'Mg','Magnesium',3,2,'alkaline',24.305,7.646,'UV','Mg II h&k 279.6 / 280.3 nm, Mg I b',[279.6,280.3,285.2,516.7,518.4],'²⁵Mg (I=5/2)','Organomagnesium NMR; UV/ICP atomic lines','Mg I b triplet traces gravity in cool stars'],
  [13,'Al','Aluminum',3,13,'metal',26.982,5.986,'UV','Al I 394.4 / 396.2 nm',[308.2,309.3,394.4,396.2],'²⁷Al (I=5/2, 100%)','Quadrupolar ²⁷Al NMR for Lewis acid/zeolites','Weakly ionized Al I lines in solar photosphere'],
  [14,'Si','Silicon',3,14,'metalloid',28.085,8.152,'UV','Si IV 139.4 nm, Si II 634.7 nm',[251.6,288.2,412.8,634.7],'²⁹Si (I=1/2, 4.7%)','Silanes/TMS δ = 0 ppm; M+2 3.1% MS boost','SiO masers & 9.7 μm silicate dust IR feature'],
  [15,'P','Phosphorus',3,15,'nonmetal',30.974,10.487,'UV','P I 213.6 / 253.6 nm',[213.6,253.6,255.3],'³¹P (I=1/2, 100%)','Gold-standard ³¹P NMR; P=O IR ~1250 cm⁻¹','Traces phosphorus enrichment in planetary nebulae'],
  [16,'S','Sulfur',3,16,'nonmetal',32.06,10.36,'Optical','[S II] 671.6 / 673.1 nm',[469.4,671.6,673.1],'³³S (I=3/2, 0.75%)','³⁴S 4.25% creates M+2 peak in MS','[S II] doublet ratio measures nebula electron density'],
  [17,'Cl','Chlorine',3,17,'halogen',35.45,12.968,'Optical','Cl I 725.7 nm, Cl II 479.5 nm',[479.5,481.0,725.7],'³⁵Cl/³⁷Cl (I=3/2)','Iconic 3:1 M:M+2 MS ratio; C–Cl IR ~700 cm⁻¹','HCl rotational lines in dense molecular clouds'],
  [18,'Ar','Argon',3,18,'noble-gas',39.948,15.76,'Optical','[Ar III] 713.6 nm, Ar I 696.5 nm',[415.9,696.5,713.6,763.5],'None (I=0)','ICP-MS plasma gas; calibration hollow lamps','[Ar III] nebular abundance & α-element tracer'],
  [19,'K','Potassium',4,1,'alkali',39.098,4.341,'Optical','K I 766.5 / 769.9 nm',[404.4,766.5,769.9],'³⁹K (I=3/2)','ESI [M+K]⁺ (+38.96 Da); violet flame line','K I 769.9 nm probes exoplanet upper atmospheres'],
  [20,'Ca','Calcium',4,2,'alkaline',40.078,6.113,'Optical','Ca II H&K 396.8 / 393.4 nm',[393.4,396.8,422.7,854.2],'⁴³Ca (I=7/2, 0.14%)','Atomic absorption Ca 422.7 nm; hard-water test','Strongest lines in G/K stars; chromosphere tracer'],
  [21,'Sc','Scandium',4,3,'transition',44.956,6.561,'Optical','Sc II 361.4 / 424.7 nm',[361.4,391.2,424.7],'⁴⁵Sc (I=7/2, 100%)','Broad ⁴⁵Sc NMR; ICP trace calibration','Sensitive to log g surface gravity in F/G stars'],
  [22,'Ti','Titanium',4,4,'transition',47.867,6.828,'Optical','Ti I 498.2 nm, TiO bands',[334.9,363.5,453.3,498.2],'⁴⁷Ti/⁴⁹Ti (low %)','d⁰/d¹ complex UV-Vis colors; ICP lines','TiO molecular bands dominate cool M-dwarf spectra'],
  [23,'V','Vanadium',4,5,'transition',50.942,6.746,'Optical','V I 437.9 nm, VO bands',[318.5,411.2,437.9],'⁵¹V (I=7/2, 99.8%)','Sharp ⁵¹V NMR across oxidation states V(V)','VO bands mark very cool M/L dwarfs'],
  [24,'Cr','Chromium',4,6,'transition',51.996,6.767,'Optical','Cr I 425.4 / 520.8 nm',[357.9,425.4,427.5,520.8],'⁵³Cr (I=3/2, 9.5%)','d–d ligand-field UV-Vis colors (ruby/emerald)','Iron-peak metallicity tracer in stellar spectra'],
  [25,'Mn','Manganese',4,7,'transition',54.938,7.434,'Optical','Mn I 403.1 nm triplet',[257.6,403.1,403.3,475.4],'⁵⁵Mn (I=5/2, 100%)','EPR 6-line hyperfine sextet for Mn²⁺','Hyperfine structure requires correction in abundances'],
  [26,'Fe','Iron',4,8,'transition',55.845,7.902,'Optical','Fe I 438.4 / 526.9 nm, Fe Kα 6.4 keV',[371.9,438.4,526.9,532.8],'⁵⁷Fe (I=1/2, 2.2%)','Mössbauer ⁵⁷Fe spectroscopy; MLCT UV-Vis','Primary cosmic metallicity [Fe/H] & X-ray Kα clock'],
  [27,'Co','Cobalt',4,9,'transition',58.933,7.881,'Optical','Co I 345.4 / 352.9 nm',[228.6,340.5,345.4,352.9],'⁵⁹Co (I=7/2, 100%)','Wide-range ⁵⁹Co NMR chemical shifts','⁵⁶Co γ-ray decay powers Type Ia supernovae'],
  [28,'Ni','Nickel',4,10,'transition',58.693,7.64,'Optical','Ni I 341.5 / 352.5 nm',[231.6,341.5,352.5,361.9],'⁶¹Ni (I=3/2, 1.1%)','d⁸ square-planar vs tetrahedral UV-Vis','Core-collapse & Type Ia Ni/Fe nucleosynthesis'],
  [29,'Cu','Copper',4,11,'transition',63.546,7.726,'Optical','Cu I 324.8 / 510.6 nm',[324.8,327.4,510.6,521.8],'⁶³Cu/⁶⁵Cu (I=3/2)','Blue-green flame; Cu²⁺ EPR & d–d band','Copper lines trace s-process vs. SN II yields'],
  [30,'Zn','Zinc',4,12,'transition',65.38,9.394,'UV','Zn I 213.9 nm, Zn II 202.6 nm',[202.6,206.2,213.9,481.1],'⁶⁷Zn (I=5/2, 4.1%)','d¹⁰ colorless; sharp AAS line at 213.9 nm','Un-depleted ISM metallicity proxy (volatile)'],
  [31,'Ga','Gallium',4,13,'metal',69.723,5.999,'Optical','Ga I 403.3 / 417.2 nm',[287.4,294.4,403.3,417.2],'⁶⁹Ga/⁷¹Ga (I=3/2)','ICP/AAS violet doublet; GaN UV emission','Weak-s-process element in halo stars'],
  [32,'Ge','Germanium',4,14,'metalloid',72.63,7.9,'UV','Ge I 265.1 / 303.9 nm',[265.1,275.5,303.9],'⁷³Ge (I=9/2, 7.8%)','IR detector optics (2–14 μm window)','Rare UV trace element in metal-poor stars'],
  [33,'As','Arsenic',4,15,'metalloid',74.922,9.789,'UV','As I 193.7 / 228.8 nm',[189.0,193.7,228.8,235.0],'⁷⁵As (I=3/2, 100%)','Hydride-generation AAS toxic trace assay','s/r-process transition element in HST UV'],
  [34,'Se','Selenium',4,16,'nonmetal',78.971,9.752,'UV','Se I 196.0 / 204.0 nm',[196.0,204.0,206.3],'⁷⁷Se (I=1/2, 7.6%)','Sensitive ⁷⁷Se NMR; 6-isotope MS cluster','Detected in planetary nebulae via near-IR [Se III]'],
  [35,'Br','Bromine',4,17,'halogen',79.904,11.814,'Optical','Br I 447.8 / 827.2 nm',[447.8,470.5,478.6],'⁷⁹Br/⁸¹Br (I=3/2)','Iconic 1:1 M:M+2 MS doublet; C–Br IR','Rare n-capture halogen measured in nebulae'],
  [36,'Kr','Krypton',4,18,'noble-gas',83.798,14.0,'Optical','Kr I 587.1 / 760.2 nm',[431.9,557.0,587.1,760.2],'⁸³Kr (I=9/2, 11.5%)','Metrology wavelength standard; noble lamp','Near-IR [Kr III] 2.20 μm traces s-process'],
  [37,'Rb','Rubidium',5,1,'alkali',85.468,4.177,'Optical','Rb I 780.0 / 794.8 nm',[420.2,780.0,794.8],'⁸⁷Rb (I=3/2)','Laser cooling D1/D2 lines; violet-red flame','AGB star s-process thermometer (Rb/Zr ratio)'],
  [38,'Sr','Strontium',5,2,'alkaline',87.62,5.695,'Optical','Sr II 407.8 / 421.6 nm',[407.8,421.6,460.7],'⁸⁷Sr (I=9/2, 7%)','Crimson flame; optical lattice atomic clocks','Classic s-process tracer in kilonovae & giants'],
  [39,'Y','Yttrium',5,3,'transition',88.906,6.217,'Optical','Y II 371.0 / 437.5 nm',[360.1,371.0,437.5],'⁸⁹Y (I=1/2, 100%)','Clean spin-1/2 ⁸⁹Y NMR; YAG laser host','First-peak s-process abundance anchor'],
  [40,'Zr','Zirconium',5,4,'transition',91.224,6.634,'Optical','Zr II 339.2 / 343.8 nm',[339.2,343.8,468.8],'⁹¹Zr (I=5/2, 11.2%)','Refractory ICP standard; ZrO bands','ZrO molecular bands define S-type AGB stars'],
  [41,'Nb','Niobium',5,5,'transition',92.906,6.759,'Optical','Nb II 309.4 / 405.9 nm',[309.4,316.3,405.9],'⁹³Nb (I=9/2, 100%)','Low-sensitivity ⁹³Nb NMR; ICP lines','Weak s-process element in chemically peculiar stars'],
  [42,'Mo','Molybdenum',5,6,'transition',95.95,7.092,'Optical','Mo I 379.8 / 386.4 nm',[202.0,379.8,386.4,390.3],'⁹⁵Mo (I=5/2, 15.9%)','⁷-isotope wide MS envelope; Mo X-ray Kα','Traces mixed s- and r-process nucleosynthesis'],
  [43,'Tc','Technetium',5,7,'transition',98,7.28,'Optical','Tc I 423.8 / 426.2 / 429.7 nm',[403.2,423.8,426.2,429.7],'⁹⁹Tc (I=9/2, rad.)','Radioactive radiopharmaceutical ⁹⁹Tc NMR','Discovery proved active nucleosynthesis in AGB stars!'],
  [44,'Ru','Ruthenium',5,8,'transition',101.07,7.361,'Optical','Ru I 349.9 / 372.8 nm',[240.3,349.9,372.8],'⁹⁹Ru/¹⁰¹Ru','MLCT dyes (solar cells); wide MS cluster','r-process peak probe in metal-poor stars'],
  [45,'Rh','Rhodium',5,9,'transition',102.91,7.459,'Optical','Rh I 343.5 / 369.2 nm',[343.5,369.2,437.5],'¹⁰³Rh (I=1/2, 100%)','Clean catalyst ¹⁰³Rh NMR; monoisotopic MS','Rare r-process abundance in solar spectrum'],
  [46,'Pd','Palladium',5,10,'transition',106.42,8.337,'Optical','Pd I 340.5 / 363.5 nm',[244.8,340.5,363.5],'¹⁰⁵Pd (I=5/2)','6-isotope MS pattern; ICP catalysis assay','Tracks rapid neutron capture in old stars'],
  [47,'Ag','Silver',5,11,'transition',107.87,7.576,'UV','Ag I 328.1 / 338.3 nm',[328.1,338.3,520.9],'¹⁰⁷Ag/¹⁰⁹Ag (I=1/2)','Nearly 1:1 107/109 MS doublet; SERS metal','Solar/halo r-process diagnostic line at 328 nm'],
  [48,'Cd','Cadmium',5,12,'transition',112.41,8.994,'UV','Cd I 228.8 / 508.6 nm',[214.4,228.8,480.0,508.6],'¹¹³Cd (I=1/2, 12.2%)','CdSe quantum dots; 8-isotope MS envelope','Ultra-trace UV line in stellar atmospheres'],
  [49,'In','Indium',5,13,'metal',114.82,5.786,'Optical','In I 410.2 / 451.1 nm',[303.9,325.6,410.2,451.1],'¹¹⁵In (I=9/2)','Indigo flame line; ITO transparent electrode','Rare n-capture line at 451.1 nm'],
  [50,'Sn','Tin',5,14,'metal',118.71,7.344,'UV','Sn I 284.0 / 317.5 nm',[242.9,284.0,303.4,317.5],'¹¹⁹Sn (I=1/2, 8.6%)','10-isotope MS fingerprint; ¹¹⁹Sn Mössbauer','Detects heavy s-process in planetary nebulae'],
  [51,'Sb','Antimony',5,15,'metalloid',121.76,8.608,'UV','Sb I 217.6 / 231.1 nm',[206.8,217.6,231.1,259.8],'¹²¹Sb (I=5/2)','Two-isotope 57:43 MS ratio; ICP lines','Scarce s/r-process line in HST UV spectra'],
  [52,'Te','Tellurium',5,16,'metalloid',127.6,9.01,'UV','Te I 214.3 / 225.9 nm',[214.3,225.9,238.6],'¹²⁵Te (I=1/2, 7.1%)','Diagnostic ¹²⁵Te NMR; 8-isotope MS cluster','Kilonova r-process lanthanide/Te tracer'],
  [53,'I','Iodine',5,17,'halogen',126.9,10.451,'Optical','I₂ visible bands 500–620 nm',[206.2,511.9,546.1],'¹²⁷I (I=5/2, 100%)','Vibronic I₂ spectrum; sharp m/z 127 MS peak','Molecular I₂ calibration cell for exoplanet RV!'],
  [54,'Xe','Xenon',5,18,'noble-gas',131.29,12.13,'Optical','Xe I 467.1 / 823.2 nm',[450.1,467.1,823.2],'¹²⁹Xe (I=1/2, 26%)','Hyperpolarized ¹²⁹Xe MRI/NMR probe','Trace cosmic r-process noble gas in meteorites'],
  [55,'Cs','Cesium',6,1,'alkali',132.91,3.894,'Optical','Cs I 852.1 / 455.5 nm',[455.5,459.3,852.1,894.3],'¹³³Cs (I=7/2, 100%)','Lowest-χ₁ stable element; SI second (9.19 GHz)','Neutral Cs I 852 nm marks cool brown dwarfs'],
  [56,'Ba','Barium',6,2,'alkaline',137.33,5.212,'Optical','Ba II 455.4 / 493.4 nm',[455.4,493.4,553.5,614.2],'¹³⁷Ba (I=3/2)','Green flame; ICP emission calibration','Primary heavy s-process tracer in Ba stars'],
  [57,'La','Lanthanum',9,4,'lanthanide',138.91,5.577,'Optical','La II 398.9 / 408.7 nm',[379.5,398.9,408.7,412.3],'¹³⁹La (I=7/2, 99.9%)','f⁰ reference ion; diamagnetic NMR standard','Second-peak s-process anchor (Ba–La–Ce)'],
  [58,'Ce','Cerium',9,5,'lanthanide',140.12,5.539,'Optical','Ce II 413.8 / 418.7 nm',[395.3,413.8,418.7],'None (I=0)','Strong f–d UV absorption; Ce⁴⁺ redox probe','Strong Ce II lines probe AGB dredge-up'],
  [59,'Pr','Praseodymium',9,6,'lanthanide',140.91,5.473,'Optical','Pr II 417.9 / 422.3 nm',[390.8,417.9,422.3],'¹⁴¹Pr (I=5/2, 100%)','Narrow green f–f bands; NMR shift reagent','Rare-earth abundance tracer in Ap stars'],
  [60,'Nd','Neodymium',9,7,'lanthanide',144.24,5.525,'Optical','Nd II 401.2 / 406.1 nm',[401.2,406.1,430.4],'¹⁴³Nd/¹⁴⁵Nd','Nd:YAG laser at 1064 nm; sharp f–f bands','Mixed s/r-process tracer in halo stars'],
  [61,'Pm','Promethium',9,8,'lanthanide',145,5.582,'Optical','Pm II 391.0 / 399.9 nm',[389.2,391.0,399.9],'Radioactive','Unstable (no stable isotope); laboratory arc lines','Reported transiently in Przybylski’s star'],
  [62,'Sm','Samarium',9,9,'lanthanide',150.36,5.644,'Optical','Sm II 359.3 / 442.4 nm',[359.3,429.7,442.4],'¹⁴⁷Sm/¹⁴⁹Sm','Sm²⁺/Sm³⁺ red luminescence','Pure r-process fraction probe (Eu/Sm ratio)'],
  [63,'Eu','Europium',9,10,'lanthanide',151.96,5.67,'Optical','Eu II 412.9 / 420.5 nm',[381.9,393.0,412.9,420.5],'¹⁵¹Eu/¹⁵³Eu','Bright red f–f emission; chiral shift reagent','Gold-standard r-process tracer ([Eu/Fe])'],
  [64,'Gd','Gadolinium',9,11,'lanthanide',157.25,6.15,'UV','Gd II 342.2 / 376.8 nm',[336.2,342.2,376.8],'¹⁵⁵Gd/¹⁵⁷Gd','MRI paramagnetic T₁ relaxation agent','Heavy rare-earth line in chemically peculiar stars'],
  [65,'Tb','Terbium',9,12,'lanthanide',158.93,5.864,'UV','Tb II 350.9 / 384.9 nm',[350.9,367.6,384.9],'¹⁵⁹Tb (I=3/2, 100%)','Green ⁵D₄→⁷F₅ luminescence (545 nm)','r-process lanthanide in neutron-star mergers'],
  [66,'Dy','Dysprosium',9,13,'lanthanide',162.5,5.939,'UV','Dy II 353.2 / 421.2 nm',[353.2,364.5,421.2],'¹⁶¹Dy/¹⁶³Dy','High-magnetic-moment f-ion spectroscopy','Strong optical lines in metal-poor r-II stars'],
  [67,'Ho','Holmium',9,14,'lanthanide',164.93,6.022,'UV','Ho II 345.6 / 389.1 nm',[339.9,345.6,389.1],'¹⁶⁵Ho (I=7/2, 100%)','UV-Vis wavelength calibration glass filter','Heavy r-process rare-earth tracer'],
  [68,'Er','Erbium',9,15,'lanthanide',167.26,6.108,'IR / Radio','Er³⁺ 1530 nm telecom transition',[337.3,369.3,390.6],'¹⁶⁷Er (I=7/2)','Fiber amplifier C-band (1530–1565 nm)','Heavy lanthanide in r-process enhanced stars'],
  [69,'Tm','Thulium',9,16,'lanthanide',168.93,6.184,'UV','Tm II 313.1 / 346.2 nm',[313.1,346.2,384.8],'¹⁶⁹Tm (I=1/2, 100%)','Near-IR ~2 μm laser emission','Rare r-process tracer in halo giants'],
  [70,'Yb','Ytterbium',9,17,'lanthanide',173.05,6.254,'UV','Yb II 328.9 / 369.4 nm',[328.9,369.4,398.8],'¹⁷¹Yb (I=1/2)','Ultra-precise optical clock (578 nm)','Traces heavy neutron-capture plateau'],
  [71,'Lu','Lutetium',9,18,'lanthanide',174.97,5.426,'UV','Lu II 261.5 / 291.1 nm',[261.5,291.1,350.7],'¹⁷⁵Lu (I=7/2)','End of lanthanide series; f¹⁴ reference','Cosmochronology via ¹⁷⁶Lu/¹⁷⁶Hf'],
  [72,'Hf','Hafnium',6,4,'transition',178.49,6.825,'UV','Hf II 264.1 / 282.0 nm',[264.1,282.0,307.3],'¹⁷⁷Hf/¹⁷⁹Hf','ICP refractory standard; high-κ oxides','Solar/stellar s/r-process tracer'],
  [73,'Ta','Tantalum',6,5,'transition',180.95,7.55,'UV','Ta II 240.1 / 263.6 nm',[240.1,263.6,271.5],'¹⁸¹Ta (I=7/2)','Very broad quadrupolar NMR; ICP lines','Extremely scarce solar photospheric line'],
  [74,'W','Tungsten',6,6,'transition',183.84,7.864,'UV','W I 400.9 / W II 207.9 nm',[207.9,224.9,400.9],'¹⁸³W (I=1/2, 14.3%)','X-ray tube anode target (Kα ~59 keV)','Fusion-plasma impurity & scarce r-process line'],
  [75,'Re','Rhenium',6,7,'transition',186.21,7.833,'UV','Re I 346.0 / Re II 227.5 nm',[227.5,346.0,488.9],'¹⁸⁵Re/¹⁸⁷Re','High-frequency organometallic ICP lines','¹⁸⁷Re/¹⁸⁷Os galactic nucleochronometer'],
  [76,'Os','Osmium',6,8,'transition',190.23,8.438,'UV','Os I 290.9 / 305.9 nm',[225.6,290.9,305.9],'¹⁸⁷Os/¹⁸⁹Os','Heavy transition metal cluster MS','Third-peak r-process element (Os–Ir–Pt)'],
  [77,'Ir','Iridium',6,9,'transition',192.22,8.967,'UV','Ir I 254.4 / 322.1 nm',[224.3,254.4,322.1],'¹⁹¹Ir/¹⁹³Ir','Phosphorescent OLED complexes; K-Pg clay tracer','Third-peak r-process benchmark line'],
  [78,'Pt','Platinum',6,10,'transition',195.08,8.959,'UV','Pt I 265.9 / 306.5 nm',[214.4,265.9,306.5],'¹⁹⁵Pt (I=1/2, 33.8%)','Important ¹⁹⁵Pt NMR for cisplatin complexes','High-mass r-process peak in HgMn/r-II stars'],
  [79,'Au','Gold',6,11,'transition',196.97,9.226,'UV','Au I 242.8 / 267.6 nm',[242.8,267.6,312.3],'¹⁹⁷Au (I=3/2, 100%)','Surface plasmon resonance ~520 nm (nanoparticles)','Detected via HST UV in Ap/HgMn stars'],
  [80,'Hg','Mercury',6,12,'transition',200.59,10.438,'UV','Hg I 253.7 / 435.8 / 546.1 nm',[253.7,365.0,435.8,546.1],'¹⁹⁹Hg (I=1/2, 16.9%)','Spectrograph calibration lamp; sharp ¹⁹⁹Hg NMR','Huge overabundances in HgMn stars (Hg II 398 nm)'],
  [81,'Tl','Thallium',6,13,'metal',204.38,6.108,'Optical','Tl I 535.0 / 377.6 nm',[276.8,377.6,535.0],'²⁰⁵Tl (I=1/2, 70.5%)','Iconic emerald-green emission line 535 nm','Scarce UV trace element'],
  [82,'Pb','Lead',6,14,'metal',207.2,7.417,'UV','Pb I 283.3 / 405.8 nm',[220.4,283.3,368.3,405.8],'²⁰⁷Pb (I=1/2, 22.1%)','Sensitive ²⁰⁷Pb NMR; radiogenic MS ratios','End-point of s-process & U/Th decay chains'],
  [83,'Bi','Bismuth',6,15,'metal',208.98,7.286,'UV','Bi I 223.1 / 306.8 nm',[223.1,289.8,306.8],'²⁰⁹Bi (I=9/2, 100%)','Monoisotopic MS peak; ICP trace line','Highest nearly stable element; HgMn/r-process'],
  [84,'Po','Polonium',6,16,'metalloid',209,8.414,'UV','Po I 245.0 / 255.8 nm',[245.0,255.8,300.3],'Radioactive','Alpha-decay spectroscopy; rare arc UV lines','Short-lived; absent in normal stellar spectra'],
  [85,'At','Astatine',6,17,'halogen',210,9.318,'Nuclear / Theory','At I 216.2 / 224.4 nm (laser)',[216.2,224.4],'Radioactive','Laser resonance ionization spectroscopy (ISOLDE)','Too short-lived for astrophysical detection'],
  [86,'Rn','Radon',6,18,'noble-gas',222,10.748,'Nuclear / Theory','Rn I 178.6 / 435.0 nm',[435.0,705.5],'Radioactive','Alpha/gamma decay assay of trace gas','Absent in stable stellar spectra'],
  [87,'Fr','Francium',7,1,'alkali',223,4.073,'Optical','Fr I D1 817 nm / D2 718 nm',[718.0,817.0],'Radioactive','Parity-violation laser trap spectroscopy','Unobserved astronomically (t₁/₂ = 22 min)'],
  [88,'Ra','Radium',7,2,'alkaline',226,5.278,'Optical','Ra I 482.6 / Ra II 381.4 nm',[381.4,468.2,482.6],'Radioactive','Narrow-line ion-trap optical spectroscopy','Short-lived U-chain daughter'],
  [89,'Ac','Actinium',10,4,'actinide',227,5.38,'UV','Ac II 356.5 / 408.8 nm',[356.5,408.8,417.9],'Radioactive','Laser ionization & relativistic QED checks','Short-lived; unobserved in stars'],
  [90,'Th','Thorium',10,5,'actinide',232.04,6.307,'Optical','Th II 401.9 nm (hollow lamp)',[374.1,401.9,438.2],'Radioactive','Primary exoplanet-RV ThAr calibration lamp!','Th/Eu cosmochronometer dates oldest stars (t₁/₂=14 Gyr)'],
  [91,'Pa','Protactinium',10,6,'actinide',231.04,5.89,'UV','Pa II 395.8 / 402.0 nm',[395.8,402.0],'Radioactive','Relativistic f-electron spectroscopy','Unobserved in stable photospheres'],
  [92,'U','Uranium',10,7,'actinide',238.03,6.194,'Optical','U II 385.9 / 409.0 nm',[367.0,385.9,409.0],'Radioactive','Yellow-green UO₂²⁺ fluorescence; ICP-MS','U/Th cosmochronometer (U II 385.9 nm in halo stars)'],
  [93,'Np','Neptunium',10,8,'actinide',237,6.266,'UV','Np I 382.9 nm (lab)',[382.9],'Radioactive','Actinide 5f–5f UV-Vis absorption','Synthetic / trace transient in r-process'],
  [94,'Pu','Plutonium',10,9,'actinide',244,6.026,'UV','Pu I 420.6 nm (lab)',[420.6],'Radioactive','Complex 5f optical bands; α/γ assay','²⁴⁴Pu detected in deep-sea crust from ancient SN'],
  [95,'Am','Americium',10,10,'actinide',243,5.974,'UV','Am I 283.2 / 466.3 nm',[283.2,466.3],'Radioactive','Sharp Am³⁺ luminescence; γ 59.5 keV line','Trace r-process product (too short-lived now)'],
  [96,'Cm','Curium',10,11,'actinide',247,5.991,'Optical','Cm³⁺ ~600 nm fluorescence',[396.4,598.0],'Radioactive','Time-resolved laser fluorescence (TRLFS)','Ancient solar-system ²⁴⁷Cm decay tracer'],
  [97,'Bk','Berkelium',10,12,'actinide',247,6.198,'Nuclear / Theory','5f–6d lab resonance lines',[],'Radioactive','Laser/X-ray fluorescence in microgram labs','Synthetic; no optical astronomical detection'],
  [98,'Cf','Californium',10,13,'actinide',251,6.282,'Nuclear / Theory','Cf I lab arc / nuclear fission γ',[],'Radioactive','Neutron/fission spectroscopy','Proposed transient light-curve test (²⁵⁴Cf)'],
  [99,'Es','Einsteinium',10,14,'actinide',252,6.368,'Nuclear / Theory','Es I/II lab arc lines',[],'Radioactive','Trace X-ray absorption & emission','Synthetic; unobserved astronomically'],
  [100,'Fm','Fermium',10,15,'actinide',257,6.5,'Nuclear / Theory','Laser resonance (atom-at-a-time)',[],'Radioactive','In-gas-jet laser spectroscopy','Synthetic; short-lived'],
  [101,'Md','Mendelevium',10,16,'actinide',258,6.58,'Nuclear / Theory','Predicted optical ~400–500 nm',[],'Radioactive','α-decay / single-atom chemistry','Synthetic; theoretical atomic spectra'],
  [102,'No','Nobelium',10,17,'actinide',259,6.626,'Nuclear / Theory','No I 333.8 nm (laser)',[333.8],'Radioactive','First laser-spectroscopy heavy actinide (>Z=100)','Synthetic; relativistic QED benchmark'],
  [103,'Lr','Lawrencium',10,18,'actinide',266,4.96,'Nuclear / Theory','Low χ₁ measured (~4.96 eV)',[],'Radioactive','Relativistic 7p₁/₂ ground state','Synthetic; no stellar lines'],
  [104,'Rf','Rutherfordium',7,4,'transition',267,6.0,'Nuclear / Theory','Theoretical UV / α-decay',[],'Radioactive','α-decay & rapid chemistry only','Synthetic superheavy element'],
  [105,'Db','Dubnium',7,5,'transition',268,6.8,'Nuclear / Theory','Theoretical UV / α-decay',[],'Radioactive','Nuclear decay chains (t₁/₂ ~ s–h)','Synthetic superheavy element'],
  [106,'Sg','Seaborgium',7,6,'transition',269,7.8,'Nuclear / Theory','Theoretical UV / α-decay',[],'Radioactive','Volatility/carbonyl chemistry & α-decay','Synthetic superheavy element'],
  [107,'Bh','Bohrium',7,7,'transition',270,7.7,'Nuclear / Theory','Theoretical UV / α-decay',[],'Radioactive','α-decay spectroscopy','Synthetic superheavy element'],
  [108,'Hs','Hassium',7,8,'transition',277,7.6,'Nuclear / Theory','Theoretical UV / α-decay',[],'Radioactive','HsO₄ gas-phase chemistry & α-decay','Synthetic superheavy element'],
  [109,'Mt','Meitnerium',7,9,'transition',278,8.3,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Relativistic atomic calculations','Synthetic superheavy element'],
  [110,'Ds','Darmstadtium',7,10,'transition',281,9.6,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Nuclear decay spectroscopy','Synthetic superheavy element'],
  [111,'Rg','Roentgenium',7,11,'transition',282,10.6,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Predicted relativistic blue/UV lines','Synthetic superheavy element'],
  [112,'Cn','Copernicium',7,12,'transition',285,11.97,'Nuclear / Theory','Theoretical (relativistic 6d)',[],'Radioactive','Adsorption thermochromatography','Synthetic superheavy element'],
  [113,'Nh','Nihonium',7,13,'metal',286,7.306,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Predicted relativistic p-block behavior','Synthetic superheavy element'],
  [114,'Fl','Flerovium',7,14,'metal',289,8.539,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Closed-shell relativistic stability study','Synthetic superheavy element'],
  [115,'Mc','Moscovium',7,15,'metal',290,5.58,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','α-decay chain identification','Synthetic superheavy element'],
  [116,'Lv','Livermorium',7,16,'metal',293,6.8,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','α-decay spectroscopy','Synthetic superheavy element'],
  [117,'Ts','Tennessine',7,17,'halogen',294,7.7,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Predicted metalloid-like halogen','Synthetic superheavy element'],
  [118,'Og','Oganesson',7,18,'noble-gas',294,8.914,'Nuclear / Theory','Theoretical / α-decay',[],'Radioactive','Predicted relativistic electron gas / solid','Synthetic superheavy element'],
];

export const PERIODIC_ELEMENTS: ElementSpectroscopy[] = RAW_ELEMENTS.map(
  ([z, symbol, name, row, col, category, mass, ieEv, primaryBand, diagLine, linesNm, nmrIsotope, chemNote, astroNote]) => ({
    z,
    symbol,
    name,
    row,
    col,
    category,
    mass,
    ieEv,
    primaryBand,
    diagLine,
    linesNm,
    nmrIsotope,
    chemNote,
    astroNote,
  }),
);
