import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News Board & Upcoming Events Announcements | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Stay updated with official announcements, exam schedules, fests, student competitions, career recruitment alerts, and news from Vidyamandir Society.",
  keywords: ["Wadia College news", "College announcements Surat", "Surat college exam schedule", "Exam circulars", "Upcoming events Wadia college"],
};

export default function NewsEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
