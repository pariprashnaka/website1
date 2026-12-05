import BlogBarChart from "@/components/blog/BlogBarChart";
import BlogCallout from "@/components/blog/BlogCallout";
import BlogCompareTable from "@/components/blog/BlogCompareTable";
import BlogKeyNumbers from "@/components/blog/BlogKeyNumbers";

export default function MsmeAmendmentCharts() {
  return (
    <div className="my-10 flex flex-col gap-2">
      <BlogKeyNumbers
        items={[
          { number: "13 Aug 2026", label: "Presidential assent and Gazette publication" },
          { number: "90 days", label: "Mediation window from first appearance" },
          { number: "75%", label: "Deposit by the applicant while an award is challenged over six months" },
          { number: "₹1 lakh", label: "Maximum fine for repeated non-disclosure of unpaid MSE dues" },
        ]}
      />
      <BlogBarChart
        title="Time Limits in the Payment Dispute Process (days)"
        bars={[
          { label: "Mediation", value: 90, unit: " days" },
          { label: "Arbitration referral after failed mediation", value: 30, unit: " days" },
          { label: "Award after pleadings are complete", value: 90, unit: " days" },
        ]}
        max={100}
        color="#3fe0c5"
        note="Source: The Munim summary of the MSME Development (Amendment) Act, 2026."
      />
      <BlogCompareTable
        title="Interim Relief: Worked Example"
        headers={["Item", "Amount"]}
        rows={[
          { feature: "Arbitral award (example)", values: ["₹40 lakh"] },
          { feature: "Minimum the court must order paid", values: ["₹20 lakh (at least 50%)"] },
          { feature: "Deposit by the non-supplier applicant", values: ["75% of the award"] },
        ]}
        note="Applies when a court challenge to an eligible award has been pending over six months. It does not apply merely because an invoice is overdue."
      />
      <BlogCallout type="warning">
        Two sources describe the commencement dates differently. Check the official commencement notification before you plan around a date.
      </BlogCallout>
    </div>
  );
}
