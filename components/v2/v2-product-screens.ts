// Screenshot slots per product. Drop images at public/screenshots/<slug>/<n>.png (or .webp/.jpg),
// n = 1..4. A slot with no file shows a neutral placeholder frame.
export type Screen = { n: number; title: string; caption: string; tall?: boolean; wide?: boolean };

// Descriptive file name (SEO-friendly): <product-slug>-<screen-title>, e.g. sf-lims-register-patient
export const shotBase = (slug: string, title: string) =>
  `${slug}-${title.toLowerCase().replace(/['’]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export const PRODUCT_SCREENS: Record<string, Screen[]> = {
  "sf-inventory": [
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
  "sf-hms": [
    { n: 1, title: "Today's work", caption: "Front desk, billing, doctor and ward work, each with what needs attention now." },
    { n: 2, title: "Patients", caption: "Find any patient, register a walk-in, upload reports and see full history." },
    { n: 3, title: "Appointments", caption: "Book by real doctor slots, run today's queue and track services to do." },
    { n: 4, title: "Admissions & wards", caption: "Nursing station, inpatients, bed board and alerts for vitals, medicines and discharges." },
    { n: 5, title: "Administration", caption: "Team, roles and permissions, departments, audit logs and settings in one place." },
  ],
  "sf-cafe": [
    { n: 1, title: "Customer · Menu", caption: "Guests browse the menu and add items from their own phone." },
    { n: 2, title: "Customer · Your order", caption: "A clear total, and a choice of paying by UPI or at the counter." },
    { n: 3, title: "Customer · Order status", caption: "Guests see when their order is received, being prepared and ready." },
    { n: 4, title: "Owner · Orders", caption: "Dine-in, takeaway and delivery orders, live as they come in." },
    { n: 5, title: "Owner · Stock", caption: "What is in the kitchen, and what is running low." },
    { n: 6, title: "Owner · Sales", caption: "Sales by hour and the items guests order most." },
  ],
  "sf-hrms": [
    { n: 1, title: "Workforce overview", caption: "Headcount, attendance and leave for today, by department." },
    { n: 2, title: "Payroll run", caption: "Salaries and statutory deductions, worked out for you." },
    { n: 3, title: "Attendance", caption: "Biometric check-ins feeding straight into payroll." },
    { n: 4, title: "Employee portal", caption: "Payslips, leave balance and requests, self-service." },
  ],
  "sf-agriculture": [
    { n: 1, title: "Farm overview", caption: "Every field, its crop and its soil moisture on one screen." },
    { n: 2, title: "Soil health", caption: "Live soil readings, with a suggested action when something drifts." },
    { n: 3, title: "Crop health map", caption: "A satellite view of plant vigour across all your fields." },
    { n: 4, title: "Alerts & advice", caption: "What needs attention today, and what to do about it." },
  ],
  "sf-drone": [
    { n: 1, title: "Missions", caption: "Every survey and spray flight on your estate, in one list." },
    { n: 2, title: "Plantation health map", caption: "An aerial survey showing which sections need attention." },
    { n: 3, title: "Spray mission", caption: "Area covered, liquid used and a saved log for every flight." },
    { n: 4, title: "Estate report", caption: "Chemical use and cost by block, ready whenever you need it." },
  ],
};
