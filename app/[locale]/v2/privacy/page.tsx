import type { Metadata } from "next";
import V2Legal from "@/components/v2/V2Legal";
import { PRIVACY } from "@/components/v2/v2-legal-privacy";

export const metadata: Metadata = {
  title: `${PRIVACY.title} — SystemFriendly Labs`,
  description: PRIVACY.desc,
  alternates: { canonical: "/privacy" },
};

export default function V2Privacy() { return <V2Legal doc={PRIVACY} />; }
