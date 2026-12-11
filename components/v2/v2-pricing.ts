// Edit prices and features here. Prices are in rupees, per month unless a plan sets another unit. Prices other than SF-LIMS are drafts.
export type Plan = { name: string; price: number | null; unit?: string; blurb: string; popular?: boolean; cta: string; features: string[] };
export type Pricing = { confirmed?: boolean; title: string; sub: string; plans: Plan[]; every: string[]; faq: { q: string; a: string }[] };

export const PRICING: Record<string, Pricing> = {
  "sf-lims": {
    confirmed: true,
    title: "Priced for the lab you run today.",
    sub: "Start small and move up when the lab grows. Our team sits with you, sets up your tests and rates, and goes live with you.",
    plans: [
      {
        name: "Starter", price: 650, blurb: "For a lab that is just getting started.", cta: "Get started",
        features: [
          "Patient registration with unique ID and history",
          "Test catalogue with ICMR reference ranges",
          "Result entry with automatic flagging",
          "Reports with WhatsApp delivery",
          "GST-compliant billing and receipts",
          "Role-based access for your team",
        ],
      },
      {
        name: "Growth", price: 2350, blurb: "For a busy lab that wants every step connected.", popular: true, cta: "Get started",
        features: [
          "Everything in Starter, plus",
          "Lab queue with live sample status",
          "Analyzer integration, machine to report",
          "Reagent and consumable stock (FEFO)",
          "Reflex rules and critical value alerts",
          "Partial release and re-run audit trail",
          "Sample rejection with reasons",
        ],
      },
      {
        name: "Enterprise", price: null, blurb: "For labs with several branches.", cta: "Talk to us",
        features: [
          "Everything in Growth, plus",
          "Multi-lab and branch support",
          "Custom integrations",
          "Dedicated onboarding",
        ],
      },
    ],
    every: [
      "Set-up help from our team",
      "Cloud hosted and backed up",
      "WhatsApp report delivery",
      "GST-compliant billing",
      "Updates included",
      "Support by phone and WhatsApp",
    ],
    faq: [
      { q: "How do we get started?", a: "Book a call. We sit with you, set up your tests, rates and team, and go live together." },
      { q: "Can we change plans later?", a: "Yes. Start where you are today and move up when the lab grows." },
      { q: "Will it connect to our analyzer?", a: "Yes, through HL7 where the machine supports it. Tell us the model and we will confirm." },
      { q: "Do we need to buy anything else?", a: "No. Everything listed in your plan is included in the monthly price." },
    ],
  },
};

const EVERY = ["Set-up help from our team", "Cloud hosted and backed up", "Updates included", "Support by phone and WhatsApp"];
const ENT = (extra: string[]): string[] => ["Everything in Growth, plus", ...extra, "Custom integrations", "Dedicated onboarding"];
const FAQ = (what: string): { q: string; a: string }[] => [
  { q: "How do we get started?", a: `Book a call. We sit with you, set up your ${what} and go live together.` },
  { q: "Can we change plans later?", a: "Yes. Start where you are today and move up when you grow." },
  { q: "Do we need to buy anything else?", a: "No. Everything listed in your plan is included in the price." },
  { q: "What if we need something that is not listed?", a: "Tell us. We build with you, and Enterprise is shaped around how you work." },
];

PRICING["sf-inventory-system"] = {
  title: "Priced for the business you run today.", sub: "Start with one shop and move up as you add godowns, suppliers and branches.",
  plans: [
    { name: "Starter", price: 499, blurb: "For one shop getting its stock in order.", cta: "Get started", features: ["GST-compliant invoicing", "Real-time stock tracking", "Mobile-first, fast-tap sales", "Low-stock alerts", "Receivables and payables", "Role-based access"] },
    { name: "Growth", price: 1499, blurb: "For a business with several godowns and suppliers.", popular: true, cta: "Get started", features: ["Everything in Starter, plus", "Multiple warehouses and branches", "Purchase orders and suppliers", "Quotations and sales orders", "Batch tracking with expiry", "Bill of materials", "Credit notes and returns", "Profit and loss reports"] },
    { name: "Enterprise", price: null, blurb: "For several businesses or branches.", cta: "Talk to us", features: ENT(["Multiple business verticals", "Full audit trail"]) },
  ],
  every: EVERY, faq: FAQ("products and stock"),
};
PRICING["smart-cafe-platform"] = {
  title: "Priced for the café you run today.", sub: "Start with ordering and move up as your guests and outlets grow.",
  plans: [
    { name: "Starter", price: 799, blurb: "For a café taking its first online orders.", cta: "Get started", features: ["Online ordering: dine-in, takeaway, delivery", "Menu management", "Real-time order tracking", "Secure OTP login"] },
    { name: "Growth", price: 2499, blurb: "For a busy café that wants to know its guests.", popular: true, cta: "Get started", features: ["Everything in Starter, plus", "Dynamic pricing for happy hours and combos", "Sales and customer analytics", "Location-based café discovery"] },
    { name: "Enterprise", price: null, blurb: "For cafés and restaurant chains.", cta: "Talk to us", features: ENT(["Multiple outlets"]) },
  ],
  every: EVERY, faq: FAQ("menu and outlets"),
};
PRICING["smart-hrms-platform"] = {
  title: "Priced for the team you run today.", sub: "Start with payroll and attendance, and add hiring and performance as the team grows.",
  plans: [
    { name: "Starter", price: 499, blurb: "For a small team getting payroll right.", cta: "Get started", features: ["Automated payroll and statutory compliance", "Biometric attendance and leave", "Employee self-service portal"] },
    { name: "Growth", price: 1999, blurb: "For a growing team that hires and reviews.", popular: true, cta: "Get started", features: ["Everything in Starter, plus", "Recruitment and onboarding", "Performance: KRAs, KPIs and OKRs", "Real-time workforce analytics"] },
    { name: "Enterprise", price: null, blurb: "For several companies or locations.", cta: "Talk to us", features: ENT(["Multiple companies and locations"]) },
  ],
  every: EVERY, faq: FAQ("team and payroll"),
};
PRICING["smart-agriculture-platform"] = {
  title: "Priced for the farm you run today.", sub: "Start with soil and weather, and add satellite views and advice as you grow.",
  plans: [
    { name: "Starter", price: 999, blurb: "For a farm starting with soil and weather.", cta: "Get started", features: ["Soil health monitoring and alerts", "Sensor and weather data in one place"] },
    { name: "Growth", price: 2999, blurb: "For a farm that wants advice on every field.", popular: true, cta: "Get started", features: ["Everything in Starter, plus", "Satellite crop health maps", "Crop and irrigation recommendations"] },
    { name: "Enterprise", price: null, blurb: "For estates and larger farming groups.", cta: "Talk to us", features: ENT(["Carbon accounting and MRV reporting", "API integration"]) },
  ],
  every: EVERY, faq: FAQ("fields and sensors"),
};
PRICING["drone-tea-estate"] = {
  title: "Priced by the acre we fly.", sub: "Pay for the work done on your estate. We agree the schedule together before the first flight.",
  plans: [
    { name: "Survey", price: 120, unit: "acre", blurb: "To see how every block is doing.", cta: "Get a quote", features: ["Aerial crop health mapping", "Estate analytics dashboard", "Mission record for every flight"] },
    { name: "Survey + spray", price: 450, unit: "acre", blurb: "To find the problem and treat it.", popular: true, cta: "Get a quote", features: ["Everything in Survey, plus", "AI-assisted spray planning", "GPS-guided precision spraying", "Digital mission and compliance logs"] },
    { name: "Estate", price: null, blurb: "A seasonal plan across all your blocks.", cta: "Talk to us", features: ["Everything in Survey + spray, plus", "A flight schedule across the season", "Custom reports", "Dedicated onboarding"] },
  ],
  every: ["Planning with our team", "Mission log for every flight", "Reports you can keep", "Support by phone and WhatsApp"],
  faq: [
    { q: "How is it charged?", a: "Per acre flown, at the rate we agree when we plan the schedule together." },
    { q: "Do we need to buy a drone?", a: "No. We bring the drones and the pilots." },
    { q: "Do we get a record of each flight?", a: "Yes. Every mission is logged, so the record is ready whenever you need it." },
    { q: "How do we get started?", a: "Book a call. We walk your estate map with you and plan the first flights together." },
  ],
};
