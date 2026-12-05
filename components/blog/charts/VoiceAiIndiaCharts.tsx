import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function VoiceAiIndiaCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "22 + 99", label: "Scheduled and non-scheduled languages (Census 2011)" },
          { number: "22 / 36", label: "Languages with voice / text support on Bhashini" },
          { number: "350+", label: "AI models and datasets hosted on Bhashini" },
          { number: "4 billion+", label: "Language inferences completed on Bhashini" },
        ]}
      />
      <BlogBarChart
        title="Hinglish Word Error Rate Across Models (%, lower is better)"
        bars={[
          { label: "Best model tested", value: 26.97, unit: "%" },
          { label: "Worst model tested", value: 69.53, unit: "%" },
        ]}
        max={80}
        color="#F59E0B"
        note="Source: Deepgram, May 2026. A speech-technology vendor's figures, so treat them as one data point."
      />
      <BlogCompareTable
        title="Bhashini at a Glance"
        headers={["Capability", "Scale"]}
        rows={[
          { feature: "Voice services", values: ["22 languages"] },
          { feature: "Text services", values: ["36 languages"] },
          { feature: "AI models and datasets", values: ["350+"] },
          { feature: "Language inferences completed", values: ["Over 4 billion"] },
        ]}
        note="Source: PIB backgrounder on language AI (2026)."
      />
      <BlogCallout type="tip">
        Test any voice AI on your own recorded calls, including short answers and numbers, before you commit.
      </BlogCallout>
    </div>
  );
}
