import {
  BadgeIndianRupee,
  Building,
  Cog,
  Cpu,
  FlaskConical,
  Landmark,
  MapPinned,
  Recycle,
  ScrollText,
  ShieldCheck,
  Shirt,
  Stamp,
  Warehouse,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Hinaya Consultancy",
  shortName: "Hinaya",
  url: "https://hinayaconsultancy.in",
  description:
    "Hinaya Consultancy handles land checks, statutory approvals, government subsidies, project finance, insurance and business registrations for MSMEs and industrial units across Haryana and the NCR.",
  phoneDisplay: "+91 78271 78024",
  phoneHref: "tel:+917827178024",
  whatsappNumber: "917827178024",
  whatsappHref: "https://wa.me/917827178024",
  email: "info@hinayaconsultancy.in",
  emailHref: "mailto:info@hinayaconsultancy.in",
  address: {
    line1: "658, 659, 6th Floor, Satya The Hive",
    line2: "Sector 102, Gurugram",
    region: "Haryana",
    postalCode: "122505",
    full: "658, 659, 6th Floor, Satya The Hive, Sector 102, Gurugram, Haryana - 122505",
  },
  // Confirm with the client before going live.
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  mapsEmbed:
    "https://www.google.com/maps?q=Satya+The+Hive,+Sector+102,+Gurugram,+Haryana+122505&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Satya+The+Hive+Sector+102+Gurugram+Haryana+122505",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceItem = { name: string; desc: string };
export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  intro: string;
  outcome: string;
  items: ServiceItem[];
};

export const services: Service[] = [
  {
    slug: "land-advisory",
    title: "Land Advisory",
    icon: MapPinned,
    short: "Find out what a plot can legally become before you pay for it.",
    intro:
      "A lot of project delays begin at the land stage. Before you sign, we check the zoning, road access, the approvals a plot will need and whether it falls in an incentive zone, so the unit you have in mind can actually be built there.",
    outcome: "A written land report you can take to your family, partners or bank.",
    items: [
      {
        name: "Land due diligence",
        desc: "Zoning, master plan position, road access and encumbrance checks, summarised in a short report.",
      },
      {
        name: "CLU feasibility",
        desc: "Whether a change of land use is possible for your activity, the likely cost and the usual timeline.",
      },
      {
        name: "Site selection",
        desc: "Shortlisting plots and industrial estates against your power, labour, logistics and incentive needs.",
      },
      {
        name: "Land planning & value studies",
        desc: "Layout options and permissible-use studies for land you already own.",
      },
      {
        name: "Registry coordination",
        desc: "Working alongside your advocate and the sub-registrar office so the paperwork closes cleanly.",
      },
    ],
  },
  {
    slug: "statutory-approvals",
    title: "Statutory Approvals",
    icon: Stamp,
    short: "CLU, building plans, pollution consents, fire and factory licences, filed in the right order.",
    intro:
      "Departments expect approvals in a set sequence, and one missing document can hold up everything after it. We plan that sequence, prepare the drawings and documents, file each application and follow it until the approval is issued.",
    outcome: "Every approval tracked on one shared checklist with dates and owners.",
    items: [
      {
        name: "Change of Land Use (CLU)",
        desc: "Applications, site inspections and compliance for converting agricultural land to industrial or commercial use.",
      },
      {
        name: "Building plan approval",
        desc: "Drawing preparation, scrutiny and approval through the relevant planning authority.",
      },
      {
        name: "Consent to Establish & Operate",
        desc: "CTE and CTO from the State Pollution Control Board, including renewals and amendments.",
      },
      {
        name: "Fire NOC",
        desc: "Fire safety planning, provisional and final NOCs, and inspection support.",
      },
      {
        name: "Factory licence & plan approval",
        desc: "Plan approval and factory licensing under the Factories Act, with renewals.",
      },
      {
        name: "Occupation & completion certificates",
        desc: "Final inspections and certificates once construction is complete.",
      },
      {
        name: "Highway & road access permissions",
        desc: "Access permissions from NHAI and PWD for plots that open onto a highway or state road.",
      },
      {
        name: "Forest & environmental clearances",
        desc: "Forest NOCs and environmental clearances where the site or activity requires them.",
      },
      {
        name: "Waste authorisations",
        desc: "Hazardous, plastic, battery and e-waste authorisations for units that generate them.",
      },
      {
        name: "Colony licences",
        desc: "Licences for industrial, commercial and residential plotted colonies.",
      },
      {
        name: "Factory layout review",
        desc: "A pre-construction review of your layout for approval rules and safety norms, before you build.",
      },
    ],
  },
  {
    slug: "subsidies-incentives",
    title: "Subsidies & Incentives",
    icon: BadgeIndianRupee,
    short: "Find out which state and central schemes you qualify for, then get the claim paid.",
    intro:
      "Incentives depend on location, sector, investment size and timing. We map what you qualify for before the money is spent, keep the records each scheme asks for, and follow your claims until they are paid.",
    outcome: "An eligibility map before you invest, and a claim file that holds up to scrutiny.",
    items: [
      {
        name: "Eligibility mapping",
        desc: "A clear list of state and central schemes that apply to your project, with conditions and deadlines.",
      },
      {
        name: "Capital investment subsidy",
        desc: "Claims on eligible investment in plant, machinery and buildings.",
      },
      {
        name: "Interest subsidy",
        desc: "Interest reimbursement on term loans taken for eligible projects.",
      },
      {
        name: "SGST reimbursement",
        desc: "Net SGST reimbursement claims for eligible units, filed and followed up on schedule.",
      },
      {
        name: "Stamp duty & electricity duty benefits",
        desc: "Refunds and exemptions on land registration and power consumption where applicable.",
      },
      {
        name: "Certification & technology reimbursements",
        desc: "Reimbursement of quality certification, testing equipment and technology upgrade costs.",
      },
      {
        name: "Claim filing & disbursement",
        desc: "Documentation, filing, department visits and follow-up until the money reaches your account.",
      },
      {
        name: "Stuck & rejected claims",
        desc: "A fresh look at claims that have stalled, with a plan to get them moving again.",
      },
    ],
  },
  {
    slug: "project-finance",
    title: "Project Finance",
    icon: Landmark,
    short: "Bank-ready project reports and the right loan structure for your unit.",
    intro:
      "Banks move faster when the project report answers their questions before they ask them. We prepare the numbers, approach suitable lenders and stay on the file until sanction and disbursement.",
    outcome: "A loan file that is complete the first time a bank sees it.",
    items: [
      {
        name: "Project reports (DPR) & CMA data",
        desc: "Detailed project reports and CMA data prepared to the standard banks expect.",
      },
      {
        name: "Term loans & working capital",
        desc: "Structuring and placement of term loans, cash credit and overdraft limits.",
      },
      {
        name: "Collateral-free loans",
        desc: "Loans backed by CGTMSE guarantee cover for eligible MSMEs.",
      },
      {
        name: "Balance transfer & top-up",
        desc: "Moving existing loans to better terms, with additional funds where needed.",
      },
      {
        name: "Loan against property",
        desc: "Funding secured against commercial or industrial property.",
      },
      {
        name: "Promoter funding plan",
        desc: "Planning your own contribution and its timing alongside bank funding and subsidies.",
      },
    ],
  },
  {
    slug: "industrial-insurance",
    title: "Industrial Insurance",
    icon: ShieldCheck,
    short: "Cover that fits how your plant actually runs, and help when you need to claim.",
    intro:
      "Most units are either under-insured or paying for cover they do not need. We review your assets and operations, recommend cover from multiple insurers, and stand with you during surveys and claims.",
    outcome: "Cover that matches your real risk, and a claim process you do not handle alone.",
    items: [
      {
        name: "Fire & property",
        desc: "Buildings, plant, machinery and stock against fire and allied perils.",
      },
      {
        name: "Machinery breakdown",
        desc: "Cover for sudden mechanical and electrical breakdown of plant and equipment.",
      },
      {
        name: "Business interruption",
        desc: "Loss of profit cover while operations recover after an insured event.",
      },
      {
        name: "Public & product liability",
        desc: "Third-party injury, property damage and product-related claims.",
      },
      {
        name: "Employees' compensation",
        desc: "Statutory cover for workplace injuries to employees.",
      },
      {
        name: "Marine & transit",
        desc: "Goods in transit, whether inbound raw material or outbound dispatch.",
      },
      {
        name: "Cyber cover",
        desc: "Protection against data breaches, ransomware and related business losses.",
      },
      {
        name: "Claim support",
        desc: "Surveyor coordination, documentation and follow-up until settlement.",
      },
    ],
  },
  {
    slug: "licences-registrations",
    title: "Licences & Registrations",
    icon: ScrollText,
    short: "The registrations every business needs, done once and kept current.",
    intro:
      "Small registrations cause big problems when they lapse. We set them up correctly, keep a renewal calendar for you and make sure nothing expires in the middle of a subsidy claim or bank review.",
    outcome: "One compliance calendar, with reminders well before anything expires.",
    items: [
      {
        name: "Udyam (MSME) registration",
        desc: "MSME registration and updates as your investment and turnover grow.",
      },
      { name: "GST registration", desc: "New registrations, amendments and additional places of business." },
      { name: "FSSAI licence", desc: "Registration and state or central licences for food businesses." },
      { name: "Import Export Code", desc: "IEC registration and updates for businesses trading overseas." },
      {
        name: "Shops & establishment / trade licence",
        desc: "Local registrations required to operate your premises.",
      },
      { name: "EPF & ESIC", desc: "Employer registrations for provident fund and state insurance." },
      {
        name: "ISO & quality certifications",
        desc: "Support with ISO and other certifications, many of which qualify for reimbursement.",
      },
      { name: "Warehouse (WDRA) registration", desc: "Registration of warehouses with the WDRA." },
      {
        name: "Renewals & compliance calendar",
        desc: "Tracking every licence and consent so renewals are filed on time.",
      },
    ],
  },
];

export const totalServiceCount = services.reduce((n, s) => n + s.items.length, 0);

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  blurb: string;
  focus: string[];
};

export const industries: Industry[] = [
  {
    slug: "food-agro",
    name: "Food & Agro Processing",
    icon: Wheat,
    blurb: "Flour and rice mills, dairy, spices, bakeries and cold storage.",
    focus: ["FSSAI licence", "CTE / CTO", "Food processing incentives", "Boiler & fire approvals"],
  },
  {
    slug: "engineering-auto",
    name: "Engineering & Auto Components",
    icon: Cog,
    blurb: "Machine shops, forging, fabrication and component suppliers across the Gurugram–Manesar–Bawal belt.",
    focus: ["Factory licence", "Plan approval", "Capital subsidy", "Machinery finance"],
  },
  {
    slug: "warehousing-logistics",
    name: "Warehousing & Logistics",
    icon: Warehouse,
    blurb: "Warehouses, fulfilment centres, cold chains and transport hubs.",
    focus: ["CLU", "Building plan", "Fire NOC", "WDRA registration", "Highway access"],
  },
  {
    slug: "pharma-chemicals",
    name: "Pharma, Chemicals & Plastics",
    icon: FlaskConical,
    blurb: "Formulations, speciality chemicals, packaging and polymer units.",
    focus: ["Pollution consents", "Hazardous waste authorisation", "Fire NOC", "Environmental clearance"],
  },
  {
    slug: "textiles-apparel",
    name: "Textiles & Apparel",
    icon: Shirt,
    blurb: "Garment exporters, processing houses, home textiles and yarn units.",
    focus: ["SGST reimbursement", "Interest subsidy", "EPF & ESIC", "Import Export Code"],
  },
  {
    slug: "electronics-electricals",
    name: "Electronics & Electricals",
    icon: Cpu,
    blurb: "Assembly lines, cables, lighting, appliances and component manufacturing.",
    focus: ["Factory licence", "Quality certifications", "Technology reimbursement", "Working capital"],
  },
  {
    slug: "recycling-energy",
    name: "Recycling & Clean Energy",
    icon: Recycle,
    blurb: "Plastic and metal recycling, biofuel, solar and waste processing units.",
    focus: ["Waste authorisations", "CTE / CTO", "Green project finance", "Land feasibility"],
  },
  {
    slug: "real-estate-commercial",
    name: "Real Estate & Commercial",
    icon: Building,
    blurb: "Industrial parks, plotted colonies, commercial complexes and hospitality projects.",
    focus: ["Colony licences", "Building plans", "Occupation certificate", "Road access permissions"],
  },
];

export const processSteps = [
  {
    title: "Understand",
    text: "A short call about your site, your business activity and your timelines. No paperwork needed yet.",
  },
  {
    title: "Map",
    text: "We list every approval, incentive and finance route that applies to you, in the order they need to happen.",
  },
  {
    title: "Quote",
    text: "A written scope with timelines and our fee. Government charges are listed separately, at actuals.",
  },
  {
    title: "Assign",
    text: "You get one relationship manager, one shared checklist and one WhatsApp group for the whole project.",
  },
  {
    title: "Execute",
    text: "Each step has a date and an owner. You get regular updates without having to chase anyone.",
  },
  {
    title: "Stay on",
    text: "Renewals, subsidy claims and your next expansion. We keep the file open after the first approval.",
  },
];

export const comparisons = [
  {
    without: "Land is bought first, and zoning problems show up later.",
    withUs: "The plot is checked before you pay the token amount.",
  },
  {
    without: "Approvals are filed out of order, and documents get redone.",
    withUs: "Applications are sequenced from day one.",
  },
  {
    without: "The bank asks for a project report nobody has prepared.",
    withUs: "The DPR is ready alongside the loan application.",
  },
  {
    without: "A subsidy is missed because nobody checked eligibility before investing.",
    withUs: "Eligibility is mapped before any money is spent.",
  },
  {
    without: "Three consultants, and each one blames the others.",
    withUs: "One named owner is accountable for the entire file.",
  },
];

export const homeFaqs = [
  {
    q: "Which areas do you work in?",
    a: "We are based in Gurugram and take on projects across Haryana and the NCR. If your site is in another state, call us anyway. We will tell you honestly whether we can help.",
  },
  {
    q: "Do I need to know which subsidy scheme applies to me?",
    a: "No. Tell us where the site is, what you plan to make or store and roughly how much you are investing. Working out the schemes is our job.",
  },
  {
    q: "When is the right time to contact you?",
    a: "Ideally before you buy land or order machinery. Several incentives and approvals depend on what happens before the investment is made, and those are hard to fix afterwards.",
  },
  {
    q: "Can you take over a file that is already stuck?",
    a: "Yes. Send us what has been filed so far and the latest objection or status. We will review it and tell you what it will take to move it forward.",
  },
  {
    q: "How do you charge?",
    a: "After understanding your project we send a written quote for the agreed scope. Government fees and statutory charges are shown separately and billed at actuals, so you always know what goes where.",
  },
];
