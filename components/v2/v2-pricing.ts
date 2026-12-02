// Edit prices and features here. Prices are per month, in rupees.
export type Plan = { name: string; price: number | null; unit?: string; blurb: string; popular?: boolean; cta: string; features: string[] };
export type Pricing = { title: string; sub: string; plans: Plan[]; every: string[]; faq: { q: string; a: string }[] };

export const PRICING: Record<string, Pricing> = {
  "sf-lims": {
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
