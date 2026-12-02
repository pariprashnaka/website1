export type Tool = { slug: string; name: string; h1: string; desc: string; title: string; faq: { q: string; a: string }[] };

export const TOOLS: Tool[] = [
  {
    slug: "gst-invoice-calculator",
    name: "GST invoice calculator",
    h1: "GST invoice calculator",
    desc: "Add GST to a price or take it out of a GST-inclusive price. See CGST, SGST and IGST split instantly.",
    title: "GST Calculator for Invoices (CGST, SGST, IGST) — Free",
    faq: [
      { q: "How is GST added to a price?", a: "GST amount = price × rate ÷ 100. The invoice total is price plus GST amount." },
      { q: "How do I remove GST from a GST-inclusive price?", a: "Base price = inclusive price × 100 ÷ (100 + rate). The difference is the GST amount." },
      { q: "When is IGST charged instead of CGST and SGST?", a: "IGST applies when supplier and buyer are in different states. Within one state, the rate is split equally into CGST and SGST." },
    ],
  },
  {
    slug: "reorder-point-calculator",
    name: "Reorder point calculator",
    h1: "Reorder point calculator",
    desc: "Find the stock level at which to reorder, from your daily sales, supplier lead time and safety stock.",
    title: "Reorder Point Calculator for Inventory — Free",
    faq: [
      { q: "What is the reorder point formula?", a: "Reorder point = average daily sales × lead time in days + safety stock." },
      { q: "What is safety stock?", a: "Extra units you keep for days when sales run higher than usual or the supplier is late." },
      { q: "How do I choose safety stock?", a: "A simple way is average daily sales × the number of extra days of cover you want, for example 3 to 7 days." },
    ],
  },
  {
    slug: "pf-esi-calculator",
    name: "PF & ESI payroll calculator",
    h1: "PF & ESI calculator",
    desc: "Employee and employer PF and ESI contributions, and take-home pay, from monthly wages.",
    title: "PF & ESI Calculator for Salary (Employee + Employer) — Free",
    faq: [
      { q: "What are the PF rates?", a: "Employee 12% and employer 12% of PF wages (basic + DA), calculated on a wage ceiling of ₹15,000 unless higher wages are opted in." },
      { q: "What are the ESI rates?", a: "Employee 0.75% and employer 3.25% of gross wages, for employees earning up to ₹21,000 a month (₹25,000 for persons with disabilities)." },
      { q: "Are these figures final?", a: "They are an estimate using the published rates and ceilings. Confirm with your accountant or the EPFO and ESIC portals before filing." },
    ],
  },
];
