import { notFound } from 'next/navigation';
import CollegeSite from '../../components/CollegeSite';
import { getWebsiteData } from '../websiteData';
import { routeByPath, siteRoutes, SITE_URL } from '../siteRoutes';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return siteRoutes.map(({ path }) => ({
    slug: path.split('/').filter(Boolean),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = `/${slug.join('/')}`;
  const route = routeByPath.get(path);
  if (!route) return {};

  return {
    title: route.title,
    description: route.description,
    keywords: [route.title, 'Z.F. Wadia College', 'N.K. Jhota College', 'Vidyamandir Society', 'Surat'],
    alternates: { canonical: path },
    openGraph: {
      title: `${route.title} | Z.F. Wadia College`,
      description: route.description,
      url: path,
      type: 'website',
      locale: 'en_IN',
      siteName: "Z.F. Wadia Women's College",
      images: [{ url: '/uploads/seed/hero-facade.jpg', alt: 'Z.F. Wadia College campus' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${route.title} | Z.F. Wadia College`,
      description: route.description,
      images: ['/uploads/seed/hero-facade.jpg'],
    },
  };
}

export default async function ContentPage({ params }) {
  const { slug } = await params;
  const route = routeByPath.get(`/${slug.join('/')}`);
  if (!route) notFound();

  const initialData = await getWebsiteData();
  return <CollegeSite pageKey={route.key} initialData={initialData} />;
}
