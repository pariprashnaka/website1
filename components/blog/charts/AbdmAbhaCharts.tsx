import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function AbdmAbhaCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "96.43 crore", label: "ABHA numbers created (12 Aug 2026)" },
          { number: "110 crore+", label: "Health records linked to ABHA" },
          { number: "5.47 lakh+", label: "Facilities registered" },
          { number: "10.50 lakh+", label: "Healthcare professionals registered" },
        ]}
      />
      <BlogBarChart
        title="ABHA Numbers Created (crore)"
        bars={[
          { label: "Nov 2024", value: 68.97, unit: " crore" },
          { label: "Jul 2026", value: 93.95, unit: " crore" },
          { label: "12 Aug 2026", value: 96.43, unit: " crore" },
        ]}
        max={100}
        color="#F59E0B"
        note="Source: PIB releases dated 6 December 2024, 10 July 2026 and the PIB factsheet as of 12 August 2026."
      />
      <BlogCompareTable
        title="Four Steps to Join"
        headers={["Step", "What you do"]}
        rows={[
          { feature: "1", values: ["Register the facility on the HFR"] },
          { feature: "2", values: ["Register doctors on the HPR"] },
          { feature: "3", values: ["Use ABDM-enabled software"] },
          { feature: "4", values: ["Create or verify ABHA at registration"] },
        ]}
        note="Joining is open to all facilities."
      />
      <BlogCallout type="info">
        We found no source making ABDM a blanket legal duty for every private clinic. Check the circulars of any scheme you are empanelled under.
      </BlogCallout>
    </div>
  );
}
