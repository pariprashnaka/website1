import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function GstTimeBarCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "3 years", label: "From the due date, after which a covered return cannot be filed" },
          { number: "1 Dec 2025", label: "Date the portal blocked October 2022 returns" },
          { number: "28/2023", label: "Central Tax notification (31 July 2023) that operationalised the limit" },
          { number: "4 sections", label: "Sections 37, 39, 44 and 52 of the CGST Act" },
        ]}
      />
      <BlogBarChart
        title="Filing Window per Return (months from the due date)"
        bars={[
          { label: "GSTR-1, GSTR-3B and other periodic returns", value: 36, unit: " months" },
          { label: "Annual returns (GSTR-9, GSTR-9C)", value: 36, unit: " months" },
        ]}
        max={40}
        color="#3fe0c5"
        note="Source: Finance Act 2023 proviso to Section 39 and similar provisions; GSTN advisories."
      />
      <BlogCompareTable
        title="Examples of Cut-Off Dates"
        headers={["Return", "Time-barred / fileable until"]}
        rows={[
          { feature: "GSTR-1 and GSTR-3B, October 2022", values: ["Barred from 1 December 2025"] },
          { feature: "Annual return, FY 2020-21", values: ["Barred from 1 December 2025"] },
          { feature: "Return for April 2024", values: ["Fileable until 20 May 2027"] },
        ]}
        note="Sources: GSTN advisory dated 29 October 2025; Tally Solutions."
      />
      <BlogCallout type="tip">
        Check every GSTIN you hold, including old branches. A period can be pending without anyone noticing until it is blocked.
      </BlogCallout>
    </div>
  );
}
