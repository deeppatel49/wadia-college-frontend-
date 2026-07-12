import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Admissions Helpdesk | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Reach the admissions desk of Vidyamandir Society in Surat. Find our office phone number, emails, address at Athwalines, office hours, and dynamic Google Map location.",
  keywords: ["Contact Wadia College", "Wadia College phone number", "Wadia College email", "Vidyamandir Society office", "Athwalines Surat address", "Admissions Helpdesk Surat"],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
