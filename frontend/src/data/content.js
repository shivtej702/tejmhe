const U = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const P = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const HERO_IMAGE = U("1714627798569-b3e36d409c4b", 2000);
export const HERO_IMAGE_ALT =
  "Forklift operating inside an industrial warehouse — TEJ MHE material handling equipment, Pune";

export const RENTAL_ITEMS = [
  {
    slug: "electric-forklift",
    name: "Electric Forklift",
    capacity: "1 to 5 Ton",
    description:
      "Electric forklifts for indoor warehouse operations and material handling applications.",
    image: P(14688876),
    alt: "Electric forklift handling pallets inside an indoor warehouse",
  },
  {
    slug: "diesel-forklift",
    name: "Diesel Forklift",
    capacity: "2 to 10 Ton",
    description:
      "Diesel forklifts for industrial material handling and outdoor operations.",
    image: P(29480727),
    alt: "Diesel forklift parked at an industrial yard for heavy material handling",
  },
  {
    slug: "vna-forklift",
    name: "VNA Forklift",
    capacity: "Very Narrow Aisle",
    description:
      "Very Narrow Aisle forklifts for warehouse operations requiring efficient movement in narrow storage aisles.",
    image: U("1721937127582-ed331de95a04"),
    alt: "VNA forklift operating between narrow warehouse racking aisles",
  },
  {
    slug: "stacker",
    name: "Stacker",
    capacity: "Warehouse Stacking",
    description:
      "Stackers for lifting, stacking, and moving palletized materials in warehouse environments.",
    image: P(30824313),
    alt: "Stacker lifting and stacking palletized materials in a warehouse",
  },
  {
    slug: "reach-truck",
    name: "Reach Truck",
    capacity: "All Types",
    description:
      "Different types of reach trucks for warehouse storage, rack handling, and high-level material movement.",
    image: U("1740914994657-f1cdffdc418e"),
    alt: "Reach truck lifting a pallet into high warehouse racking",
  },
  {
    slug: "hand-pallet-truck",
    name: "Hand Pallet Truck",
    capacity: "Manual Handling",
    description:
      "Manual pallet handling equipment for moving materials across warehouse and industrial floors.",
    image: P(34585139),
    alt: "Hand pallet truck moving pallets on industrial floors",
  },
];

export const SALE_ITEMS = [
  {
    slug: "forklifts",
    name: "Forklifts",
    category: "Equipment",
    description:
      "Different forklift types — electric forklifts, diesel forklifts and other forklift models.",
    image: U("1620388640785-892616248ec8"),
    alt: "Forklift available for sale at TEJ MHE",
  },
  {
    slug: "stackers",
    name: "Stackers",
    category: "Equipment",
    description: "Different types of stackers for warehouse and industrial material handling.",
    image: U("1645736315000-6f788915923b"),
    alt: "Stacker for sale operating between warehouse racks",
  },
  {
    slug: "hand-pallet-trucks",
    name: "Hand Pallet Trucks",
    category: "Manual MHE",
    description: "Manual pallet handling equipment for moving materials across industrial floors.",
    image: U("1712159208614-45b35e53b0cc"),
    alt: "Hand pallet truck product photograph",
  },
  {
    slug: "tyre-forklifts",
    name: "Tyre Forklifts",
    category: "Tyres",
    description: "Forklift tyres and related tyre products.",
    image: U("1643968355224-8b105da7bf6f"),
    alt: "Heavy forklift tyre close-up",
  },
  {
    slug: "forklift-spare-parts",
    name: "Forklift Spare Parts",
    category: "Spares",
    description: "Forklift-related spare parts and components.",
    image: P(39994421),
    alt: "Industrial spare parts and bearings for forklifts",
  },
  {
    slug: "forklift-accessories",
    name: "Forklift Accessories",
    category: "Accessories",
    description: "Forklift attachments and accessories.",
    image: U("1524514587686-e2909d726e9b"),
    alt: "Forklift attachments, accessories and components",
  },
  {
    slug: "other-materials",
    name: "Other Forklift-Related Materials",
    category: "Materials",
    description: "Other forklift-related materials and equipment.",
    image: P(12234109),
    alt: "Forklift-related materials stored on industrial shelving",
  },
];

export const SERVICES = [
  {
    id: "rental",
    badge: "On Rent",
    title: "Equipment Rental",
    description:
      "Flexible rental solutions for forklifts and warehouse material handling equipment. Find suitable equipment for your short-term and long-term operational requirements.",
    cta: "Explore Rental Equipment",
    to: "/rentals",
    image: P(36398150, 1100),
    alt: "Forklift rented for warehouse material handling operations",
    accent: "yellow",
  },
  {
    id: "sale",
    badge: "For Sale",
    title: "Equipment Sales",
    description:
      "Explore our range of forklifts, stackers, pallet trucks, tyres, spare parts, and other material handling equipment.",
    cta: "Explore Equipment for Sale",
    to: "/sales",
    image: P(29491416, 1100),
    alt: "Diesel forklift available for purchase from TEJ MHE",
    accent: "orange",
  },
];

export const WHY_POINTS = [
  {
    icon: "Layers",
    title: "Wide Equipment Range",
    desc: "A wide range of material handling equipment — from forklifts and reach trucks to pallet trucks, tyres and spare parts.",
  },
  {
    icon: "ArrowLeftRight",
    title: "Rental & Purchase Solutions",
    desc: "Choose equipment on rent or purchase it outright — whichever suits your operation and budget.",
  },
  {
    icon: "SlidersHorizontal",
    title: "Different Industrial Requirements",
    desc: "Equipment options matched to different industrial requirements, capacities and applications.",
  },
  {
    icon: "Warehouse",
    title: "Warehouses & Manufacturing",
    desc: "Solutions for warehouses, manufacturing facilities and other industrial operations.",
  },
  {
    icon: "Headset",
    title: "Customer-Focused Assistance",
    desc: "Customer-focused assistance to help you identify the right equipment for your operations.",
  },
  {
    icon: "ClipboardCheck",
    title: "Easy Quotation Process",
    desc: "An easy quotation and enquiry process — enquire on any equipment and continue directly on WhatsApp.",
  },
];

export const INDUSTRIES = [
  {
    slug: "warehousing",
    name: "Warehousing & Storage",
    description:
      "Electric forklifts, reach trucks and stackers for storage, racking and pallet movement.",
    image: U("1689942010216-dc412bb1e7a9", 800),
    alt: "Warehouse storage racking with material handling equipment",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing Industries",
    description:
      "Diesel and electric forklifts for handling raw materials, components and finished goods.",
    image: U("1610891015188-5369212db097", 800),
    alt: "Manufacturing facility production floor",
  },
  {
    slug: "logistics",
    name: "Logistics & Transportation",
    description: "Reliable equipment for loading, unloading and movement of consignments.",
    image: P(35501717, 800),
    alt: "Logistics fleet parked at a transportation hub",
  },
  {
    slug: "distribution",
    name: "Distribution Centres",
    description:
      "Pallet trucks and stackers to keep fast-moving distribution operations efficient.",
    image: P(1267327, 800),
    alt: "Forklift unloading goods at a distribution centre loading dock",
  },
  {
    slug: "construction",
    name: "Construction & Infrastructure",
    description:
      "Diesel forklifts suited to construction sites, material yards and infrastructure projects.",
    image: P(5504388, 800),
    alt: "Cranes at a construction and infrastructure site",
  },
  {
    slug: "industrial",
    name: "Industrial Facilities",
    description: "Material handling support for plants and industrial facilities of every scale.",
    image: U("1496247749665-49cf5b1022e9", 800),
    alt: "Interior of a large industrial facility",
  },
];

const A = "https://customer-assets-wrfwihn1.emergentagent.net/job_tejmhe-equipment--206yili6/artifacts/";

export const ABOUT_IMAGES = {
  main: `${A}05dda478d4fba977_WhatsApp%20Image%202026-12-22%20at%2012.05.51%20PM.jpeg`,
  mainAlt: "New forklifts at the TEJ MHE facility, Pune",
  secondary: `${A}842098a1c282360e_WhatsApp%20Image%202026-12-22%20at%2012.07.59%20PM.jpeg`,
  secondaryAlt: "Forklift with raised mast inside a customer warehouse",
};

export const WORKSHOP_IMAGES = [
  {
    slug: "engine-work",
    src: `${A}22e8af59dd2cf715_WhatsApp%20Image%202026-12-22%20at%2012.09.54%20PM.jpeg`,
    alt: "Team handling a crankshaft during heavy equipment engine work",
    caption: "Engine & heavy component work",
    wide: true,
  },
  {
    slug: "controller-repair",
    src: `${A}b08e5d539e4d9168_WhatsApp%20Image%202026-12-22%20at%2012.07.08%20PM.jpeg`,
    alt: "Forklift controller circuit board opened for servicing",
    caption: "Controller board servicing",
  },
  {
    slug: "motor-wiring",
    src: `${A}935c4a8e7d62c6e1_WhatsApp%20Image%202026-12-22%20at%2012.35.36%20PM.jpeg`,
    alt: "Electric forklift drive motor and wiring harness",
    caption: "Drive motor & wiring",
  },
  {
    slug: "on-site",
    src: `${A}842098a1c282360e_WhatsApp%20Image%202026-12-22%20at%2012.07.59%20PM.jpeg`,
    alt: "Forklift working in a warehouse storing cable drums",
    caption: "Equipment on site",
  },
];
