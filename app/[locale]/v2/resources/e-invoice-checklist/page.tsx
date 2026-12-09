import type { Metadata } from "next";
import V2ChecklistGate from "@/components/v2/V2ChecklistGate";

export const metadata: Metadata = {
  title: "GST E-Invoice 30-Day Readiness Checklist — SystemFriendly Labs",
  description: "A free 8-step checklist for businesses with turnover of ₹10 crore or more to stay inside the 30-day e-invoice reporting limit.",
  alternates: { canonical: "/resources/e-invoice-checklist" },
};

export default function Page() {
  return (
    <main className="v2-cl">
      <p className="v2-chapter-kicker">Free checklist</p>
      <h1>GST e-invoice <em>30-day readiness</em> checklist</h1>
      <p className="v2-cl-lead">Eight checks to keep every invoice, credit note and debit note inside the 30-day IRP reporting window that applies from 1 April 2025 to businesses with turnover of ₹10 crore or more.</p>
      <V2ChecklistGate />
    </main>
  );
}
