import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function SovereignAiCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "$27M", label: "Soket AI seed round" },
          { number: "~$21M", label: "Government share, mainly compute and storage" },
          { number: "~1,536", label: "Nvidia H100 GPUs accessed through Yotta" },
          { number: "120B", label: "Parameter model targeted for early 2027" },
        ]}
      />
      <BlogBarChart
        title="Soket AI Seed Round by Source ($ million)"
        bars={[
          { label: "Government (IndiaAI Mission)", value: 21, unit: "M" },
          { label: "Private (Bajaj Finserv, Pennant Technologies, Finvolve)", value: 6, unit: "M" },
        ]}
        max={25}
        color="#3fe0c5"
        note="Source: India Tech Network, 2 December 2026. Figures are approximate as reported."
      />
      <BlogCompareTable
        title="Questions to Ask Any AI Vendor"
        headers={["Question", "Why it matters"]}
        rows={[
          { feature: "Where is my data processed?", values: ["Cross-border transfers carry extra requirements under the DPDP Rules"] },
          { feature: "Is my data used to train models?", values: ["Affects confidentiality and your consent notice"] },
          { feature: "Can I export my data?", values: ["Protects you if a vendor closes or you leave"] },
          { feature: "Can the model be swapped?", values: ["Keeps your processes independent of one supplier"] },
        ]}
        note="The questions are ours, for illustration."
      />
    </div>
  );
}
