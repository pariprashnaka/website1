import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function AiRoiCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "22%", label: "Enterprises that scaled AI across several business units (Gartner)" },
          { number: "74% vs 20%", label: "Leaders who hoped to grow revenue with AI versus those who did (Deloitte)" },
          { number: "24%", label: "CEOs who know where AI revenue will come from (IBM)" },
          { number: "26%", label: "Executives reporting accelerating AI returns (Google Cloud)" },
        ]}
      />
      <BlogBarChart
        title="Hope Versus Result: Revenue Growth From AI (% of leaders)"
        bars={[
          { label: "Hoped to grow revenue through AI", value: 74, unit: "%" },
          { label: "Achieved it", value: 20, unit: "%" },
        ]}
        max={80}
        color="#F59E0B"
        note="Source: Deloitte, State of AI in the Enterprise, 3,235 global business leaders, as reported by TechTarget."
      />
      <BlogBarChart
        title="How Far AI Has Scaled (% of respondents)"
        bars={[
          { label: "Moved 40%+ of experiments into production (Deloitte)", value: 25, unit: "%" },
          { label: "Scaled across multiple business units (Gartner)", value: 22, unit: "%" },
          { label: "Attribute some EBIT impact to AI (McKinsey)", value: 37, unit: "%" },
        ]}
        max={50}
        color="#3fe0c5"
        note="Different surveys, different bases. Compare the direction, not the exact numbers. Source: TechTarget review of 2026 AI adoption research."
      />
      <BlogCallout type="info">
        These surveys cover large organisations. A small business can use them as a map of the common mistakes, not as a forecast of its own results.
      </BlogCallout>
    </div>
  );
}
