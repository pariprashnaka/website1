// Screenshot slots per product. Drop images at public/screenshots/<slug>/<n>.png (or .webp/.jpg),
// n = 1..4. A slot with no file shows a neutral placeholder frame.
export type Screen = { n: number; title: string; caption: string; tall?: boolean; wide?: boolean };

export const PRODUCT_SCREENS: Record<string, Screen[]> = {
  "sf-inventory-system": [
    { n: 1, title: "Dashboard", caption: "Revenue, profit, stock value and what needs attention, in one live view." },
    { n: 2, title: "Record a sale", caption: "Add items to the cart, pick a warehouse and complete the sale in one go." , tall: true, wide: true },
    { n: 3, title: "Stock levels", caption: "Quantities by warehouse, low-stock and expiry alerts, and orders waiting for stock." },
    { n: 4, title: "Bill", caption: "A clean bill with a PDF download, WhatsApp sharing and print." , tall: true, wide: true },
    { n: 5, title: "Receivables & payables", caption: "Who owes you, who you owe, and how old each balance is." , tall: true, wide: true },
    { n: 6, title: "Profit & loss", caption: "Revenue, cost of goods, waste and net profit for any period." },
  ],
  "sf-lims": [
    { n: 1, title: "Register", caption: "Patient, tests, sample IDs and payment on one screen." },
    { n: 2, title: "Samples saved", caption: "Every tube gets its sample ID, marked received, with payment settled." },
    { n: 3, title: "Today's work", caption: "What needs attention, what is running and what is waiting to print." },
    { n: 4, title: "Enter results", caption: "Reference ranges and abnormal flags appear as values are typed.", tall: true },
    { n: 5, title: "Approve & share", caption: "View, download, print or share the approved report on WhatsApp.", tall: true },
    { n: 6, title: "Patient report", caption: "A clean, branded report with QR verification and the pathologist's sign-off." },
  ],
  "sfhms": [
    { n: 1, title: "Appointments", caption: "Slots, walk-ins and the waitlist for the day, in one view." },
    { n: 2, title: "OPD queue", caption: "Who is waiting, who is next, who has arrived." },
    { n: 3, title: "Prescription", caption: "Medicine autocomplete with dose defaults, ready to print." },
    { n: 4, title: "Billing", caption: "Consultation and pharmacy bills, raised separately." },
  ],
  "smart-cafe-platform": [
    { n: 1, title: "Order dashboard", caption: "Dine-in, takeaway and delivery orders tracked in real time." },
    { n: 2, title: "Menu & pricing", caption: "Edit items and prices once; every outlet stays in sync." },
    { n: 3, title: "Customer ordering", caption: "Guests order directly from the café, with no middleman." },
    { n: 4, title: "Sales analytics", caption: "What sells, when, and to whom." },
  ],
  "smart-hrms-platform": [
    { n: 1, title: "Workforce overview", caption: "Headcount, attendance and leave for today, by department." },
    { n: 2, title: "Payroll run", caption: "Salaries and statutory deductions, worked out for you." },
    { n: 3, title: "Attendance", caption: "Biometric check-ins feeding straight into payroll." },
    { n: 4, title: "Employee portal", caption: "Payslips, leave balance and requests, self-service." },
  ],
  "smart-agriculture-platform": [
    { n: 1, title: "Farm overview", caption: "Every field, its crop and its soil moisture on one screen." },
    { n: 2, title: "Soil health", caption: "Live soil readings, with a suggested action when something drifts." },
    { n: 3, title: "Crop health map", caption: "A satellite view of plant vigour across all your fields." },
    { n: 4, title: "Alerts & advice", caption: "What needs attention today, and what to do about it." },
  ],
  "drone-tea-estate": [
    { n: 1, title: "Missions", caption: "Every survey and spray flight on your estate, in one list." },
    { n: 2, title: "Plantation health map", caption: "An aerial survey showing which sections need attention." },
    { n: 3, title: "Spray mission", caption: "Area covered, liquid used and a saved log for every flight." },
    { n: 4, title: "Estate report", caption: "Chemical use and cost by block, ready whenever you need it." },
  ],
};
