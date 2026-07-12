import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Vision, Mission & Motto | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Learn about Vidyamandir Society, Z.F. Wadia Women's College, and N.K. Jhota College of Commerce in Surat. Founded in 1951, we focus on academic quality, female empowerment, and core moral values.",
  keywords: ["About Wadia College", "Vidyamandir Society", "College Governing Council", "Women Education Surat", "Core Values", "History of Wadia College", "N.K. Jhota Commerce"],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
