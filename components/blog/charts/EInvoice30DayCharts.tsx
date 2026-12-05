import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function EInvoice30DayCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "30 days", label: "Window to report an e-invoice to the IRP" },
          { number: "₹10 crore", label: "AATO at which the 30-day limit applies" },
          { number: "1 Apr 2025", label: "Date the lower threshold took effect" },
          { number: "₹100 crore", label: "Earlier threshold, in force from 1 Nov 2023" },
        ]}
      />
      <BlogBarChart
        title="E-Invoice Reporting Threshold for the 30-Day Limit (₹ crore AATO)"
        bars={[
          { label: "From 1 Nov 2023", value: 100, unit: " crore" },
          { label: "From 1 Apr 2025", value: 10, unit: " crore" },
        ]}
        max={100}
        color="#F59E0B"
        note="Source: GSTN advisories dated 13 September 2023 and 5 November 2024."
      />
      <BlogCompareTable
        title="Worked Example"
        headers={["Item", "Date"]}
        rows={[
          { feature: "Invoice date", values: ["1 April 2025"] },
          { feature: "Last day to report to the IRP", values: ["30 April 2025"] },
          { feature: "After that", values: ["The IRP rejects the document"] },
        ]}
        note="Example as given in coverage of the GSTN advisory."
      />
      <BlogCallout type="warning">
        The limit covers invoices, credit notes and debit notes. A late credit note can be blocked just like a late invoice.
      </BlogCallout>
    </div>
  );
}
