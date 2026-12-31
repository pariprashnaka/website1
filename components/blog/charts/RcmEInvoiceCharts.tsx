import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function RcmEInvoiceCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "1 Jan 2027", label: "Date e-invoicing extends to RCM self-invoices" },
          { number: "₹5 crore", label: "Aggregate turnover threshold" },
          { number: "2", label: "New supply types: RCMDOM and RCMIMP" },
          { number: "30 days", label: "To raise the self-invoice after receiving the supply" },
        ]}
      />
      <BlogCompareTable
        title="Key Dates"
        headers={["Date", "Event"]}
        rows={[
          { feature: "16 Oct 2026", values: ["Advisory 678: new supply types in test"] },
          { feature: "26 Oct 2026", values: ["Notification 04/2026-Central Tax"] },
          { feature: "17 Nov 2026", values: ["Advisory 688: production from 15 Dec"] },
          { feature: "1 Jan 2027", values: ["Mandatory for covered taxpayers"] },
        ]}
        note="Sources: GSTN advisories and CBIC notification as summarised by tax commentators."
      />
      <BlogCallout type="tip">
        Only supplies where you pay tax under reverse charge need this. Ordinary purchases from unregistered persons do not.
      </BlogCallout>
    </div>
  );
}
