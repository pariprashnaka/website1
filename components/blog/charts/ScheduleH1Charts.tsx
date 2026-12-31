import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function ScheduleH1Charts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "12%", label: "Alcohol v/v above which the new entry applies" },
          { number: "30 ml", label: "Pack size above which it applies" },
          { number: "Entry 52", label: "New Schedule H1 entry, after Pregabalin" },
          { number: "6 months", label: "After Gazette publication, as reported" },
        ]}
      />
      <BlogCompareTable
        title="Final Rule vs Draft"
        headers={["Item", "Status"]}
        rows={[
          { feature: "Schedule H1 entry for strong alcohol oral medicines", values: ["Final rules"] },
          { feature: "Prescription needed for sale", values: ["Yes, from a registered practitioner"] },
          { feature: "Separate H1 register", values: ["Yes"] },
          { feature: "CCTV at medical stores", values: ["Draft proposal only"] },
        ]}
        note="Sources: Medical Dialogues and All India Radio."
      />
      <BlogCallout type="warning">
        Check the exact effective date in the Gazette notification. The reports we found give only the six-month rule.
      </BlogCallout>
    </div>
  );
}
