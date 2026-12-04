import type { Metadata } from "next";
import V2Legal from "@/components/v2/V2Legal";
import { TERMS } from "@/components/v2/v2-legal-terms";

export const metadata: Metadata = {
  title: `${TERMS.title} — SystemFriendly Labs`,
  description: TERMS.desc,
  alternates: { canonical: "/terms" },
};

export default function V2Terms() { return <V2Legal doc={TERMS} />; }
