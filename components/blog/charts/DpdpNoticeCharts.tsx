import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function DpdpNoticeCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "14 Nov 2025", label: "Date the DPDP Rules, 2025 were notified" },
          { number: "13 May 2027", label: "Notice, consent and fiduciary duties take effect" },
          { number: "72 hours", label: "Time to report a breach to the Data Protection Board" },
          { number: "6,915", label: "Consultation inputs the government says shaped the final Rules" },
        ]}
      />
      <BlogBarChart
        title="Months After Notification When Each Phase Starts"
        bars={[
          { label: "Institutional provisions", value: 0, unit: " months" },
          { label: "Consent manager provisions", value: 12, unit: " months" },
          { label: "Notice, consent, breach reporting and other duties", value: 18, unit: " months" },
        ]}
        max={18}
        color="#F59E0B"
        note="Source: Khaitan & Co (via Mondaq); PIB."
      />
      <BlogCompareTable
        title="What a Valid Notice Must Contain"
        headers={["Element", "Plain-language example"]}
        rows={[
          { feature: "Description of the personal data", values: ["Your name, phone number and order history"] },
          { feature: "Purpose of processing", values: ["To confirm and deliver your order"] },
          { feature: "Contact details of the fiduciary", values: ["Phone or email for questions and requests"] },
        ]}
        note="Contents per the SCC Online summary of the Rules. The examples are ours, for illustration."
      />
      <BlogCallout type="info">
        This is general information, not legal advice. Have a lawyer review your own notice before you publish it.
      </BlogCallout>
    </div>
  );
}
