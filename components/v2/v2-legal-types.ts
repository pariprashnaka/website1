export type LegalSection = { id: string; h: string; html: string };
export type LegalDoc = { slug: string; title: string; kicker: string; desc: string; updated: string; effective: string; version: string; sections: LegalSection[] };

export const CO = {
  name: "SystemFriendly Labs (OPC) Private Limited",
  email: "info@systemfriendly.com",
  officer: "Vikas Tiwari",
  role: "Founder and Grievance Officer",
  address: "House No. 60, Barka Nuaon, Buxar, Bihar — 802101, India",
};
