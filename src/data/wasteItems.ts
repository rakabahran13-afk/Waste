export type BinId = 'recycle' | 'compost' | 'ewaste' | 'landfill';

export type ShiftId = 'campus' | 'wishcycling' | 'circular';

export interface BinConfig {
  id: BinId;
  keyShortcut: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  accentHex: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  ringClass: string;
}

export interface PrepSpec {
  actionLabel: string;
  preppedName: string;
  explanation: string;
  bonusPoints: number;
}

export interface WasteItem {
  id: string;
  name: string;
  material: string;
  resinOrCode: string;
  correctBin: BinId;
  shifts: ShiftId[];
  co2eSavedKg: number;
  points: number;
  scienceFact: string;
  commonMyth: string;
  prep?: PrepSpec;
  illustrationKey:
    | 'soda_can'
    | 'pet_bottle'
    | 'glass_bottle'
    | 'cardboard_box'
    | 'apple_core'
    | 'coffee_grounds'
    | 'chip_bag'
    | 'styrofoam'
    | 'pizza_box'
    | 'receipt'
    | 'coffee_cup'
    | 'black_plastic'
    | 'plastic_bag'
    | 'ceramic_mug'
    | 'pb_jar'
    | 'power_bank'
    | 'smartphone'
    | 'cfl_bulb'
    | 'half_can'
    | 'spray_can'
    | 'milk_jug'
    | 'aluminum_foil'
    | 'banana_peel'
    | 'clothes_hanger';
}

export const BINS: BinConfig[] = [
  {
    id: 'recycle',
    keyShortcut: '1',
    label: 'Single-Stream Recycle',
    shortLabel: 'Recycle',
    subtitle: 'Clean metals, glass, paper & rigid plastics',
    accentHex: '#0284C7',
    bgClass: 'bg-sky-50 hover:bg-sky-100/80',
    borderClass: 'border-sky-300',
    textClass: 'text-sky-900',
    ringClass: 'focus-visible:ring-sky-500',
  },
  {
    id: 'compost',
    keyShortcut: '2',
    label: 'Organics & Compost',
    shortLabel: 'Compost',
    subtitle: 'Food scraps, plant matter & grease-soiled paper',
    accentHex: '#059669',
    bgClass: 'bg-emerald-50 hover:bg-emerald-100/80',
    borderClass: 'border-emerald-300',
    textClass: 'text-emerald-900',
    ringClass: 'focus-visible:ring-emerald-500',
  },
  {
    id: 'ewaste',
    keyShortcut: '3',
    label: 'E-Waste & Hazardous',
    shortLabel: 'E-Waste',
    subtitle: 'Batteries, electronics, bulbs & pressurized cans',
    accentHex: '#D97706',
    bgClass: 'bg-amber-50 hover:bg-amber-100/80',
    borderClass: 'border-amber-300',
    textClass: 'text-amber-900',
    ringClass: 'focus-visible:ring-amber-500',
  },
  {
    id: 'landfill',
    keyShortcut: '4',
    label: 'Residual Landfill',
    shortLabel: 'Landfill',
    subtitle: 'Mixed films, foam, ceramics & coated disposables',
    accentHex: '#475569',
    bgClass: 'bg-slate-100 hover:bg-slate-200/80',
    borderClass: 'border-slate-300',
    textClass: 'text-slate-900',
    ringClass: 'focus-visible:ring-slate-500',
  },
];

export const SHIFTS: {
  id: ShiftId;
  title: string;
  levelLabel: string;
  summary: string;
  itemCount: number;
  durationSec: number;
}[] = [
  {
    id: 'campus',
    title: 'Everyday Campus',
    levelLabel: 'Shift 01 · Foundations',
    summary: 'Master core sorting across metals, rigid plastics, organics, and non-recyclable films.',
    itemCount: 12,
    durationSec: 75,
  },
  {
    id: 'wishcycling',
    title: 'Wishcycling Traps',
    levelLabel: 'Shift 02 · Intermediate',
    summary: 'Spot hidden liners, optical-sorter blind spots, thermal coatings, and contamination hazards.',
    itemCount: 15,
    durationSec: 85,
  },
  {
    id: 'circular',
    title: 'Circular Rush',
    levelLabel: 'Shift 03 · Mastery',
    summary: 'Full MRF stream including lithium battery hazards, rare-earth electronics, and container prep.',
    itemCount: 18,
    durationSec: 95,
  },
];

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'soda_can',
    name: 'Empty Aluminum Can',
    material: 'Aluminum Alloy',
    resinOrCode: 'ALU 41',
    correctBin: 'recycle',
    shifts: ['campus', 'circular'],
    co2eSavedKg: 0.16,
    points: 100,
    scienceFact: 'Recycling aluminum uses 95% less energy than refining virgin bauxite ore and can repeat infinitely without losing strength.',
    commonMyth: 'Crushing cans flat is always better—actually, some optical sorters recognize 3D cans more easily when uncrushed.',
    illustrationKey: 'soda_can',
  },
  {
    id: 'pet_bottle',
    name: 'Clear Water Bottle',
    material: 'Polyethylene Terephthalate',
    resinOrCode: 'PET #1',
    correctBin: 'recycle',
    shifts: ['campus', 'wishcycling'],
    co2eSavedKg: 0.11,
    points: 100,
    scienceFact: 'PET #1 is melted into flakes to spin fleece fibers or remanufacture new food-grade bottles. Leave the cap screwed on so small caps do not fall through MRF screens.',
    commonMyth: 'All plastics with a chasing-arrows triangle are accepted curbside—only resin codes #1, #2, and #5 are widely recovered.',
    illustrationKey: 'pet_bottle',
  },
  {
    id: 'milk_jug',
    name: 'Rinsed HDPE Milk Jug',
    material: 'High-Density Polyethylene',
    resinOrCode: 'HDPE #2',
    correctBin: 'recycle',
    shifts: ['campus', 'circular'],
    co2eSavedKg: 0.14,
    points: 100,
    scienceFact: 'HDPE #2 has dense, unbranched polymer chains that withstand reprocessing into durable pipes, lumber, and detergent bottles.',
    commonMyth: 'Removing paper labels is mandatory—MRF hot-wash baths strip adhesive labels automatically.',
    illustrationKey: 'milk_jug',
  },
  {
    id: 'glass_bottle',
    name: 'Clear Glass Sauce Bottle',
    material: 'Soda-Lime Silica Glass',
    resinOrCode: 'GL 70',
    correctBin: 'recycle',
    shifts: ['campus', 'circular'],
    co2eSavedKg: 0.09,
    points: 100,
    scienceFact: 'Container glass melts at lower temperatures than raw sand, soda ash, and limestone, cutting furnace emissions by ~30%.',
    commonMyth: 'All glass types can mix together—window panes and Pyrex contain additives that ruin container glass batches.',
    illustrationKey: 'glass_bottle',
  },
  {
    id: 'cardboard_box',
    name: 'Flattened Shipping Box',
    material: 'Corrugated Kraft Fiber',
    resinOrCode: 'PAP 20',
    correctBin: 'recycle',
    shifts: ['campus', 'wishcycling'],
    co2eSavedKg: 0.42,
    points: 100,
    scienceFact: 'Corrugated cardboard fibers can be repulped 5 to 7 times before fibers shorten too much, saving ~17 trees per ton recovered.',
    commonMyth: 'Packing tape must be peeled off completely—hydropulpers screen out small tape strips during wet pulping.',
    illustrationKey: 'cardboard_box',
  },
  {
    id: 'apple_core',
    name: 'Apple Core & Scraps',
    material: 'Organic Biomass',
    resinOrCode: 'ORG',
    correctBin: 'compost',
    shifts: ['campus', 'circular'],
    co2eSavedKg: 0.18,
    points: 100,
    scienceFact: 'In anaerobic landfills, rotting food produces methane (28x more potent than CO2 over 100 years). Aerobic composting avoids methane and builds fertile soil.',
    commonMyth: 'Food scraps naturally break down cleanly in a landfill—compressed landfills lack oxygen, slowing decay and generating methane gas.',
    illustrationKey: 'apple_core',
  },
  {
    id: 'banana_peel',
    name: 'Banana Peel',
    material: 'Organic Biomass',
    resinOrCode: 'ORG',
    correctBin: 'compost',
    shifts: ['campus'],
    co2eSavedKg: 0.12,
    points: 100,
    scienceFact: 'Fruit peels add potassium and moisture to compost windrows, accelerating microbial decomposition into nutrient-rich humus.',
    commonMyth: 'Produce stickers break down in compost—always peel off plastic PLU stickers so microplastics do not enter soil.',
    illustrationKey: 'banana_peel',
  },
  {
    id: 'coffee_grounds',
    name: 'Coffee Grounds & Filter',
    material: 'Nitrogen-Rich Organics',
    resinOrCode: 'ORG',
    correctBin: 'compost',
    shifts: ['campus', 'wishcycling'],
    co2eSavedKg: 0.15,
    points: 100,
    scienceFact: 'Spent coffee grounds are a nitrogen-rich "green" compost input, while unbleached paper filters add carbon.',
    commonMyth: 'Coffee grounds are too acidic for compost—brewing washes out most acids, leaving near-neutral pH grounds.',
    illustrationKey: 'coffee_grounds',
  },
  {
    id: 'chip_bag',
    name: 'Foil-Lined Chip Bag',
    material: 'Multi-Layer Metallized Film',
    resinOrCode: 'OTHER #7',
    correctBin: 'landfill',
    shifts: ['campus', 'wishcycling', 'circular'],
    co2eSavedKg: 0.01,
    points: 110,
    scienceFact: 'Snack bags bond aluminum vapor and multiple plastic polymers together; MRF plants cannot chemically separate fused layers.',
    commonMyth: 'Shiny metallic inside means aluminum recycling—the foil layer is only nanometers thick and fused to polypropylene.',
    illustrationKey: 'chip_bag',
  },
  {
    id: 'styrofoam',
    name: 'Foam Takeout Clamshell',
    material: 'Expanded Polystyrene',
    resinOrCode: 'EPS #6',
    correctBin: 'landfill',
    shifts: ['campus', 'wishcycling'],
    co2eSavedKg: 0.01,
    points: 110,
    scienceFact: 'EPS foam is 95% air and crumbles easily into micro-beads on sorting screens, contaminating paper and plastic bales.',
    commonMyth: 'The #6 triangle means curbside bins accept it—almost no municipal MRF can economically densify food-soiled foam.',
    illustrationKey: 'styrofoam',
  },
  {
    id: 'pizza_box',
    name: 'Greasy Pizza Box Base',
    material: 'Oil-Soaked Cardboard',
    resinOrCode: 'SOILED PAP',
    correctBin: 'compost',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.25,
    points: 120,
    scienceFact: 'Cooking oil binds to cellulose fibers during paper repulping, causing weak spots and oil stains in recycled paper rolls. Greasy cardboard belongs in compost.',
    commonMyth: 'All cardboard goes in Recycle—tear off clean lids for recycling and compost the oil-soaked bottom.',
    illustrationKey: 'pizza_box',
  },
  {
    id: 'receipt',
    name: 'Thermal Store Receipt',
    material: 'BPA/BPS-Coated Paper',
    resinOrCode: 'COATED',
    correctBin: 'landfill',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.01,
    points: 120,
    scienceFact: 'Thermal paper is coated with chemical developers (BPA or BPS) that contaminate recycled paper pulp and cannot be safely composted.',
    commonMyth: 'Paper receipts are regular office paper—you can test thermal paper by scratching it with a fingernail; it turns dark.',
    illustrationKey: 'receipt',
  },
  {
    id: 'coffee_cup',
    name: 'Disposable Paper Coffee Cup',
    material: 'Paper + Polyethylene Liner',
    resinOrCode: 'COMPOSITE',
    correctBin: 'landfill',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.01,
    points: 120,
    scienceFact: 'Hot drink cups have a bonded interior plastic (PE) waterproofing film that prevents fibers from breaking down cleanly in standard paper mills.',
    commonMyth: 'It looks and feels like paper so it recycles like paper—only specialized cup-recovery mills can separate the plastic film.',
    illustrationKey: 'coffee_cup',
  },
  {
    id: 'black_plastic',
    name: 'Black Plastic Takeout Tray',
    material: 'Carbon-Black Dyed PP/PS',
    resinOrCode: 'BLACK #5/#6',
    correctBin: 'landfill',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.01,
    points: 120,
    scienceFact: 'MRFs use near-infrared (NIR) optical lasers to identify plastic resins. Carbon-black pigment absorbs the laser beam, making trays invisible to sorters.',
    commonMyth: 'Dark plastic trays sort just like clear tubs—optical scanners send black plastic straight to residual landfill.',
    illustrationKey: 'black_plastic',
  },
  {
    id: 'plastic_bag',
    name: 'Tangled Plastic Grocery Bag',
    material: 'Low-Density Polyethylene Film',
    resinOrCode: 'LDPE #4',
    correctBin: 'landfill',
    shifts: ['campus', 'wishcycling', 'circular'],
    co2eSavedKg: 0.02,
    points: 120,
    scienceFact: 'Thin plastic film wraps tightly around spinning MRF star-screens, forcing facilities to shut down belts twice daily for manual cutting.',
    commonMyth: 'Bagging recyclables inside a plastic bag helps workers—loose items only! Return clean film bags to grocery store drop-offs instead.',
    illustrationKey: 'plastic_bag',
  },
  {
    id: 'ceramic_mug',
    name: 'Broken Ceramic Mug',
    material: 'Kiln-Fired Clay Ceramic',
    resinOrCode: 'NON-GLASS',
    correctBin: 'landfill',
    shifts: ['wishcycling'],
    co2eSavedKg: 0.01,
    points: 120,
    scienceFact: 'Ceramics melt at much higher temperatures than soda-lime glass. Just one ceramic shard can create structural defects in thousands of recycled bottles.',
    commonMyth: 'Glass, Pyrex, and ceramic all melt down together—only food jars and beverage bottles belong in glass recycling.',
    illustrationKey: 'ceramic_mug',
  },
  {
    id: 'pb_jar',
    name: 'Unrinsed Peanut Butter Jar',
    material: 'Glass + Food Residue',
    resinOrCode: 'GL 70 (DIRTY)',
    correctBin: 'recycle',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.14,
    points: 130,
    scienceFact: 'Thick oils and food residue attract pests and contaminate whole paper bales inside single-stream trucks. A quick rinse makes glass 100% recoverable.',
    commonMyth: 'Recyclables have to be dishwasher-sterilized—just empty and give a quick swirl with leftover dishwater.',
    prep: {
      actionLabel: 'Rinse Residue',
      preppedName: 'Clean Glass Jar',
      explanation: 'Jar rinsed! Oil residue removed so it will not spoil adjacent paper fibers.',
      bonusPoints: 60,
    },
    illustrationKey: 'pb_jar',
  },
  {
    id: 'half_can',
    name: 'Half-Full Energy Drink Can',
    material: 'Aluminum + Liquid',
    resinOrCode: 'ALU (LIQUID)',
    correctBin: 'recycle',
    shifts: ['campus', 'wishcycling', 'circular'],
    co2eSavedKg: 0.16,
    points: 130,
    scienceFact: 'Trapped liquid spills onto cardboard and paper during truck compaction, turning salvageable fiber into soggy landfill waste.',
    commonMyth: 'Trucks drain cans automatically—always pour out liquids before dropping cans in the blue bin.',
    prep: {
      actionLabel: 'Empty Liquid',
      preppedName: 'Empty Aluminum Can',
      explanation: 'Liquid emptied! Dry aluminum moves cleanly through eddy-current magnetic sorters.',
      bonusPoints: 60,
    },
    illustrationKey: 'half_can',
  },
  {
    id: 'aluminum_foil',
    name: 'Dirty Cheese-Caked Foil',
    material: 'Contaminated Aluminum Foil',
    resinOrCode: 'ALU (SOILED)',
    correctBin: 'recycle',
    shifts: ['circular'],
    co2eSavedKg: 0.08,
    points: 130,
    scienceFact: 'Clean foil rolled into a tennis-ball size is captured by eddy-current sorters. Tiny or cheese-caked scraps fall through screens or burn in smelters.',
    commonMyth: 'Tiny foil wrappers get recycled individually—always wipe off food and ball clean foil together.',
    prep: {
      actionLabel: 'Wipe & Ball Foil',
      preppedName: 'Clean Foil Ball',
      explanation: 'Wiped and balled! Large enough for eddy-current sorters to eject into the aluminum stream.',
      bonusPoints: 60,
    },
    illustrationKey: 'aluminum_foil',
  },
  {
    id: 'power_bank',
    name: 'Swollen Lithium Power Bank',
    material: 'Lithium-Ion Battery Pack',
    resinOrCode: 'LI-ION',
    correctBin: 'ewaste',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.65,
    points: 150,
    scienceFact: 'Crushing lithium-ion batteries in collection trucks or MRF balers causes thermal runaway sparks, sparking over 300 recycling facility fires annually.',
    commonMyth: 'Dead batteries are inert metal—even discharged cells store enough energy to ignite when punctured.',
    illustrationKey: 'power_bank',
  },
  {
    id: 'smartphone',
    name: 'Cracked Old Smartphone',
    material: 'Gold, Copper & Rare Earths',
    resinOrCode: 'WEEE',
    correctBin: 'ewaste',
    shifts: ['campus', 'circular'],
    co2eSavedKg: 1.45,
    points: 150,
    scienceFact: 'One ton of circuit boards contains 40x to 800x more gold than mined ore, plus critical cobalt and neodymium recovered via certified e-waste smelters.',
    commonMyth: 'Tossing old phones in regular recycling recovers their metals—standard MRFs shatter screens and lose precious elements.',
    illustrationKey: 'smartphone',
  },
  {
    id: 'cfl_bulb',
    name: 'Burned-Out CFL Lightbulb',
    material: 'Glass + Mercury Vapor',
    resinOrCode: 'HAZARD',
    correctBin: 'ewaste',
    shifts: ['circular'],
    co2eSavedKg: 0.35,
    points: 140,
    scienceFact: 'Compact fluorescent bulbs contain small amounts of mercury vapor. Certified hardware/e-waste drop-offs capture the mercury safely before recycling the glass.',
    commonMyth: 'All glass bulbs go in the glass bottle bin—CFLs release toxic mercury dust if shattered in curbside trucks.',
    illustrationKey: 'cfl_bulb',
  },
  {
    id: 'spray_can',
    name: 'Pressurized Paint Aerosol',
    material: 'Steel + Solvents/Propellant',
    resinOrCode: 'HHW',
    correctBin: 'ewaste',
    shifts: ['circular'],
    co2eSavedKg: 0.38,
    points: 140,
    scienceFact: 'Aerosol cans holding leftover paint or pressurized flammable propellants can rupture under baler pressure and require Household Hazardous Waste handling.',
    commonMyth: 'Metal aerosol cans always go in blue bins—only completely empty, depressurized food-grade cans are safe for single-stream.',
    illustrationKey: 'spray_can',
  },
  {
    id: 'clothes_hanger',
    name: 'Wire & Plastic Clothes Hanger',
    material: 'Mixed Metal/Plastic Tangler',
    resinOrCode: 'TANGLER',
    correctBin: 'landfill',
    shifts: ['wishcycling', 'circular'],
    co2eSavedKg: 0.02,
    points: 120,
    scienceFact: 'Wire hangers and hoses wrap around conveyor shafts ("tanglers"), jamming mechanical sorting equipment and endangering MRF technicians.',
    commonMyth: 'Steel wire hangers are scrap metal so they go in curbside bins—return wire hangers to dry cleaners or scrap metal yards directly.',
    illustrationKey: 'clothes_hanger',
  },
];

export interface MaterialLifecycle {
  id: string;
  name: string;
  unitLabel: string;
  virginEnergyKwh: number;
  recycledEnergyKwh: number;
  virginCo2Kg: number;
  recycledCo2Kg: number;
  maxLoops: string;
  loopType: 'Closed-Loop' | 'Downcycled' | 'Fiber-Limited' | 'Urban Mining';
  grade10Takeaway: string;
  stepsLinear: string[];
  stepsCircular: string[];
}

export const LIFECYCLE_MATERIALS: MaterialLifecycle[] = [
  {
    id: 'aluminum',
    name: 'Aluminum Can',
    unitLabel: 'per 1 kg aluminum',
    virginEnergyKwh: 14.2,
    recycledEnergyKwh: 0.7,
    virginCo2Kg: 11.5,
    recycledCo2Kg: 0.6,
    maxLoops: 'Infinite',
    loopType: 'Closed-Loop',
    grade10Takeaway:
      'Refining bauxite ore into primary aluminum via the Hall-Héroult electrolysis process consumes massive electricity. Remelting scrap aluminum skips electrolysis completely—saving 95% of energy forever.',
    stepsLinear: ['Mine Bauxite Ore', 'Refine Alumina + Electrolysis', 'Roll & Stamp Can', 'Single Use → Landfill Forever'],
    stepsCircular: ['Curbside Recovery', 'Eddy-Current Separation', 'Remelt Furnace (660°C)', 'New Can Back on Shelf in 60 Days'],
  },
  {
    id: 'pet',
    name: 'PET Plastic (#1)',
    unitLabel: 'per 1 kg PET resin',
    virginEnergyKwh: 8.6,
    recycledEnergyKwh: 3.1,
    virginCo2Kg: 3.4,
    recycledCo2Kg: 1.1,
    maxLoops: '2–3 cycles (mechanical)',
    loopType: 'Downcycled',
    grade10Takeaway:
      'Each time plastic is mechanically melted, polymer chains shorten and weaken ("downcycling"). Clear bottles often become polyester carpet or jacket fleece—which cannot be easily recycled again.',
    stepsLinear: ['Extract Crude Oil / Natural Gas', 'Crack & Polymerize PET', 'Blow-Mold Bottle', 'Landfill or Microplastic Shedding'],
    stepsCircular: ['NIR Optical Laser Sort', 'Hot Wash & Flake Shred', 'Re-pelletize Resin', 'Fleece Fiber or rPET Bottle'],
  },
  {
    id: 'cardboard',
    name: 'Corrugated Cardboard',
    unitLabel: 'per 1 kg fiber',
    virginEnergyKwh: 5.4,
    recycledEnergyKwh: 2.9,
    virginCo2Kg: 1.8,
    recycledCo2Kg: 0.7,
    maxLoops: '5–7 cycles',
    loopType: 'Fiber-Limited',
    grade10Takeaway:
      'Paper recycling breaks wood cellulose fibers mechanically in water. After 5–7 loops, fibers become too short to hold box strength and become tissue or compostable fiber.',
    stepsLinear: ['Harvest Pulpwood Trees', 'Kraft Chemical Pulping', 'Corrugate Box', 'Landfill Methane Decomposition'],
    stepsCircular: ['Dry Bale Recovery', 'Hydropulper Screening', 'De-inking & Press Rolling', 'New Shipping Cartons'],
  },
  {
    id: 'smartphone',
    name: 'Smartphone Electronics',
    unitLabel: 'per 1 kg circuit boards',
    virginEnergyKwh: 42.0,
    recycledEnergyKwh: 9.5,
    virginCo2Kg: 38.0,
    recycledCo2Kg: 7.2,
    maxLoops: 'Elemental Recovery',
    loopType: 'Urban Mining',
    grade10Takeaway:
      'Electronics rely on scarce metals like cobalt, lithium, gold, and palladium. "Urban mining" recovers 40x–800x higher metal concentrations than open-pit mining while keeping lead and lithium out of landfills.',
    stepsLinear: ['Open-Pit Rare Earth Mining', 'High-Heat Smelting & Fab', 'Short Upgrade Cycle', 'Toxic Leachate & Battery Fires'],
    stepsCircular: ['Certified E-Waste Drop-Off', 'Battery Removal & Shredding', 'Hydrometallurgical Leaching', 'Pure Gold, Copper & Cobalt Ingots'],
  },
];

export interface ClassroomPoll {
  id: string;
  prompt: string;
  itemSubtitle: string;
  options: { bin: BinId; label: string }[];
  correctBin: BinId;
  scienceTakeaway: string;
  discussionQuestion: string;
}

export const CLASSROOM_POLLS: ClassroomPoll[] = [
  {
    id: 'poll_1',
    prompt: 'A student finishes an iced latte in a paper cup with a plastic lid. Where does the PAPER CUP itself go?',
    itemSubtitle: 'Disposable Hot/Cold Paper Coffee Cup',
    options: [
      { bin: 'recycle', label: 'Single-Stream Recycle' },
      { bin: 'compost', label: 'Organics & Compost' },
      { bin: 'ewaste', label: 'E-Waste & Hazard' },
      { bin: 'landfill', label: 'Residual Landfill' },
    ],
    correctBin: 'landfill',
    scienceTakeaway: 'Paper cups are lined with a thin polyethylene (PE) plastic barrier bonded to the paper so liquid does not soak through. Standard paper mills cannot separate the film.',
    discussionQuestion: 'Should cities ban PE-lined cups, or require cafés to install dedicated cup-recycling collection bins?',
  },
  {
    id: 'poll_2',
    prompt: 'You order pizza for lunch. The top lid is spotless, while the bottom cardboard is soaked in cheese grease.',
    itemSubtitle: 'Half-Soiled Corrugated Pizza Box',
    options: [
      { bin: 'recycle', label: 'Recycle the whole box' },
      { bin: 'compost', label: 'Tear off clean lid → Recycle; Greasy base → Compost' },
      { bin: 'ewaste', label: 'Hazardous Waste' },
      { bin: 'landfill', label: 'Landfill the whole box' },
    ],
    correctBin: 'compost',
    scienceTakeaway: 'Oil cannot be washed out of cellulose pulp—it floats to the top and ruins whole batches of recycled paper. Greasy paper fibers belong in Compost!',
    discussionQuestion: 'Why does tearing off just the clean lid recover value instead of throwing away the whole box?',
  },
  {
    id: 'poll_3',
    prompt: 'Which common item causes over 300 recycling facility fires every year when crushed inside collection trucks?',
    itemSubtitle: 'MRF Fire Safety & Hazard Identification',
    options: [
      { bin: 'recycle', label: 'Crushed Aluminum Cans' },
      { bin: 'compost', label: 'Dry Yard Leaves' },
      { bin: 'ewaste', label: 'Swollen Lithium-Ion Power Banks' },
      { bin: 'landfill', label: 'Black Plastic Takeout Trays' },
    ],
    correctBin: 'ewaste',
    scienceTakeaway: 'Lithium-ion cells undergo thermal runaway when punctured or compressed by hydraulic truck compactors, igniting nearby dry paper and cardboard.',
    discussionQuestion: 'Why do manufacturers glue batteries inside sealed gadgets, and how does "Right to Repair" affect recycling?',
  },
  {
    id: 'poll_4',
    prompt: 'Why do most automated recycling plants reject black plastic takeout trays even if stamped with #5?',
    itemSubtitle: 'Carbon-Black Pigment vs Optical Sorters',
    options: [
      { bin: 'recycle', label: 'They melt at too low a temperature' },
      { bin: 'compost', label: 'They biodegrade too quickly' },
      { bin: 'ewaste', label: 'They contain toxic lead paint' },
      { bin: 'landfill', label: 'Carbon-black dye absorbs near-infrared sorting lasers' },
    ],
    correctBin: 'landfill',
    scienceTakeaway: 'MRF optical sorters bounce near-infrared (NIR) light off plastics to read their chemical signature. Carbon-black pigment absorbs the beam, making black trays invisible to sensors.',
    discussionQuestion: 'How could packaging designers solve this optical detection failure without banning takeout containers?',
  },
  {
    id: 'poll_5',
    prompt: 'Recycling 1 kg of aluminum cans instead of mining virgin bauxite ore saves roughly what percentage of electricity?',
    itemSubtitle: 'Life Cycle Energy Analysis',
    options: [
      { bin: 'landfill', label: 'About 15% energy savings' },
      { bin: 'compost', label: 'About 40% energy savings' },
      { bin: 'recycle', label: 'About 95% energy savings' },
      { bin: 'ewaste', label: 'About 5% energy savings' },
    ],
    correctBin: 'recycle',
    scienceTakeaway: 'Primary aluminum smelting uses intense electrolysis (Hall-Héroult process). Melting scrap aluminum uses only 5% of that energy and works infinitely.',
    discussionQuestion: 'Compare closed-loop metal recycling to plastic downcycling. Why should beverage brands favor aluminum or glass?',
  },
  {
    id: 'poll_6',
    prompt: 'What happens if well-meaning citizens put plastic grocery bags and garden hoses into curbside blue bins?',
    itemSubtitle: 'The "Tangler" Contamination Problem',
    options: [
      { bin: 'recycle', label: 'Machines melt them into new bags' },
      { bin: 'compost', label: 'They filter out heavy metals' },
      { bin: 'ewaste', label: 'They trigger chemical alarms' },
      { bin: 'landfill', label: 'They wrap around spinning shafts & halt the facility' },
    ],
    correctBin: 'landfill',
    scienceTakeaway: 'MRF star-screens use rotating discs to bounce flat cardboard over glass and cans. Plastic film wraps tightly around the axles, forcing workers to shut down and cut them free.',
    discussionQuestion: 'What is "wishcycling," and why can putting the wrong item in Recycle be worse than putting it in Landfill?',
  },
];
