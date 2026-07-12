import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Modern Campus Infrastructure & Security Console | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Browse our academic infrastructure: secure campus equipped with CCTV monitoring, smart digital libraries, and fully equipped IT computer labs tailored for high-quality education.",
  keywords: ["Wadia College infrastructure", "Digital Library Surat", "IT Computer Labs", "Campus Safety CCTV", "Surat girls college facilities", "Vidyamandir labs"],
};

export default function InfrastructureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
