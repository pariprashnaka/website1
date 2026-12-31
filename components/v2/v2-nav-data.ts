/**
 * Single source of truth for the v2 site structure (nav + footer).
 * V2_BASE is "/v2" while the redesign lives beside the old site.
 * On systemfriendly.com (NEXT_PUBLIC_V2_ON_COM=1) v2 lives at the root, so it is "".
 */
export const V2_BASE = process.env.NEXT_PUBLIC_V2_ON_COM === "1" ? "" : "/v2";

export const v2Href = (path: string) => `${V2_BASE}${path}` || "/";

export type NavLeaf = { label: string; href: string; desc?: string };
export type NavItem = { label: string; href: string; children?: NavLeaf[] };

export const NAV: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "SF-Inventory System", href: "/products/sf-inventory-system", desc: "Stock, GST billing, suppliers" },
      { label: "SF-Lab Information Management System", href: "/products/sf-lims", desc: "Pathology labs, sample to report" },
      { label: "SF-Hospital Management System", href: "/products/sfhms", desc: "Hospitals, booking to billing" },
      { label: "SF-Café Platform", href: "/products/smart-cafe-platform", desc: "Direct ordering and operations" },
      { label: "SF-HRMS Platform", href: "/products/smart-hrms-platform", desc: "Attendance, leave, payroll" },
      { label: "SF-Agriculture Platform", href: "/products/smart-agriculture-platform", desc: "Soil, weather, satellite data" },
      { label: "SF-Drone Service", href: "/products/drone-tea-estate", desc: "Aerial services for tea estates" },
    ],
  },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Services", href: "/services" },
  {
    label: "Resources",
    href: "/case-studies",
    children: [
      { label: "Case Studies", href: "/case-studies", desc: "Real operations, real results" },
      { label: "Blog", href: "/blog", desc: "Articles and data on running operations" },
      { label: "Free tools", href: "/tools", desc: "GST, reorder point and PF & ESI calculators" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const NAV_CTA = { label: "Talk to us", href: "/contact" };

export const FOOTER_COLUMNS: { title: string; links: NavLeaf[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Platform", href: "/products" },
      { label: "SF-Inventory System", href: "/products/sf-inventory-system" },
      { label: "SF-Lab Information Management System", href: "/products/sf-lims" },
      { label: "SF-Hospital Management System", href: "/products/sfhms" },
      { label: "SF-Café Platform", href: "/products/smart-cafe-platform" },
      { label: "SF-HRMS Platform", href: "/products/smart-hrms-platform" },
      { label: "SF-Agriculture Platform", href: "/products/smart-agriculture-platform" },
      { label: "SF-Drone Service", href: "/products/drone-tea-estate" },
      { label: "Use cases", href: "/use-cases" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "SaaS Development", href: "/services/saas" },
      { label: "ERP Solutions", href: "/services/erp" },
      { label: "AI Solutions", href: "/services/ai" },
      { label: "Cloud Engineering", href: "/services/cloud" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partner with us", href: "/partner" },
      { label: "Free tools", href: "/tools" },
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
