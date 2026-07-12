import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Programs & Faculty Profiles | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Explore undergraduate and postgraduate degrees in Commerce and Arts. Complete profiles of core faculty, ad-hoc, and visiting faculty members, with NAAC Grade A and NEP implementation guidelines.",
  keywords: ["Wadia College Academics", "Commerce Programs Surat", "Arts Programs Surat", "Faculty Profiles Surat", "Ad-hoc Faculty", "Visiting Faculty", "NEP Guidelines Surat", "Vidyamandir academics"],
};

export default function AcademicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
