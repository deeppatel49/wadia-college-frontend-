import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery & Event Highlights | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Browse photo galleries capturing college fests, academic seminars, sports tournaments, campus events, and celebrations at Vidyamandir Society.",
  keywords: ["Wadia College photos", "College events Surat", "Vidyamandir photo gallery", "Annual fest gallery", "Wadia college highlights"],
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
