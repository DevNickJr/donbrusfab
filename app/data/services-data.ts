export type ProjectCategory =
  | "Windows"
  | "Automatic/Manual Doors"
  | "Full Building Projects"
  | "Electrical/Solar";

export interface ServiceItem {
  id: string;
  priority: string;
  tier: "Primary Focus" | "Core Specialty" | "Turnkey Management" | "Engineering Add-On";
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  iconName: "layers" | "door" | "building" | "zap";
  featured?: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  scope: string;
  specs: string;
  image: string;
}

export interface AdvantageItem {
  id: string;
  code: string;
  title: string;
  description: string;
  metric: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "aluminum-fabrication",
    priority: "01",
    tier: "Primary Focus",
    title: "Aluminum Fabrication",
    subtitle: "Custom Windows, Curtain Walls, Partitions & Metalwork",
    description:
      "Strong, weather-resistant aluminum work built for Nigerian homes and offices. From custom casement and sliding windows to glass curtain walls, office partitions, and general metal fabrications.",
    specs: [
      "Casement, Sliding & Projected Windows",
      "Glass Curtain Walls & Shopfronts",
      "Office & Interior Partitions",
      "Strong, Rust-Free Aluminum Finishes",
    ],
    iconName: "layers",
    featured: true,
  },
  {
    id: "doors-manual-auto",
    priority: "02",
    tier: "Core Specialty",
    title: "Doors (Manual & Automatic)",
    subtitle: "Custom Manual, Heavy-Duty Security & Sensor Doors",
    description:
      "Well-built doors that combine strong security with modern convenience. We make custom manual doors, heavy-duty security doors, and install automatic sensor-operated sliding doors.",
    specs: [
      "Automatic Sensor-Operated Sliding Doors",
      "Heavy-Duty Security Doors",
      "Custom Aluminum & Glass Swing Doors",
      "Smart Lock & Access Control Ready",
    ],
    iconName: "door",
    featured: true,
  },
  {
    id: "building-management",
    priority: "03",
    tier: "Turnkey Management",
    title: "End-to-End Building & Project Management",
    subtitle: "Managing Your Entire House Build from Start to Finish",
    description:
      "We don't just supply windows and doors—we can manage your entire house or commercial building project from foundation to handover. One trusted team handling materials, workers, and finishing.",
    specs: [
      "Complete Home & Commercial Builds",
      "Daily Site Supervision & Quality Control",
      "Clear Costing & Material Sourcing",
      "On-Time Delivery from Start to Finish",
    ],
    iconName: "building",
  },
  {
    id: "electrical-solar",
    priority: "04",
    tier: "Engineering Add-On",
    title: "Electrical & Solar Solutions",
    subtitle: "Qualified Electrical Engineering, House Wiring & Solar",
    description:
      "Backed by a qualified Electrical Engineer, we handle full house wiring, distribution boards, and clean solar inverter setups so your home or office has reliable power.",
    specs: [
      "Full House & Office Conduit Wiring",
      "Solar Panels, Inverters & Battery Setups",
      "Power Setup for Automatic Doors",
      "Proper Earthing & Surge Protection",
    ],
    iconName: "zap",
  },
];

export const PORTFOLIO_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Windows",
  "Automatic/Manual Doors",
  "Full Building Projects",
  "Electrical/Solar",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-curtain-wall-vi",
    title: "Victoria Island Commercial Curtain Wall",
    category: "Windows",
    location: "Victoria Island, Lagos",
    year: "2026",
    scope: "4-Storey Structural Glazing & Casement System",
    specs: "1.8mm Charcoal Powder-Coated Profile · Double-Glazed Low-E Glass",
    image: "/images/curtain-wall-windows.jpg",
  },
  {
    id: "proj-lekki-sliding",
    title: "Lekki Phase 1 Waterfront Sliding Systems",
    category: "Windows",
    location: "Lekki Phase 1, Lagos",
    year: "2026",
    scope: "Floor-to-Ceiling Multi-Track Sliding Windows",
    specs: "Marine-Grade Anodized Aluminum · Weather-Sealed Tracks",
    image: "/images/curtain-wall-windows.jpg",
  },
  {
    id: "proj-maitama-auto-door",
    title: "Maitama Corporate Plaza Sensor Entrance",
    category: "Automatic/Manual Doors",
    location: "Maitama, Abuja",
    year: "2026",
    scope: "Bi-Parting Automatic Radar Sliding Doors",
    specs: "Microwave Motion Sensor · Backup UPS & Keycard Override",
    image: "/images/automatic-doors.jpg",
  },
  {
    id: "proj-ikoyi-security-doors",
    title: "Ikoyi Residence Bespoke Security Doors",
    category: "Automatic/Manual Doors",
    location: "Old Ikoyi, Lagos",
    year: "2025",
    scope: "Custom Heavy-Duty Pivot & Aluminum Entry Doors",
    specs: "Multi-Point Deadbolt · Thermal Core · Smart Biometric Lock",
    image: "/images/automatic-doors.jpg",
  },
  {
    id: "proj-chevron-duplex",
    title: "Chevron Drive 5-Bedroom Turnkey Duplex",
    category: "Full Building Projects",
    location: "Chevron, Lekki, Lagos",
    year: "2026",
    scope: "Full Construction Management from Substructure to Finishing",
    specs: "Turnkey Delivery · Structural, Aluminum, MEP & Interior Fit-Out",
    image: "/images/full-building-project.jpg",
  },
  {
    id: "proj-gwarinpa-terrace",
    title: "Gwarinpa 4-Unit Terrace Development",
    category: "Full Building Projects",
    location: "Gwarinpa, Abuja",
    year: "2025",
    scope: "End-to-End Site Management & Aluminum Envelope",
    specs: "On-Schedule Handover · Unified Procurement & Quality Assurance",
    image: "/images/full-building-project.jpg",
  },
  {
    id: "proj-ikeja-solar-wiring",
    title: "Ikeja GRA Smart Wiring & 15kVA Solar Array",
    category: "Electrical/Solar",
    location: "Ikeja GRA, Lagos",
    year: "2026",
    scope: "Full Conduit Rewiring + Hybrid Lithium Solar Integration",
    specs: "15kVA Hybrid Inverter · 20kWh LiFePO4 · Automated Door Power",
    image: "/images/electrical-solar.jpg",
  },
  {
    id: "proj-ph-office-power",
    title: "Port Harcourt Office Complex MEP & Solar",
    category: "Electrical/Solar",
    location: "GRA Phase 2, Port Harcourt",
    year: "2025",
    scope: "3-Phase Distribution, Surge Protection & Solar Backup",
    specs: "Dedicated Circuits for Access Control, HVAC & Server Rack",
    image: "/images/electrical-solar.jpg",
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "adv-dual-discipline",
    code: "01 · TWO SKILLS IN ONE",
    title: "Fabricator + Qualified Electrical Engineer",
    description:
      "Most fabricators don't handle electrical work, and most electricians don't understand aluminum fitting. Our lead is both—ensuring smooth power, sensor setup, and backup support for automatic doors and solar-ready homes.",
    metric: "No Middleman Hassle",
  },
  {
    id: "adv-single-accountability",
    code: "02 · START TO FINISH",
    title: "One Team from Foundation to Final Windows",
    description:
      "When we manage your entire building project, window spaces, lintel levels, electrical wiring, and solar pipes are planned together from day one—avoiding costly breaking and rework.",
    metric: "Complete Accountability",
  },
  {
    id: "adv-tropical-specs",
    code: "03 · BUILT FOR NIGERIA",
    title: "Strong Materials Made for Our Climate",
    description:
      "We use thick, durable aluminum, quality locks, and weather-tight seals built to handle heavy rain, coastal humidity, and harmattan dust without rusting or leaking.",
    metric: "Long-Lasting Quality",
  },
  {
    id: "adv-transparent-boq",
    code: "04 · CLEAR PRICING",
    title: "Exact Measurements & Honest Quotes",
    description:
      "Every quote clearly lists the material thickness, glass type, locks, and work timeline—giving homeowners, architects, and developers peace of mind.",
    metric: "Clear Written Quotes",
  },
];
