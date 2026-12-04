import type { Metadata } from "next";
import V2Legal from "@/components/v2/V2Legal";
import { COOKIES } from "@/components/v2/v2-legal-cookies";

export const metadata: Metadata = {
  title: `${COOKIES.title} — SystemFriendly Labs`,
  description: COOKIES.desc,
  alternates: { canonical: "/cookies" },
};

export default function V2Cookies() { return <V2Legal doc={COOKIES} />; }
