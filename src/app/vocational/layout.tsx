import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vocational Skills Center - Fashion & Cosmetology | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Enroll in career-oriented certificate streams at the Vocational Skills Center. Courses include Fashion Designing Studio, Beauty Culture & Grooming, and computer literacy lab modules.",
  keywords: ["Vocational courses Surat", "Fashion Designing course Surat", "Beauty Culture certificate", "Cosmetology classes Surat", "Employment skills training", "Wadia vocational center"],
};

export default function VocationalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
