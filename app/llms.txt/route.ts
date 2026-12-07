import {
  PRODUCT_STYLE_ROUTES,
  STYLE_HUB_PATHS,
  TYPES_CATEGORY_PATHS,
} from "@/shared/productStyleRoutes";

const BASE = "https://www.summitbuildings.com";

const PRODUCT_NOTES: Record<string, string> = {
  "economy-shed": "Lowest cost per square foot. Horizontal metal siding only. Utility or lofted barn.",
  "budget-pro-utility": "Painted Budget Pro+ A-frame utility. 6 foot 4.5 inch walls, 5/8 inch T&G subfloor, 2-year craftsmanship warranty.",
  "budget-pro-lofted-barn": "Painted Budget Pro+ gambrel roof with overhead loft. 6 foot 4.5 inch walls, 2-year craftsmanship warranty.",
  "metal-utility": "Metal Building Series A-frame utility. Vertical-rib 40-year metal panels, 7 foot 9 inch walls, 24 inch O.C. framing, 3/4 inch T&G subfloor, 5-year craftsmanship & 40-year metal warranty.",
  "metal-lofted-barn": "Metal Building Series gambrel lofted barn. Vertical-rib 40-year metal panels, 6 foot 7.5 inch walls, overhead loft(s), 24 inch O.C. framing, 3/4 inch T&G subfloor, 5-year craftsmanship & 40-year metal warranty.",
  "pro-utility-shed": "Painted LP SmartSide, 7 foot 9.5 inch walls, 5/12 pitch, ridge & gable vents, 3/4 inch T&G Advantech floor.",
  "pro-lofted-barn": "Best seller. 6 foot 7.5 inch walls, overhead storage loft, 3/4 inch T&G Advantech floor, classic barn styling.",
  cabin: "Painted Pro Series Cabin. LP SmartSide, 4 foot porch, 3 single-pane windows, overhead lofts.",
  "barn-cabin": "Painted Pro Series Lofted Barn Cabin. LP SmartSide, 4 foot porch, 3 single-pane windows, 50-year siding & 40-year roof warranty.",
  "modern-shed": "Single slope roof. LP SmartSide, 6 inch overhangs.",
  garage: "Painted Pro Series Garage. 9x7 insulated overhead door, 7 foot 9.5 inch walls, 12 inch O.C. floor joists, 16 inch O.C. framing.",
  "lofted-garage": "Painted Pro Series Lofted Garage. 9x7 insulated overhead door, overhead loft, 6 foot 7.5 inch walls, 12 inch O.C. floor joists, 16 inch O.C. framing.",
  "metal-garage": "Metal Building Series Garage. 9x7 roll-up door standard (insulated overhead optional), 7 foot 9 inch walls, 12 inch O.C. floor joists, 24 inch O.C. framing, 40-year metal warranty.",
  carports: "Steel carports and RV covers. Hurricane and tornado rated options.",
};

const HUB_NOTES: Record<string, string> = {
  "/styles": "All building styles. Canonical starting point for the catalog.",
  "/styles/utility": "A-frame / utility roof style hub.",
  "/styles/barn": "Gambrel / barn roof style hub. Not the /barn ads page.",
  "/styles/modern": "Single slope / modern roof style hub.",
  "/styles/greenhouse": "Greenhouses.",
  "/styles/animal-shelters": "Animal shelters, dog kennels, chicken coops.",
};

function abs(path: string): string {
  return `${BASE}${path}`;
}

function productLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function GET() {
  const products = PRODUCT_STYLE_ROUTES.map((r) => {
    const path = `/styles/${r.slug}`;
    const note = PRODUCT_NOTES[r.slug] || "Product page.";
    return `- [${productLabel(r.slug)}](${abs(path)}): ${note}`;
  }).join("\n");

  const hubs = STYLE_HUB_PATHS.map((path) => {
    const name =
      path === "/styles"
        ? "All styles"
        : path.split("/").pop()!.replace(/-/g, " ");
    const label = name.replace(/\b\w/g, (c) => c.toUpperCase());
    return `- [${label}](${abs(path)}): ${HUB_NOTES[path] || "Style hub."}`;
  }).join("\n");

  const browse = TYPES_CATEGORY_PATHS.map((path) => {
    const label =
      path === "/types"
        ? "Browse by use"
        : path.replace("/types/", "").replace(/-/g, " ");
    const titled = label.replace(/\b\w/g, (c) => c.toUpperCase());
    return `- [${titled}](${abs(path)}): Secondary browse. Product cards go to /styles/{slug}.`;
  }).join("\n");

  const body = `# Summit Portable Buildings

> Portable storage sheds, barns, cabins, and garages hand-crafted in Farmington, Missouri. Free delivery within 50 miles in Missouri, Illinois, Kentucky, and Arkansas. Phone 573-747-4700.

Canonical product URLs are https://www.summitbuildings.com/styles/{slug}. Older paths such as /economy-shed and /types/basic-storage/economy-shed redirect there. Live lot inventory is on ShedSuite, not this domain. /barn is a traditional-shed landing page, not the barn style hub.

## Products

${products}

## Building styles

${hubs}

## Company

- [Rent to own](${abs("/rent-to-own")}): No credit check, 90 days same as cash, no early payoff, 24 to 60 month terms.
- [Financing](${abs("/financing")}): Upgrade installment loans with approved credit. Rent to own details also live at /rent-to-own.
- [Contact](${abs("/contact-us")}): Lot address, phone, quote form.
- [About](${abs("/about-us")}): Company, warranties, how buildings are built.
- [Buyers guide](${abs("/buyers-guide")}): How to choose a portable building.
- [Traditional A-frame sheds](${abs("/traditional-sheds")}): Utility-style sheds overview.
- [Gallery](${abs("/gallery")}): Photos.

## Optional

${browse}
- [Homepage](${abs("/")}): Farmington dealer, delivery area, start here.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
