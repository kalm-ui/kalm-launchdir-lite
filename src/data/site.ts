export interface NavItem {
  label: string;
  href: string;
}

export interface FinishOption {
  id: string;
  name: string;
  sku: string;
  swatch: string;
  price: number;
  anodizeNote: string;
}

export interface EngineeringDetail {
  index: string;
  title: string;
  line: string;
  spec: string;
}

export const SITE = {
  brand: "Arclight Task",
  model: "AT-01",
  tagline: "Counterweighted anodized aluminum arm with rotary dimmer.",
  description:
    "CRI-98.4 architectural desk luminaire milled from 6061-T6 aluminum with precision parallel counterweight kinematics and flicker-free constant-current dimming.",
  coordinates: "47.3769° N, 8.5417° E · ZURICH WORKSHOP",
  copyright: "Arclight Instruments GmbH",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/" },
  { label: "Engineering", href: "/engineering" },
  { label: "Specs", href: "/specs" },
  { label: "Editions", href: "/editions" },
  { label: "Support", href: "/support" },
];

export const LIGHT_RANGE = { min: 2700, max: 5000, initial: 3500, brightness: 65 };

export const FLUSH_SPECS = [
  { label: "Color Fidelity", value: "CRI 98.4 / R9 96.2", sub: "TM-30 Rf 96 · Rg 101" },
  { label: "Tunable Spectrum", value: `${LIGHT_RANGE.min}–${LIGHT_RANGE.max} K`, sub: "Continuous brass rotary dial" },
  { label: "Rated Service Life", value: "50,000 hrs", sub: "Modular L90 LED cartridge" },
];

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: "olive",
    name: "Olive Moss Hardcoat",
    sku: "AT-01-OM",
    swatch: "#3F6212",
    price: 580,
    anodizeNote: "Type III 25um matte mineral anodize",
  },
  {
    id: "natural",
    name: "Natural Bead-Blasted",
    sku: "AT-01-NA",
    swatch: "#C6C9C1",
    price: 540,
    anodizeNote: "Glass-bead 180-grit clear seal",
  },
  {
    id: "obsidian",
    name: "Obsidian Matte Black",
    sku: "AT-01-OB",
    swatch: "#1C1F1A",
    price: 560,
    anodizeNote: "Low-glare architectural black coat",
  },
];

export const HOME_HIGHLIGHTS: EngineeringDetail[] = [
  {
    index: "01",
    title: "Parallel Counterweight",
    line: "Internal stainless torsion links hold any elevation without thumbscrews.",
    spec: "680 mm reach",
  },
  {
    index: "02",
    title: "Zero-PWM Driver",
    line: "Analog constant-current regulation eliminates camera banding and eye strain.",
    spec: "0.00% flicker",
  },
  {
    index: "03",
    title: "Micro-Prismatic Optic",
    line: "Asymmetric diffuser casts 1,450 lux across A1 sheets with zero screen glare.",
    spec: "UGR < 13",
  },
];

export const ENGINEERING_MODULES = [
  {
    code: "M-01",
    title: "6061-T6 Extruded Arm & Machined Joints",
    spec: "CNC Tolerance ±0.03 mm",
    detail: "Each linkage is machined from solid architectural aluminum billet with self-lubricating phosphor-bronze bushings rated for 100,000 articulation cycles.",
  },
  {
    code: "M-02",
    title: "Dual-Channel Phosphor Array",
    spec: "CRI 98.4 · R9 96.2",
    detail: "Custom violet-pumped LED emitters bridge the cyan spectral gap found in conventional blue-chip lamps, preserving ink, textile, and Pantone print fidelity.",
  },
  {
    code: "M-03",
    title: "Weighted Brass Rotary Encoder",
    spec: "0.5% Stepless Dimming",
    detail: "Knurled solid brass dial sits at the optical head. Rotate for luminance, press-and-turn to sweep correlated color temperature from 2700K to 5000K.",
  },
  {
    code: "M-04",
    title: "Passive Monoblock Heatsink",
    spec: "Max Junction 52°C",
    detail: "Twelve milled dorsal fins dissipate 18W continuously via natural convection, eliminating internal fans and extending diode longevity past 50,000 hours.",
  },
];

export const SPEC_TABLES = {
  optical: [
    { key: "Luminous Flux", value: "1,180 lm (net delivered)" },
    { key: "Peak Illuminance (45 cm)", value: "1,450 lux" },
    { key: "Color Rendering Index", value: "Ra 98.4 · R9 96.2 · R12 94.8" },
    { key: "TM-30-20 Fidelity / Gamut", value: "Rf 96 / Rg 101" },
    { key: "Glare Rating (Unified)", value: "UGR < 13 (asymmetric cut-off)" },
    { key: "Flicker Metric (IEEE 1789)", value: "0.00% (DC constant current)" },
  ],
  mechanical: [
    { key: "Primary Chassis", value: "6061-T6 anodized aluminum + cast iron base" },
    { key: "Maximum Horizontal Reach", value: "680 mm (340° base swivel)" },
    { key: "Head Tilt & Roll", value: "±90° pitch / ±120° yaw" },
    { key: "Total Mass (with Base)", value: "4.8 kg (base 3.1 kg)" },
    { key: "Power Consumption", value: "18 W max · 0.2 W standby (100–240V AC)" },
    { key: "Cable Assembly", value: "2.4 m braided textile USB-C PD 24V lead" },
  ],
};

export const MOUNT_OPTIONS = [
  { id: "base", name: "Weighted Cast-Iron Base", delta: 0, note: "3.1 kg cork-lined pedestal (180 mm diameter)" },
  { id: "clamp", name: "Machined Desk Clamp", delta: -40, note: "Fits tabletops 12–62 mm thick with silicone pads" },
  { id: "grommet", name: "Flush Grommet Mount", delta: -30, note: "Bolts cleanly through 18–60 mm cable ports" },
];

export const SPARE_PARTS = [
  { sku: "SP-LED-98", part: "CRI-98.4 Dual-CCT LED Cartridge", tool: "2.5 mm Hex", price: "$68", stock: "In stock" },
  { sku: "SP-PSU-24", part: "24V Constant-Current Brick + Braided Lead", tool: "Tool-free", price: "$44", stock: "In stock" },
  { sku: "SP-ENC-BR", part: "Knurled Brass Rotary Encoder Module", tool: "Torx T8", price: "$32", stock: "In stock" },
  { sku: "SP-BUSH-04", part: "Phosphor-Bronze Joint Bushing Kit (x4)", tool: "3 mm Hex", price: "$24", stock: "In stock" },
];
