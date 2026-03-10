/**
 * Logistics and Shipping Demo Data
 *
 * This file contains comprehensive sample data for demonstrating logistics and shipping
 * components. The dataset includes diverse global shipments representing various industries,
 * shipping scenarios, and real-world logistics challenges.
 *
 * Features:
 * - 25 realistic shipment records with complete tracking information
 * - Global coverage spanning 6 continents and 30+ countries
 * - Diverse cargo types: technology, medical supplies, art, food, energy equipment
 * - All shipment statuses represented (Created, Processing, In Transit, Delivered, etc.)
 * - Special handling scenarios (hazardous materials, fragile items, temperature control)
 * - Realistic business entities including NGOs, government agencies, and private companies
 * - Current year date generation for demonstration purposes
 */

export type ShipmentStatus =
  | "Created"
  | "Processing"
  | "Picked Up"
  | "In Transit"
  | "Out for Delivery"
  | "Delivered"
  | "Delayed"
  | "Exception"
  | "Returned";

export type Priority = "Low" | "Medium" | "High" | "Urgent";

export interface Location {
  city: string;
  country: string;
  postalCode?: string;
}

export interface Contact {
  name: string;
  email: string;
  company?: string;
}

export interface Dimensions {
  length: number; // cm
  width: number; // cm
  height: number; // cm
}

export interface Shipment {
  id: number;
  trackingNumber: string;
  origin: Location;
  destination: Location;
  sender: Contact;
  receiver: Contact;
  carrier: string;
  status: ShipmentStatus;
  priority: Priority;
  weight: number; // kg
  dimensions?: Dimensions;
  cost: number;
  packageCount: number;
  createdDate: Date;
  estimatedDeliveryDate: Date;
  requiresSignature: boolean;
  isFragile: boolean;
  isHazardous?: boolean;
  customsValue?: number;
  description: string;
  notes?: string;
  routeStops?: string[];
  deliveryInstructions?: string;
}

// Helper function to generate dates relative to current year
const getCurrentYear = () => new Date().getFullYear() - 1;

export const shipments: Shipment[] = [
  {
    id: 1,
    trackingNumber: "EXP001234567",
    origin: {
      city: "London",
      country: "UK",
      postalCode: "SW1A 1AA",
    },
    destination: {
      city: "Berlin",
      country: "Germany",
      postalCode: "10115",
    },
    sender: {
      name: "Tech Solutions Ltd",
      email: "shipping@techsolutions.co.uk",
      company: "Tech Solutions Ltd",
    },
    receiver: {
      name: "Digital Systems GmbH",
      email: "receiving@digitalsystems.de",
      company: "Digital Systems GmbH",
    },
    carrier: "Express Logistics",
    status: "In Transit",
    priority: "High",
    weight: 15.5,
    dimensions: {
      length: 40,
      width: 30,
      height: 25,
    },
    cost: 89.99,
    packageCount: 3,
    createdDate: new Date(getCurrentYear(), 0, 15, 8, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 17, 16, 0, 0),
    requiresSignature: true,
    isFragile: false,
    description: "Computer hardware components",
    notes: "Handle with care - electronic equipment",
    routeStops: ["London Hub", "Channel Tunnel", "Cologne Hub"],
    deliveryInstructions: "Deliver to reception desk",
  },
  {
    id: 2,
    trackingNumber: "SWT002345678",
    origin: {
      city: "Tokyo",
      country: "Japan",
      postalCode: "100-0001",
    },
    destination: {
      city: "Sydney",
      country: "Australia",
      postalCode: "2000",
    },
    sender: {
      name: "Manufacturing Corp",
      email: "exports@mfgcorp.jp",
      company: "Manufacturing Corp",
    },
    receiver: {
      name: "Global Retail Corp",
      email: "imports@globalretail.com.au",
      company: "Global Retail Corp",
    },
    carrier: "Swift Transport",
    status: "Delivered",
    priority: "Medium",
    weight: 8.2,
    dimensions: {
      length: 25,
      width: 20,
      height: 15,
    },
    cost: 145.75,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 12, 14, 15, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 14, 11, 30, 0),
    requiresSignature: false,
    isFragile: true,
    customsValue: 850.0,
    description: "Precision instruments",
    deliveryInstructions: "Business hours only",
  },
  {
    id: 3,
    trackingNumber: "GFT003456789",
    origin: {
      city: "Dubai",
      country: "UAE",
      postalCode: "12345",
    },
    destination: {
      city: "Mumbai",
      country: "India",
      postalCode: "400001",
    },
    sender: {
      name: "Middle East Trading",
      email: "dispatch@metrading.ae",
      company: "Middle East Trading LLC",
    },
    receiver: {
      name: "Manufacturing Pvt Ltd",
      email: "logistics@manufacturing.in",
      company: "Manufacturing Pvt Ltd",
    },
    carrier: "Global Freight",
    status: "Processing",
    priority: "Urgent",
    weight: 22.8,
    dimensions: {
      length: 60,
      width: 40,
      height: 35,
    },
    cost: 256.5,
    packageCount: 5,
    createdDate: new Date(getCurrentYear(), 0, 16, 9, 45, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 14, 0, 0),
    requiresSignature: true,
    isFragile: false,
    isHazardous: true,
    customsValue: 3200.0,
    description: "Industrial machinery parts",
    notes: "Requires customs inspection - contains hydraulic fluids",
    deliveryInstructions: "Forklift required at delivery",
  },
  {
    id: 4,
    trackingNumber: "RPD004567890",
    origin: {
      city: "São Paulo",
      country: "Brazil",
      postalCode: "01310-100",
    },
    destination: {
      city: "Buenos Aires",
      country: "Argentina",
      postalCode: "C1010AAA",
    },
    sender: {
      name: "Brazil Exports SA",
      email: "vendas@brazilexports.com.br",
      company: "Brazil Exports SA",
    },
    receiver: {
      name: "Small Business SA",
      email: "pedidos@smallbiz.com.ar",
      company: "Small Business SA",
    },
    carrier: "Rapid Delivery",
    status: "Out for Delivery",
    priority: "Medium",
    weight: 5.1,
    dimensions: {
      length: 30,
      width: 20,
      height: 10,
    },
    cost: 128.9,
    packageCount: 2,
    createdDate: new Date(getCurrentYear(), 0, 14, 16, 20, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 17, 12, 45, 0),
    requiresSignature: false,
    isFragile: true,
    description: "Retail merchandise",
    deliveryInstructions: "Call before delivery",
  },
  {
    id: 5,
    trackingNumber: "EXP005678901",
    origin: {
      city: "Toronto",
      country: "Canada",
      postalCode: "M5V 3A8",
    },
    destination: {
      city: "Mexico City",
      country: "Mexico",
      postalCode: "06600",
    },
    sender: {
      name: "Canadian Tech Inc",
      email: "shipping@cantech.ca",
      company: "Canadian Tech Inc",
    },
    receiver: {
      name: "Enterprise Systems Inc",
      email: "envios@enterprise.mx",
      company: "Enterprise Systems Inc",
    },
    carrier: "Express Logistics",
    status: "Delayed",
    priority: "High",
    weight: 18.7,
    dimensions: {
      length: 50,
      width: 35,
      height: 30,
    },
    cost: 212.25,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 13, 11, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 17, 17, 30, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 2800.0,
    description: "Server equipment",
    notes: "Delay due to customs processing",
    deliveryInstructions: "Requires loading dock access",
  },
  {
    id: 6,
    trackingNumber: "OCE006789012",
    origin: {
      city: "Auckland",
      country: "New Zealand",
      postalCode: "1010",
    },
    destination: {
      city: "Los Angeles",
      country: "USA",
      postalCode: "90210",
    },
    sender: {
      name: "Pacific Exports Ltd",
      email: "shipping@pacificexp.nz",
      company: "Pacific Exports Ltd",
    },
    receiver: {
      name: "West Coast Distributors",
      email: "receiving@westcoast.com",
      company: "West Coast Distributors",
    },
    carrier: "Oceanic Freight",
    status: "Created",
    priority: "Low",
    weight: 12.3,
    dimensions: {
      length: 35,
      width: 25,
      height: 20,
    },
    cost: 198.5,
    packageCount: 2,
    createdDate: new Date(getCurrentYear(), 0, 18, 10, 15, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 22, 14, 30, 0),
    requiresSignature: false,
    isFragile: false,
    isHazardous: false,
    description: "Outdoor equipment",
    notes: "Weather-resistant packaging",
    deliveryInstructions: "Loading dock preferred",
  },
  {
    id: 7,
    trackingNumber: "AFR007890123",
    origin: {
      city: "Cape Town",
      country: "South Africa",
      postalCode: "8001",
    },
    destination: {
      city: "Amsterdam",
      country: "Netherlands",
      postalCode: "1012",
    },
    sender: {
      name: "African Minerals Co",
      email: "exports@afriminerals.co.za",
      company: "African Minerals Co",
    },
    receiver: {
      name: "European Trading House",
      email: "imports@eurotrading.nl",
      company: "European Trading House",
    },
    carrier: "Continental Express",
    status: "Delayed",
    priority: "High",
    weight: 45.2,
    dimensions: {
      length: 80,
      width: 60,
      height: 50,
    },
    cost: 425.75,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 10, 9, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 18, 12, 0, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 15000.0,
    description: "Geological samples",
    notes: "Customs documentation issues - delivery delayed",
    deliveryInstructions: "Requires specialized handling",
  },
  {
    id: 8,
    trackingNumber: "EUR008901234",
    origin: {
      city: "Stockholm",
      country: "Sweden",
      postalCode: "11122",
    },
    destination: {
      city: "Singapore",
      country: "Singapore",
      postalCode: "018989",
    },
    sender: {
      name: "Nordic Tech Solutions",
      email: "logistics@nordictech.se",
      company: "Nordic Tech Solutions",
    },
    receiver: {
      name: "Asia Pacific Innovations",
      email: "receiving@apinnovations.sg",
      company: "Asia Pacific Innovations",
    },
    carrier: "Euro-Asia Express",
    status: "Picked Up",
    priority: "Medium",
    weight: 6.8,
    dimensions: {
      length: 28,
      width: 22,
      height: 18,
    },
    cost: 156.25,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 17, 14, 45, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 21, 10, 0, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 2200.0,
    description: "Telecommunications equipment",
    routeStops: ["Stockholm Hub", "Frankfurt Gateway", "Dubai Transit"],
    deliveryInstructions: "Business hours delivery only",
  },
  {
    id: 9,
    trackingNumber: "ASI009012345",
    origin: {
      city: "Seoul",
      country: "South Korea",
      postalCode: "06292",
    },
    destination: {
      city: "Frankfurt",
      country: "Germany",
      postalCode: "60311",
    },
    sender: {
      name: "Korean Electronics Inc",
      email: "export@koreanelec.kr",
      company: "Korean Electronics Inc",
    },
    receiver: {
      name: "German Distribution GmbH",
      email: "import@germandist.de",
      company: "German Distribution GmbH",
    },
    carrier: "Asia-Europe Logistics",
    status: "Returned",
    priority: "Urgent",
    weight: 3.5,
    dimensions: {
      length: 20,
      width: 15,
      height: 12,
    },
    cost: 245.0,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 8, 16, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 12, 11, 0, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 1800.0,
    description: "Consumer electronics",
    notes: "Returned due to incorrect address",
    deliveryInstructions: "Verify address before delivery",
  },
  {
    id: 10,
    trackingNumber: "LAT010123456",
    origin: {
      city: "Lima",
      country: "Peru",
      postalCode: "15001",
    },
    destination: {
      city: "Miami",
      country: "USA",
      postalCode: "33101",
    },
    sender: {
      name: "Andean Exports SAC",
      email: "ventas@andeanexp.pe",
      company: "Andean Exports SAC",
    },
    receiver: {
      name: "Americas Import Corp",
      email: "logistics@americasimport.com",
      company: "Americas Import Corp",
    },
    carrier: "Latin Express",
    status: "In Transit",
    priority: "Medium",
    weight: 28.9,
    dimensions: {
      length: 55,
      width: 45,
      height: 40,
    },
    cost: 189.75,
    packageCount: 4,
    createdDate: new Date(getCurrentYear(), 0, 14, 11, 20, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 15, 45, 0),
    requiresSignature: false,
    isFragile: false,
    customsValue: 1250.0,
    description: "Agricultural products",
    routeStops: ["Lima Hub", "Panama Gateway", "Miami Port"],
    deliveryInstructions: "Refrigerated storage required",
  },
  {
    id: 11,
    trackingNumber: "MID011234567",
    origin: {
      city: "Istanbul",
      country: "Turkey",
      postalCode: "34394",
    },
    destination: {
      city: "Vienna",
      country: "Austria",
      postalCode: "1010",
    },
    sender: {
      name: "Turkish Textiles Ltd",
      email: "ihracat@turktextiles.com.tr",
      company: "Turkish Textiles Ltd",
    },
    receiver: {
      name: "Alpine Fashion House",
      email: "einkauf@alpinefashion.at",
      company: "Alpine Fashion House",
    },
    carrier: "Mediterranean Transit",
    status: "Delivered",
    priority: "Low",
    weight: 11.7,
    dimensions: {
      length: 45,
      width: 35,
      height: 25,
    },
    cost: 134.5,
    packageCount: 6,
    createdDate: new Date(getCurrentYear(), 0, 11, 8, 15, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 15, 16, 30, 0),
    requiresSignature: false,
    isFragile: false,
    description: "Textile merchandise",
    deliveryInstructions: "Standard delivery",
  },
  {
    id: 12,
    trackingNumber: "MED012345678",
    origin: {
      city: "Casablanca",
      country: "Morocco",
      postalCode: "20250",
    },
    destination: {
      city: "Geneva",
      country: "Switzerland",
      postalCode: "1211",
    },
    sender: {
      name: "Atlas Medical Supplies",
      email: "export@atlasmedical.ma",
      company: "Atlas Medical Supplies",
    },
    receiver: {
      name: "World Health Organization",
      email: "procurement@who.int",
      company: "World Health Organization",
    },
    carrier: "Emergency Medical Transport",
    status: "Processing",
    priority: "Urgent",
    weight: 85.3,
    dimensions: {
      length: 100,
      width: 80,
      height: 60,
    },
    cost: 1245.75,
    packageCount: 25,
    createdDate: new Date(getCurrentYear(), 0, 18, 6, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 20, 12, 0, 0),
    requiresSignature: true,
    isFragile: true,
    isHazardous: true,
    customsValue: 45000.0,
    description: "Emergency medical supplies and vaccines",
    notes:
      "Temperature-controlled shipment - cold chain required, contains dry ice",
    routeStops: ["Casablanca Airport", "Madrid Hub", "Geneva Airport"],
    deliveryInstructions:
      "Direct delivery to WHO warehouse - medical clearance required",
  },
  {
    id: 13,
    trackingNumber: "AFR013456789",
    origin: {
      city: "Lagos",
      country: "Nigeria",
      postalCode: "101241",
    },
    destination: {
      city: "Accra",
      country: "Ghana",
      postalCode: "GA-039-0614",
    },
    sender: {
      name: "West African Energy Solutions",
      email: "logistics@waenergy.ng",
      company: "West African Energy Solutions",
    },
    receiver: {
      name: "Ghana Solar Initiative",
      email: "procurement@ghanasolar.gov.gh",
      company: "Ghana Solar Initiative",
    },
    carrier: "Pan-African Freight",
    status: "In Transit",
    priority: "High",
    weight: 2450.0,
    dimensions: {
      length: 800,
      width: 200,
      height: 150,
    },
    cost: 3567.25,
    packageCount: 50,
    createdDate: new Date(getCurrentYear(), 0, 14, 7, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 16, 0, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 125000.0,
    description: "Solar panel installation equipment",
    notes: "Oversized cargo - requires special handling",
    routeStops: ["Lagos Port", "Tema Port"],
    deliveryInstructions: "Requires crane and flatbed trucks for delivery",
  },
  {
    id: 14,
    trackingNumber: "ART014567890",
    origin: {
      city: "Florence",
      country: "Italy",
      postalCode: "50122",
    },
    destination: {
      city: "New York",
      country: "USA",
      postalCode: "10028",
    },
    sender: {
      name: "Renaissance Art Conservation",
      email: "shipping@renart.it",
      company: "Renaissance Art Conservation",
    },
    receiver: {
      name: "Metropolitan Museum of Art",
      email: "acquisitions@metmuseum.org",
      company: "Metropolitan Museum of Art",
    },
    carrier: "Fine Arts Logistics",
    status: "Processing",
    priority: "High",
    weight: 125.8,
    dimensions: {
      length: 180,
      width: 120,
      height: 90,
    },
    cost: 8750.0,
    packageCount: 3,
    createdDate: new Date(getCurrentYear(), 0, 16, 9, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 22, 10, 30, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 2500000.0,
    description: "Renaissance paintings and sculptures",
    notes: "Climate-controlled transport required - museum quality crating",
    routeStops: ["Florence Airport", "JFK Airport"],
    deliveryInstructions: "White glove delivery - curator must be present",
  },
  {
    id: 15,
    trackingNumber: "ICE015678901",
    origin: {
      city: "Reykjavik",
      country: "Iceland",
      postalCode: "101",
    },
    destination: {
      city: "Nairobi",
      country: "Kenya",
      postalCode: "00500",
    },
    sender: {
      name: "Nordic Geothermal Technologies",
      email: "export@nordicgeo.is",
      company: "Nordic Geothermal Technologies",
    },
    receiver: {
      name: "East African Power Corporation",
      email: "projects@eapower.co.ke",
      company: "East African Power Corporation",
    },
    carrier: "Arctic-Tropical Express",
    status: "Picked Up",
    priority: "Medium",
    weight: 340.6,
    dimensions: {
      length: 250,
      width: 180,
      height: 120,
    },
    cost: 4567.8,
    packageCount: 8,
    createdDate: new Date(getCurrentYear(), 0, 17, 11, 15, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 24, 14, 45, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 85000.0,
    description: "Geothermal drilling equipment",
    notes: "Heavy machinery - requires customs pre-clearance",
    routeStops: [
      "Reykjavik Airport",
      "Copenhagen Hub",
      "Amsterdam Transit",
      "Nairobi Airport",
    ],
    deliveryInstructions: "Industrial site delivery - technical team required",
  },
  {
    id: 16,
    trackingNumber: "SPA016789012",
    origin: {
      city: "Almaty",
      country: "Kazakhstan",
      postalCode: "050000",
    },
    destination: {
      city: "Mumbai",
      country: "India",
      postalCode: "400098",
    },
    sender: {
      name: "Central Asian Minerals Ltd",
      email: "trade@caminerals.kz",
      company: "Central Asian Minerals Ltd",
    },
    receiver: {
      name: "Indian Film Production House",
      email: "props@filmhouse.in",
      company: "Indian Film Production House",
    },
    carrier: "Silk Road Express",
    status: "Delayed",
    priority: "Medium",
    weight: 15.2,
    dimensions: {
      length: 60,
      width: 40,
      height: 30,
    },
    cost: 890.5,
    packageCount: 12,
    createdDate: new Date(getCurrentYear(), 0, 12, 14, 20, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 20, 18, 0, 0),
    requiresSignature: true,
    isFragile: true,
    isHazardous: true,
    customsValue: 25000.0,
    description: "Rare gemstones and precious metals for film props",
    notes:
      "Border delay due to additional security screening - contains radioactive materials for props",
    routeStops: ["Almaty Hub", "Delhi Gateway", "Mumbai Film City"],
    deliveryInstructions:
      "High-security delivery - film studio security required",
  },
  {
    id: 17,
    trackingNumber: "ECO017890123",
    origin: {
      city: "Copenhagen",
      country: "Denmark",
      postalCode: "2100",
    },
    destination: {
      city: "Dhaka",
      country: "Bangladesh",
      postalCode: "1000",
    },
    sender: {
      name: "Danish Climate Solutions",
      email: "projects@danishclimate.dk",
      company: "Danish Climate Solutions",
    },
    receiver: {
      name: "Bangladesh Environmental Foundation",
      email: "procurement@bdefoundation.org",
      company: "Bangladesh Environmental Foundation",
    },
    carrier: "Green Logistics Network",
    status: "Out for Delivery",
    priority: "High",
    weight: 180.5,
    dimensions: {
      length: 200,
      width: 100,
      height: 80,
    },
    cost: 2340.25,
    packageCount: 15,
    createdDate: new Date(getCurrentYear(), 0, 13, 8, 45, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 15, 30, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 65000.0,
    description: "Water purification and waste management systems",
    notes: "Development aid shipment - customs exemption applied",
    routeStops: ["Copenhagen Port", "Hamburg Hub", "Chittagong Port"],
    deliveryInstructions:
      "NGO facility delivery - project coordinator must be present",
  },
  {
    id: 18,
    trackingNumber: "FOOD018901234",
    origin: {
      city: "Auckland",
      country: "New Zealand",
      postalCode: "1010",
    },
    destination: {
      city: "Tokyo",
      country: "Japan",
      postalCode: "104-0045",
    },
    sender: {
      name: "Kiwi Premium Exports",
      email: "orders@kiwiexports.co.nz",
      company: "Kiwi Premium Exports",
    },
    receiver: {
      name: "Tokyo Gourmet Distributors",
      email: "imports@tokyogourmet.jp",
      company: "Tokyo Gourmet Distributors",
    },
    carrier: "Pacific Fresh Express",
    status: "In Transit",
    priority: "Urgent",
    weight: 450.3,
    dimensions: {
      length: 120,
      width: 80,
      height: 100,
    },
    cost: 1890.75,
    packageCount: 200,
    createdDate: new Date(getCurrentYear(), 0, 16, 5, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 6, 0, 0),
    requiresSignature: false,
    isFragile: true,
    customsValue: 12000.0,
    description: "Organic kiwi fruit and honey products",
    notes: "Perishable goods - expedited customs clearance",
    routeStops: ["Auckland Port", "Pacific Ocean Route", "Tokyo Port"],
    deliveryInstructions:
      "Early morning delivery to market - refrigerated transport",
  },
  {
    id: 19,
    trackingNumber: "TECH019012345",
    origin: {
      city: "Tallinn",
      country: "Estonia",
      postalCode: "10111",
    },
    destination: {
      city: "São Paulo",
      country: "Brazil",
      postalCode: "01452-000",
    },
    sender: {
      name: "Baltic Cybersecurity Systems",
      email: "export@balticsec.ee",
      company: "Baltic Cybersecurity Systems",
    },
    receiver: {
      name: "Brazilian Banking Consortium",
      email: "it-procurement@brazilbanks.com.br",
      company: "Brazilian Banking Consortium",
    },
    carrier: "Secure Tech Transport",
    status: "Exception",
    priority: "Urgent",
    weight: 25.8,
    dimensions: {
      length: 50,
      width: 40,
      height: 35,
    },
    cost: 3450.0,
    packageCount: 6,
    createdDate: new Date(getCurrentYear(), 0, 11, 12, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 18, 14, 0, 0),
    requiresSignature: true,
    isFragile: true,
    isHazardous: true,
    customsValue: 180000.0,
    description: "Quantum encryption hardware modules",
    notes:
      "Security exception - additional documentation required, contains lithium batteries",
    routeStops: [
      "Tallinn Tech Port",
      "Frankfurt Secure Hub",
      "São Paulo Tech Center",
    ],
    deliveryInstructions:
      "High-security delivery - IT security team must verify",
  },
  {
    id: 20,
    trackingNumber: "SPACE020123456",
    origin: {
      city: "Toulouse",
      country: "France",
      postalCode: "31400",
    },
    destination: {
      city: "Bangalore",
      country: "India",
      postalCode: "560017",
    },
    sender: {
      name: "European Space Consortium",
      email: "logistics@euspace.fr",
      company: "European Space Consortium",
    },
    receiver: {
      name: "Indian Space Research Organisation",
      email: "procurement@isro.gov.in",
      company: "Indian Space Research Organisation",
    },
    carrier: "Aerospace Global Logistics",
    status: "Created",
    priority: "High",
    weight: 1250.0,
    dimensions: {
      length: 300,
      width: 200,
      height: 180,
    },
    cost: 15670.5,
    packageCount: 1,
    createdDate: new Date(getCurrentYear(), 0, 18, 10, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 25, 16, 30, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 2800000.0,
    description: "Satellite communication components",
    notes: "Aerospace grade components - clean room packaging required",
    deliveryInstructions:
      "ISRO secure facility - government clearance required",
  },
  {
    id: 21,
    trackingNumber: "AGRI021234567",
    origin: {
      city: "Montevideo",
      country: "Uruguay",
      postalCode: "11100",
    },
    destination: {
      city: "Cairo",
      country: "Egypt",
      postalCode: "11511",
    },
    sender: {
      name: "South American Seed Bank",
      email: "exports@saseedbank.uy",
      company: "South American Seed Bank",
    },
    receiver: {
      name: "Egyptian Ministry of Agriculture",
      email: "imports@agriculture.gov.eg",
      company: "Egyptian Ministry of Agriculture",
    },
    carrier: "Global Agricultural Express",
    status: "Delivered",
    priority: "Medium",
    weight: 85.4,
    dimensions: {
      length: 80,
      width: 60,
      height: 50,
    },
    cost: 1245.8,
    packageCount: 45,
    createdDate: new Date(getCurrentYear(), 0, 8, 9, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 16, 11, 0, 0),
    requiresSignature: true,
    isFragile: false,
    customsValue: 35000.0,
    description: "Drought-resistant crop seeds",
    notes:
      "Government agricultural program - phytosanitary certificate included",
    routeStops: ["Montevideo Port", "Atlantic Route", "Alexandria Port"],
    deliveryInstructions:
      "Ministry warehouse - agricultural inspector required",
  },
  {
    id: 22,
    trackingNumber: "PHARMA022345678",
    origin: {
      city: "Basel",
      country: "Switzerland",
      postalCode: "4001",
    },
    destination: {
      city: "Addis Ababa",
      country: "Ethiopia",
      postalCode: "1000",
    },
    sender: {
      name: "Swiss Global Pharmaceuticals",
      email: "humanitarian@swisspharma.ch",
      company: "Swiss Global Pharmaceuticals",
    },
    receiver: {
      name: "Ethiopian Health Partnership",
      email: "supply@ethhealth.org",
      company: "Ethiopian Health Partnership",
    },
    carrier: "Medical Aid Express",
    status: "In Transit",
    priority: "Urgent",
    weight: 95.7,
    dimensions: {
      length: 100,
      width: 80,
      height: 70,
    },
    cost: 2890.0,
    packageCount: 50,
    createdDate: new Date(getCurrentYear(), 0, 15, 7, 15, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 19, 13, 45, 0),
    requiresSignature: true,
    isFragile: true,
    isHazardous: true,
    customsValue: 125000.0,
    description: "Life-saving medications and vaccines",
    notes:
      "Humanitarian aid - temperature controlled 2-8°C, contains biological substances",
    routeStops: ["Basel Airport", "Dubai Medical Hub", "Addis Ababa Airport"],
    deliveryInstructions:
      "Hospital direct delivery - medical cold chain required",
  },
  {
    id: 23,
    trackingNumber: "OCEAN023456789",
    origin: {
      city: "Tromsø",
      country: "Norway",
      postalCode: "9037",
    },
    destination: {
      city: "Wellington",
      country: "New Zealand",
      postalCode: "6011",
    },
    sender: {
      name: "Arctic Ocean Institute",
      email: "logistics@arcticocean.no",
      company: "Arctic Ocean Institute",
    },
    receiver: {
      name: "Antarctic Research Foundation",
      email: "shipping@antarcticresearch.nz",
      company: "Antarctic Research Foundation",
    },
    carrier: "Polar Research Logistics",
    status: "Returned",
    priority: "Low",
    weight: 156.2,
    dimensions: {
      length: 150,
      width: 100,
      height: 80,
    },
    cost: 4567.25,
    packageCount: 20,
    createdDate: new Date(getCurrentYear(), 0, 5, 11, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 18, 15, 30, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 95000.0,
    description: "Oceanographic research equipment",
    notes: "Returned - weather conditions prevented Antarctic delivery",
    deliveryInstructions: "Research facility - specialized handling required",
  },
  {
    id: 24,
    trackingNumber: "ENERGY024567890",
    origin: {
      city: "Aberdeen",
      country: "Scotland",
      postalCode: "AB10 1AB",
    },
    destination: {
      city: "Stavanger",
      country: "Norway",
      postalCode: "4036",
    },
    sender: {
      name: "Scottish Offshore Engineering",
      email: "marine@scotoffshore.co.uk",
      company: "Scottish Offshore Engineering",
    },
    receiver: {
      name: "Norwegian Petroleum Directorate",
      email: "equipment@npd.no",
      company: "Norwegian Petroleum Directorate",
    },
    carrier: "North Sea Maritime",
    status: "Picked Up",
    priority: "High",
    weight: 3450.8,
    dimensions: {
      length: 600,
      width: 300,
      height: 250,
    },
    cost: 8750.5,
    packageCount: 3,
    createdDate: new Date(getCurrentYear(), 0, 17, 6, 0, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 21, 18, 0, 0),
    requiresSignature: true,
    isFragile: false,
    isHazardous: true,
    customsValue: 450000.0,
    description: "Offshore drilling platform components",
    notes: "Heavy lift cargo - specialized vessel required",
    routeStops: ["Aberdeen Port", "North Sea Route", "Stavanger Marine Base"],
    deliveryInstructions:
      "Marine facility - crane barge required for unloading",
  },
  {
    id: 25,
    trackingNumber: "CULTURE025678901",
    origin: {
      city: "Kyoto",
      country: "Japan",
      postalCode: "602-8570",
    },
    destination: {
      city: "Paris",
      country: "France",
      postalCode: "75001",
    },
    sender: {
      name: "Kyoto Cultural Heritage Foundation",
      email: "international@kyotoculture.jp",
      company: "Kyoto Cultural Heritage Foundation",
    },
    receiver: {
      name: "Musée du Louvre",
      email: "acquisitions@louvre.fr",
      company: "Musée du Louvre",
    },
    carrier: "Cultural Heritage Transport",
    status: "Processing",
    priority: "Medium",
    weight: 45.6,
    dimensions: {
      length: 90,
      width: 60,
      height: 40,
    },
    cost: 5670.0,
    packageCount: 8,
    createdDate: new Date(getCurrentYear(), 0, 16, 13, 30, 0),
    estimatedDeliveryDate: new Date(getCurrentYear(), 0, 23, 10, 0, 0),
    requiresSignature: true,
    isFragile: true,
    customsValue: 850000.0,
    description: "Traditional Japanese ceramics and textiles",
    notes: "Museum exhibition loan - climate controlled transport",
    routeStops: ["Kansai Airport", "Charles de Gaulle Airport"],
    deliveryInstructions:
      "Museum loading dock - curator and conservator required",
  },
];

export const sampleShipments = shipments.slice(0, 10);
