// One page per kind of business, under a product. Every claim maps to a feature on that product's own page.
export type BType = {
  slug: string; label: string; short: string; h1: string; sub: string; lead: string;
  changes: { t: string; d: string }[]; features: string[]; faq: { q: string; a: string }[];
};

export const BUSINESS_TYPES: Record<string, BType[]> = {
  "sf-inventory-system": [
    {
      slug: "retail-shop", label: "Retail shop", short: "Billing, stock and the day's profit",
      h1: "Inventory and billing for your shop.",
      sub: "Know what is on the shelf, bill in a few taps, and see the day's profit before you close.",
      lead: "SF Inventory System keeps your catalogue, stock and billing in one place, so the shelf, the counter and the register always agree.",
      changes: [
        { t: "Billing at the counter", d: "Record a sale in a few taps on your phone or computer. GST is worked out for you and stock goes down at once." },
        { t: "Shelves that never surprise you", d: "Low-stock alerts tell you what to reorder before it runs out, and stock aging shows what is not moving." },
        { t: "Dues under control", d: "See who owes you what, and record each payment against the bill." },
        { t: "The day's numbers", d: "Profit and loss, daily, weekly and monthly, without a spreadsheet." },
      ],
      features: [
        "GST-compliant invoicing, with CGST, SGST and IGST worked out",
        "Mobile-first, fast-tap sales recording",
        "Real-time stock across shelves, godowns and branches",
        "Low-stock alerts, stock aging and turnover",
        "Batch and expiry tracking for items that expire",
        "Credit notes and purchase returns",
        "Receivables and payables with payment recording",
        "Role-based access for owner, manager and staff",
      ],
      faq: [
        { q: "Is it easy for my staff?", a: "Staff record sales with a few taps, and you decide what each person can see." },
        { q: "Can I run more than one shop?", a: "Yes. Multiple warehouses and branches run from one account." },
        { q: "Does it handle GST?", a: "Yes. CGST, SGST and IGST are worked out on every invoice." },
        { q: "How do we start?", a: "Book a call. We sit with you, load your own products and go live together." },
      ],
    },
    {
      slug: "trading-business", label: "Trading & wholesale", short: "Suppliers, orders and dues",
      h1: "Stock, suppliers and dues for your trading business.",
      sub: "From purchase order to payment, every step is recorded, so you always know what you hold and who owes whom.",
      lead: "Purchases, sales and payments sit in one system, so the godown, the ledger and the notebook finally say the same thing.",
      changes: [
        { t: "Purchases that update themselves", d: "Send purchase orders to suppliers. Payables update when the goods arrive." },
        { t: "Quote to dispatch", d: "Raise a quotation, turn it into a sales order and track the dispatch." },
        { t: "Money in and out", d: "Receivables and payables in one view, with each payment recorded." },
        { t: "Returns without confusion", d: "Credit notes and purchase returns keep stock and accounts correct." },
      ],
      features: [
        "GST-compliant invoicing, with CGST, SGST and IGST worked out",
        "Real-time stock across multiple warehouses",
        "Purchase orders and supplier management",
        "Quotations and sales orders with dispatch tracking",
        "Receivables and payables with payment recording",
        "Credit notes and purchase returns",
        "Profit and loss, daily, weekly and monthly",
        "A full audit trail across every stock movement",
      ],
      faq: [
        { q: "Can it track stock in more than one godown?", a: "Yes. Stock is tracked across multiple warehouses and branches." },
        { q: "Can I see who owes me money?", a: "Yes. Receivables and payables are listed with each payment recorded against them." },
        { q: "Does it handle returns?", a: "Yes. Credit notes and purchase returns update both stock and accounts." },
        { q: "How do we start?", a: "Book a call. We sit with you, load your own items and suppliers and go live together." },
      ],
    },
    {
      slug: "restaurant-cafe", label: "Restaurant & café", short: "Ingredient stock that follows orders",
      h1: "Ingredient stock that follows every order.",
      sub: "Set each dish's recipe once, and stock goes down as you sell, so you reorder before the kitchen runs short.",
      lead: "Recipes, ingredients and sales work together, so the kitchen's stock is always close to what is really on the shelf.",
      changes: [
        { t: "Recipes that deduct stock", d: "Define each dish with a bill of materials. Selling it reduces the right ingredients." },
        { t: "Reorder in time", d: "Low-stock alerts arrive before an ingredient runs out mid-service." },
        { t: "Less waste", d: "Batch and expiry tracking shows what to use first." },
        { t: "The day's numbers", d: "Profit and loss, daily, weekly and monthly, in one view." },
      ],
      features: [
        "Bill of materials for every dish",
        "Fast-tap sales recording on mobile",
        "Batch tracking with expiry management",
        "Low-stock alerts, stock aging and turnover",
        "Purchase orders and supplier management",
        "GST-compliant invoicing",
        "Profit and loss, daily, weekly and monthly",
        "Role-based access for owner, manager and staff",
      ],
      faq: [
        { q: "Does it work out ingredient use?", a: "Yes. With a bill of materials per dish, each sale reduces the ingredients it uses." },
        { q: "Is this the guest ordering app?", a: "SF Inventory System is the stock and billing side. Guest ordering and the owner's café view are in our Smart Café Platform." },
        { q: "Can it track expiry?", a: "Yes. Batch tracking comes with expiry management." },
        { q: "How do we start?", a: "Book a call. We sit with you, set up your menu and recipes and go live together." },
      ],
    },
    {
      slug: "small-manufacturing", label: "Small manufacturing", short: "Raw material to finished goods",
      h1: "Raw material to finished goods, tracked.",
      sub: "Bills of materials, batches and warehouses in one system, already used by small manufacturers across Bihar and Jharkhand.",
      lead: "Every purchase, production and sale is recorded the moment it happens, so you know what you hold and what it cost.",
      changes: [
        { t: "Materials that follow production", d: "A bill of materials links each product to the raw material it needs." },
        { t: "Batches and serials", d: "Track batches and serial numbers, with expiry where it matters." },
        { t: "Buying with a plan", d: "Purchase orders and suppliers in one place, with payables updated on receipt." },
        { t: "Every movement on record", d: "A full audit trail across stock movements, by warehouse." },
      ],
      features: [
        "Bill of materials for manufacturing and assembly",
        "Batch and serial number tracking",
        "Real-time stock across multiple warehouses",
        "Purchase orders and supplier management",
        "Quotations and sales orders with dispatch tracking",
        "GST-compliant invoicing",
        "Receivables and payables with payment recording",
        "A full audit trail across every stock movement",
      ],
      faq: [
        { q: "Can it handle raw material and finished goods?", a: "Yes. A bill of materials links finished goods to the raw material they use." },
        { q: "Can I track batches?", a: "Yes. Batch and serial number tracking is included." },
        { q: "Is there an example?", a: "Yes. Read how a plastic container manufacturer uses it in our case study." },
        { q: "How do we start?", a: "Book a call. We sit with you, set up your items and go live together." },
      ],
    },
  ],
};
