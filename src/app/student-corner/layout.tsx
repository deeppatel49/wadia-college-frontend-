import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Corner - Fees, Scholarships & Placements | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Access essential student portals: online fees payment gateways, government scholarship applications, remedial assistance cells, and placement recruitment drives.",
  keywords: ["Wadia College Student Corner", "Online Fees Payment", "Scholarship Portal Surat", "Remedial Assistance Surat", "College Placement Cell", "Recruitment Drive Surat"],
};

export default function StudentCornerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
