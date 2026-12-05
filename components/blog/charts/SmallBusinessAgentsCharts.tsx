import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function SmallBusinessAgentsCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "24% → 48%", label: "Share of AI tasks that are autonomous, January to October 2026" },
          { number: "55%", label: "Employees who admit using unapproved AI tools" },
          { number: "1 in 5", label: "Companies with a data breach caused by shadow AI" },
          { number: "78%", label: "Indian SMBs using or experimenting with AI (Salesforce report)" },
        ]}
      />
      <BlogBarChart
        title="Autonomous AI Tasks as a Share of Platform Activity (%)"
        bars={[
          { label: "January 2026", value: 24, unit: "%" },
          { label: "October 2026", value: 48, unit: "%" },
        ]}
        max={60}
        color="#3fe0c5"
        note="Source: Hatz AI, Six AI Trends Reshaping Small Business (3 December 2026). Aggregate usage from a subset of 18,000 active users of one platform."
      />
      <BlogBarChart
        title="Shadow AI Risk (% of respondents)"
        bars={[
          { label: "Employees using unapproved AI tools", value: 55, unit: "%" },
          { label: "Executives reporting an AI-related incident or close call", value: 58, unit: "%" },
          { label: "Companies with a shadow-AI data breach", value: 20, unit: "%" },
        ]}
        max={70}
        color="#F59E0B"
        note="Source: Hatz AI report press release. The release gives the breach figure as one in five."
      />
      <BlogCompareTable
        title="Indian SMBs and AI (Salesforce report, 200 Indian leaders)"
        headers={["Finding", "Share"]}
        rows={[
          { feature: "Use or experiment with AI", values: ["78%"] },
          { feature: "Of AI users, say it boosts income", values: ["93%"] },
          { feature: "Worry about falling behind", values: ["41%"] },
          { feature: "Find it hard to keep up with technology", values: ["60%"] },
          { feature: "Believe better data quality will boost income", values: ["86%"] },
        ]}
        note="Source: IndiaAI summary of Salesforce's sixth Small & Medium Business Trends Report, 24 December 2024."
      />
    </div>
  );
}
