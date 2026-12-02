import CollegeSite from '../components/CollegeSite';
import { getWebsiteData } from './websiteData';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
  description: "Explore Vidyamandir Society’s trust and college information, academic resources, student corner, campus life, quality documents, and contact details.",
  alternates: { canonical: '/' },
  openGraph: {
    title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    description: "Institutional information, academic resources, student services, campus life, and quality documents from Vidyamandir Society’s college.",
    url: '/',
    type: 'website',
    images: [{ url: '/uploads/seed/hero-facade.jpg', alt: 'Z.F. Wadia College campus' }],
  },
};

export default async function HomePage() {
  const initialData = await getWebsiteData();
  return <CollegeSite pageKey="home" initialData={initialData} />;
}
