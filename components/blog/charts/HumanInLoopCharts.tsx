import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function HumanInLoopCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "88%", label: "Enterprise leaders using or testing AI agents (72% in 2025)" },
          { number: "71%", label: "Have agents in production (40% in 2025)" },
          { number: "30%", label: "Say agents finish over 60% of tasks without human help" },
          { number: "77% vs 8%", label: "Unassisted completion when most agents are connected to workflows, versus few" },
        ]}
      />
      <BlogBarChart
        title="Agents in Production (% of leaders)"
        bars={[
          { label: "2025", value: 40, unit: "%" },
          { label: "2026", value: 71, unit: "%" },
        ]}
        max={80}
        color="#3fe0c5"
        note="Source: Zapier AI Agents survey, 513 US managers and above at organisations with 1,000+ employees, fielded 16–21 September 2026."
      />
      <BlogCompareTable
        title="Department Adoption of AI Agents"
        headers={["Department", "2025", "2026"]}
        rows={[
          { feature: "Operations", values: ["47%", "59%"] },
          { feature: "Customer support", values: ["49%", "57%"] },
          { feature: "DevOps / engineering", values: ["35%", "44%"] },
          { feature: "HR", values: ["30%", "43%"] },
          { feature: "Finance", values: ["24%", "41%"] },
          { feature: "Marketing", values: ["31%", "39%"] },
          { feature: "Sales", values: ["26%", "37%"] },
        ]}
        highlightCol={2}
        note="Source: Zapier 2026 AI Agents survey."
      />
      <BlogBarChart
        title="Biggest Barriers to Agent Adoption (% of leaders)"
        bars={[
          { label: "Data privacy, security and regulatory risk", value: 27, unit: "%" },
          { label: "Accuracy, reliability and errors", value: 24, unit: "%" },
        ]}
        max={30}
        color="#F59E0B"
        note="Source: Zapier 2026 AI Agents survey."
      />
    </div>
  );
}
