/** Reading trails: a real question a visitor has, answered by a short ordered path of articles. */
export type Trail = { id: string; q: string; intro: string; slugs: string[] };

export const TRAILS: Trail[] = [
  { id: "gst", q: "Is my GST and compliance set up right?", intro: "Start with the rates, then the rules that quietly cost small businesses money.",
    slugs: ["gst-2-0-new-rates-item-master-audit", "gst-compliant-inventory-software-features", "msme-45-day-payment-rule-supplier-payments", "new-labour-codes-payroll-hr-checklist-india", "dpdp-rules-2025-small-business-compliance-checklist"] },
  { id: "buy", q: "Should I build or buy my software?", intro: "From what SaaS even is, to what custom work really costs and when you have outgrown what you use.",
    slugs: ["what-is-saas-beginners-guide", "saas-vs-custom-software-decision-framework", "erp-vs-crm-vs-custom-software", "custom-software-development-cost-india", "signs-business-outgrown-current-software"] },
  { id: "ai", q: "Can AI really run part of my business?", intro: "What is useful, what is hype, and where it goes wrong.",
    slugs: ["ai-solutions-small-medium-businesses", "ai-agent-vs-chatbot-explained", "ai-chatbots-vs-human-support", "how-businesses-use-ai-agents-right-now", "ai-hallucinations-explained"] },
  { id: "safe", q: "Is my business data safe?", intro: "The threats small businesses actually face, and the law that now applies to you.",
    slugs: ["cybersecurity-basics-small-business", "what-is-phishing-explained", "ransomware-explained-small-business", "ai-data-privacy-explained", "dpdp-rules-2025-small-business-compliance-checklist"] },
  { id: "stock", q: "How do I stop running out of stock?", intro: "From the spreadsheet to a system that tracks batches, expiry and every location.",
    slugs: ["excel-to-custom-inventory-software", "inventory-management-services-smb-guide", "inventory-management-warehouse-blind-spots", "multi-location-inventory-sync-guide", "batch-expiry-tracking-pharma-fmcg"] },
  { id: "auto", q: "Where do I start with automation?", intro: "Pick the first process, understand the moving parts, then grow.",
    slugs: ["business-process-automation-guide", "purchase-to-pay-automation-smb", "ai-agents-vs-automation-explained", "what-is-an-api-explained", "what-is-erp-manufacturing-business"] },
  { id: "money", q: "Where is my money quietly leaking?", intro: "Fees, late-payment rules and commissions that eat margin.",
    slugs: ["upi-mdr-0-4-percent-october-2026-explained", "zomato-swiggy-commission-cafe-direct-ordering", "msme-45-day-payment-rule-supplier-payments"] },
  { id: "words", q: "What do all these tech words mean?", intro: "Plain-English explainers for the jargon vendors throw at you.",
    slugs: ["what-is-cloud-computing-explained", "cloud-vs-on-premise-software-india", "what-is-an-api-explained", "llms-explained-large-language-model", "ml-vs-deep-learning-vs-ai-explained"] },
];
