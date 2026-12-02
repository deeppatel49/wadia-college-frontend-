import CollegeSite from '../components/CollegeSite';
import { getWebsiteData } from './websiteData';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
  description: "Explore undergraduate courses, admission information, student resources, campus life, and college updates at Z.F. Wadia Women's College in Surat, Gujarat.",
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    description: "Undergraduate courses, admission information, student services, and campus life at Vidyamandir Society’s college in Surat, Gujarat.",
    url: '/',
    type: 'website',
    images: [{ url: '/assets/hero-facade.jpg', alt: 'Z.F. Wadia College campus in Surat' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    description: 'Courses, admission information, campus life, and student resources in Surat, Gujarat.',
    images: ['/assets/hero-facade.jpg'],
  },
};

export default async function HomePage() {
  const initialData = await getWebsiteData();
  return <CollegeSite pageKey="home" initialData={initialData} />;
}
