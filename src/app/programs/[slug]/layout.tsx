import type { Metadata } from "next";

const programSEOData: Record<string, { title: string; description: string; keywords: string[] }> = {
  'commerce': {
    title: "Faculty of Commerce (N.K. Jhota) | B.Com & M.Com Programs",
    description: "Discover undergraduate and postgraduate programs in commerce at N.K. Jhota College of Commerce, Surat. Advanced curriculum, credits, and expert faculty details.",
    keywords: ["NK Jhota College of Commerce", "B.Com Surat", "M.Com Surat", "Commerce college Surat", "Commerce syllabus", "Vidyamandir commerce"]
  },
  'arts': {
    title: "Faculty of Arts (Z.F. Wadia) | B.A & M.A Programs",
    description: "Explore humanity streams under Z.F. Wadia Women's College of Arts, Surat. Specialization modules in languages, literature, sociology, and expert teaching faculty list.",
    keywords: ["ZF Wadia Arts College", "BA degree Surat", "MA English Surat", "Arts college Surat", "Vidyamandir society arts"]
  }
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // Resolve params asynchronously if Next.js expects it, or read it directly
  const slug = params?.slug;
  const data = programSEOData[slug] || {
    title: "Academic Program Catalog",
    description: "Explore the curriculum structures, professional training streams, career demand projections, and faculty contacts of our academic programs.",
    keywords: ["Academic programs Surat", "Wadia college programs", "Jhota college courses"]
  };

  return {
    title: `${data.title} | Z.F. Wadia Women's College & N.K. Jhota College`,
    description: data.description,
    keywords: data.keywords,
  };
}

export default function ProgramSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
