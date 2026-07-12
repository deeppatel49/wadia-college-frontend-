import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "360° Interactive Campus Virtual Tour | Z.F. Wadia Women's College & N.K. Jhota College",
  description: "Experience Wadia and Jhota College campus virtually in high-definition. Take a virtual walkthrough of our libraries, labs, corridors, and lawns dynamically.",
  keywords: ["Virtual Tour Wadia College", "360 degree campus tour Surat", "Wadia College virtual tour", "Surat college virtual walk", "Interactive campus mapping"],
};

export default function VirtualTourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
