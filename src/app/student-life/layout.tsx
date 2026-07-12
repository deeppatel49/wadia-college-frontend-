import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Life, NSS & Cultural Activities | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Experience active student life at Wadia College. Learn about the National Service Scheme (NSS), cultural committees, fests, sports training, yoga workshops, and support facilities.",
  keywords: ["NSS Wadia College", "Cultural Committee Surat", "College Fests Surat", "Sports and Yoga College", "Campus Life Wadia", "Vidyamandir activities"],
};

export default function StudentLifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
