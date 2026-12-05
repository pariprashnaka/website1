import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function SaasSelloffCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "~$1 trillion", label: "Value erased from software stocks, January to February 2026" },
          { number: "7 days", label: "Window in which Forrester reports over $1 trillion was lost in early February" },
          { number: "+14.7%", label: "Gartner's forecast for worldwide software spending growth in 2026" },
          { number: ">$1.4 trillion", label: "Forecast size of 2026 software spending" },
        ]}
      />
      <BlogBarChart
        title="Worldwide Software Spending Growth (%)"
        bars={[
          { label: "2025", value: 11.5, unit: "%" },
          { label: "2026 (forecast)", value: 14.7, unit: "%" },
        ]}
        max={20}
        color="#3fe0c5"
        note="Source: Gartner February 2026 forecast, as cited by Advisor Perspectives."
      />
      <BlogCompareTable
        title="Two Readings of the 2026 Sell-Off"
        headers={["View", "Argument as reported"]}
        rows={[
          { feature: "AI replaces software", values: ["Agents can act inside software, so per-seat licences lose their basis"] },
          { feature: "Growth slowdown", values: ["The crash prices in a deceleration that began in 2021, and AI takes some budget (SaaStR)"] },
          { feature: "Systems of record stay", values: ["SaaS survives by embedding agents and holding records (Built In)"] },
          { feature: "Data and process decide", values: ["Any AI depends on data quality and clear process (Fast Company)"] },
        ]}
      />
      <BlogCallout type="tip">
        Forrester's advice to buyers: specify which workflows can go to agents, set up roles to supervise them, and renegotiate contracts that are priced per seat.
      </BlogCallout>
    </div>
  );
}
