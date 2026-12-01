import { imageUrl } from "./media";
export type Kind = "tractor" | "implement" | "part" | "service" | "finance";

export type Product = {
  id: string;
  kind: Kind;
  name: string;
  category: string;
  badge: string;
  price: number | null;
  mrp: number | null;
  images: string[];
  summary: string;
  specs: [string, string][];
  features: string[];
  warranty: string;
  serviceIntervals: string[];
};

const T1 = "/img/tractor-01.jfif";
const T2 = "/img/tractor-02.jfif";

/** 10 gallery slots for a tractor carousel, alternating the available photos. */
const tractorImages = (first: string) =>
  Array.from({ length: 10 }, (_, i) => (i % 2 === 0 ? first : first === T1 ? T2 : T1));

type TractorSeed = [id: string, name: string, series: string, hp: number, cc: number, lift: number, drive: string, gears: string, price: number, mrp: number];

const tractorSeeds: TractorSeed[] = [
  ["3028en", "3028EN", "Specialty Series", 28, 1500, 910, "4WD", "8F + 8R", 595000, 640000],
  ["5036d", "5036D", "D Series", 36, 2100, 1600, "2WD", "8F + 4R Collarshift", 480000, 525000],
  ["5039d", "5039D PowerPro", "D Series", 41, 2900, 1600, "2WD", "8F + 4R Collarshift", 620000, 668000],
  ["5105", "5105", "D Series", 40, 2900, 1600, "2WD / 4WD", "8F + 4R Collarshift", 640000, 690000],
  ["5042d", "5042D PowerPro", "D Series", 44, 2900, 1600, "2WD", "8F + 4R", 675000, 725000],
  ["5045d", "5045D GearPro", "D Series", 46, 2900, 1800, "2WD / 4WD", "12F + 4R", 735000, 790000],
  ["5205", "5205 GearPro", "D Series", 48, 2900, 1800, "2WD / 4WD", "12F + 4R", 780000, 835000],
  ["5050d", "5050D", "D Series", 50, 2900, 1800, "2WD / 4WD", "8F + 4R", 800000, 860000],
  ["5210", "5210 GearPro", "E Series", 50, 2900, 2000, "2WD / 4WD", "12F + 4R", 865000, 925000],
  ["5055e", "5055E", "E Series", 55, 2900, 2000, "2WD / 4WD", "9F + 3R", 905000, 965000],
  ["5310", "5310 PowerTech", "E Series", 57, 2900, 2500, "2WD / 4WD", "12F + 4R GearPro", 960000, 1030000],
  ["5060e", "5060E", "E Series", 60, 2900, 2500, "2WD / 4WD", "12F + 12R PowrReverser", 1050000, 1125000],
  ["5405", "5405 GearPro", "E Series", 63, 2900, 2500, "2WD / 4WD", "12F + 4R", 1095000, 1170000],
  ["5075e", "5075E", "E Series", 75, 2900, 2500, "4WD", "12F + 12R PowrReverser", 1380000, 1475000],
  ["5130m", "5130M", "5M Series", 130, 4500, 3500, "4WD", "Powr8 32F + 16R", 3150000, 3350000],
  ["3036en", "3036EN", "Specialty Series", 36, 1600, 910, "4WD", "8F + 8R", 690000, 740000],
];

const tractors: Product[] = tractorSeeds.map(([id, name, series, hp, cc, lift, drive, gears, price, mrp], i) => ({
  id,
  kind: "tractor",
  name: `John Deere ${name}`,
  category: series,
  badge: `${hp} HP`,
  price,
  mrp,
  images: tractorImages(i % 2 === 0 ? T1 : T2),
  summary: `The John Deere ${name} is a ${hp} HP ${series} tractor built for Nimar farms — strong pulling power, ${lift} kgf lift and low fuel use for tillage, sowing and haulage.`,
  specs: [
    ["Engine power", `${hp} HP`],
    ["Engine capacity", `${cc} cc`],
    ["Rated RPM", hp >= 100 ? "2200 RPM" : "2100 RPM"],
    ["Cylinders", hp >= 100 ? "4, Turbo" : hp >= 40 ? "3" : "3"],
    ["Lift capacity", `${lift} kgf`],
    ["Drive", drive],
    ["Transmission", gears],
    ["PTO power", `${Math.round(hp * 0.86)} HP`],
    ["Brakes", "Oil-immersed disc"],
    ["Steering", "Power steering"],
    ["Fuel tank", hp >= 100 ? "220 L" : hp >= 50 ? "71 L" : "60 L"],
    ["Clutch", "Dual clutch"],
  ],
  features: [
    "Genuine John Deere PowerTech engine",
    "Oil-immersed disc brakes for safer braking",
    "Comfortable deluxe seat with adjustable backrest",
    "Collarshift / GearPro transmission for smooth shifting",
    "Heavy-duty front axle for loader and haulage work",
    "Low maintenance with long service intervals",
  ],
  warranty: "5 years / 5000 hours standard John Deere warranty (whichever comes first).",
  serviceIntervals: ["1st service — 50 hours", "2nd service — 250 hours", "Regular service — every 250 hours", "Major service — every 1000 hours"],
}));

type Seed = [id: string, name: string, category: string, image: string, summary: string, price: number | null, mrp: number | null];

const build = (kind: Kind, seeds: Seed[], badge: string, extra: (s: Seed) => Partial<Product>): Product[] =>
  seeds.map((s) => {
    const [id, name, category, image, summary, price, mrp] = s;
    return {
      id, kind, name, category, badge, price, mrp,
      images: [image, image, image, image],
      summary,
      specs: [["Category", category]],
      features: [],
      warranty: "As per John Deere policy. Ask our team for details.",
      serviceIntervals: [],
      ...extra(s),
    };
  });

const implementSeeds: Seed[] = [
  ["mat", "Multi Application Tillage Unit", "Land Preparation", "/img/impliment-01.avif", "Multipurpose implement for weeding, soil loosening, ridging, tillage and bund forming.", 145000, 160000],
  ["mb-plough", "Delux MB Plough", "Land Preparation", "/img/delux-md-plough.avif", "Breaks hardpan, loosens, mixes and turns soil efficiently.", 72000, 80000],
  ["chisel-plough", "Chisel Plough", "Land Preparation", "/img/chiselplough.avif", "Developed for primary and secondary tillage applications.", 48000, 54000],
  ["rotary-tiller", "Rotary Tiller Series", "Land Preparation", "/img/impliment-02.avif", "Rotary Tiller 1000 and 5000 series work as primary and secondary implements.", 118000, 132000],
  ["ridger", "Ridger", "Land Preparation", "/img/ridger.avif", "Makes ridges for sugarcane, potato, chilli and banana.", 32000, 36000],
  ["cultivator", "Cultivator", "Land Preparation", "/img/cultivator.jfif", "Deep penetration and thorough soil mixing.", 38000, 43000],
  ["super-seeder", "Super Seeder", "Sowing and Planting", "/img/super-seeder.webp", "Tills and sows in one pass — saves time and diesel.", 265000, 290000],
  ["seed-drill", "Seed cum Fertilizer Drill", "Sowing and Planting", "/img/seed-cum-fertilizer-drill.jfif", "Accurate sowing with fertilizer placement.", 68000, 76000],
  ["planter", "Mechanical Planter", "Sowing and Planting", "/img/mechanical-planter.jfif", "Multi-crop planter with accurate seed spacing.", 95000, 105000],
  ["puddler", "Puddler Cum Leveler", "Land Preparation", "/img/impliment-02.avif", "Puddling and leveling in wet paddy fields.", 56000, 62000],
  ["laser-leveler", "Laser Leveler", "Land Preparation", "/img/impliment-01.avif", "Levels fields for better water distribution.", 310000, 340000],
  ["potato-digger", "GreenSystem Potato Digger", "Harvest", "/img/impliment-02.avif", "Trailed digger that speeds up potato harvesting.", 125000, 138000],
];

const partSeeds: Seed[] = [
  ["genuine-parts", "Genuine John Deere Parts", "Original equipment", "/img/genuine-john-deere-parts.jpg", "Original parts made for John Deere equipment and tested for endurance.", null, null],
  ["reman", "Reman Parts", "Restored performance", "/img/parta-01.avif", "Remanufactured parts restored to original performance specifications.", null, null],
  ["alternative", "Alternative Parts", "Value options", "/img/parts-genuiness-check.avif", "Value parts for older John Deere equipment.", null, null],
  ["engine-parts", "Engine Parts", "Core maintenance", "/img/engine-parts.avif", "Engine spares for dependable daily work.", 1200, 1450],
  ["filters", "Filters Kit", "Cleaner operation", "/img/filters.avif", "Oil, fuel, air and hydraulic filters to protect your engine.", 1850, 2100],
  ["lubricants", "Lubricants", "Longer equipment life", "/img/lubricants.avif", "John Deere oils and greases for scheduled service.", 2400, 2700],
  ["accessories", "Accessories and FIK", "Useful add-ons", "/img/accessories-and-fik.avif", "Accessories and field installation kits.", 3500, 3900],
  ["battery", "Tractor Battery", "Electricals", "/img/genuine-john-deere-parts.jpg", "Maintenance-free battery for reliable starts.", 7800, 8600],
];

const serviceSeeds: Seed[] = [
  ["periodic", "Periodic Maintenance Service", "Workshop", "/img/filters.avif", "Scheduled service at 50, 250 and every 250 hours with genuine parts.", 2500, 3000],
  ["doorstep", "Doorstep Service", "Field support", "/img/tractor-01.jfif", "Our mobile van and technician come to your farm.", 999, 1499],
  ["engine-overhaul", "Engine Overhaul", "Workshop", "/img/engine-parts.avif", "Complete engine overhaul by certified John Deere technicians.", null, null],
  ["hydraulic", "Hydraulic Repair", "Workshop", "/img/parta-01.avif", "Diagnosis and repair of lift and hydraulic systems.", null, null],
  ["amc", "Annual Maintenance Contract", "Plans", "/img/lubricants.avif", "Fixed yearly plan covering all scheduled services.", 9999, 12500],
  ["extended-warranty", "Extended Warranty", "Plans", "/img/genuine-john-deere-parts.jpg", "Extra years of protection after the standard warranty.", null, null],
  ["pre-season", "Pre-Season Check-up Camp", "Camps", "/img/tractor-02.jfif", "Free check-up camps before kharif and rabi seasons.", 0, 500],
  ["jdlink", "JDLink Connectivity", "Technology", "/img/accessories-and-fik.avif", "Track location, hours and service alerts on your phone.", null, null],
];

const financeSeeds: Seed[] = [
  ["tractor-loan", "New Tractor Loan", "John Deere Financial", "/img/tractor-01.jfif", "Up to 90% funding with flexible EMIs matched to crop seasons.", null, null],
  ["implement-loan", "Implement Loan", "John Deere Financial", "/img/impliment-01.avif", "Finance for GreenSystem implements with quick approval.", null, null],
  ["used-tractor", "Used Tractor Loan", "John Deere Financial", "/img/tractor-02.jfif", "Loans for pre-owned tractors at attractive rates.", null, null],
  ["refinance", "Loan Against Tractor", "John Deere Financial", "/img/tractor-01.jfif", "Get funds using your existing tractor as security.", null, null],
  ["exchange", "Exchange Offer", "Exchange", "/img/tractor-02.jfif", "Exchange your old tractor of any brand at the best value.", null, null],
  ["insurance", "Tractor Insurance", "Insurance", "/img/genuine-john-deere-parts.jpg", "Comprehensive insurance with easy claim support.", null, null],
];

const implementsList = build("implement", implementSeeds, "GreenSystem", (s) => ({
  specs: [["Category", s[2]], ["Suitable tractor", "35 HP and above"], ["Brand", "John Deere GreenSystem"]],
  features: ["Heavy-duty build for Nimar soils", "Easy hitching to John Deere tractors", "Low maintenance design"],
  warranty: "1 year manufacturer warranty.",
}));
const partsList = build("part", partSeeds, "Genuine", () => ({
  specs: [["Brand", "John Deere"], ["Fitment", "Confirm by tractor model"]],
  features: ["Exact fit for John Deere machines", "Available at all Aryan branches"],
}));
const servicesList = build("service", serviceSeeds, "Service", (s) => ({
  specs: [["Type", s[2]], ["Available at", "Punasa, Khandwa, Harsud, Burhanpur"]],
  features: ["Certified John Deere technicians", "Genuine parts only", "Service record updated"],
  serviceIntervals: ["1st service — 50 hours", "Regular service — every 250 hours"],
}));
const financeList = build("finance", financeSeeds, "Finance", (s) => ({
  specs: [["Provider", s[2]], ["Tenure", "Up to 5 years"], ["Repayment", "Monthly / Quarterly / Half-yearly"]],
  features: ["Minimal documents", "Quick approval", "EMIs matched to harvest cycles"],
  warranty: "Terms as per finance partner.",
}));

const withMedia = (items: Product[]) => items.map((p) => ({ ...p, images: p.images.map(imageUrl) }));

export const catalog: Record<Kind, Product[]> = {
  tractor: withMedia(tractors),
  implement: withMedia(implementsList),
  part: withMedia(partsList),
  service: withMedia(servicesList),
  finance: withMedia(financeList),
};

export const findProduct = (kind: Kind, id: string) => catalog[kind].find((p) => p.id === id);

export const BOOKING_RATE = 0.1;
export const bookingAmount = (price: number) => Math.round(price * BOOKING_RATE);
export const discountPercent = (price: number, mrp: number) => (mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);
export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");

export const detailRoute = {
  tractor: "/tractor-details/$id",
  implement: "/implements-details/$id",
  part: "/parts-details/$id",
  service: "/service-details/$id",
  finance: "/jdffinance-details/$id",
} as const satisfies Record<Kind, string>;
export const listRoute = {
  tractor: "/tractors",
  implement: "/implements",
  part: "/parts",
  service: "/services",
  finance: "/jdffinance",
} as const satisfies Record<Kind, string>;
