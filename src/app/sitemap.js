import { SITE_URL, siteRoutes } from './siteRoutes';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...siteRoutes.map(({ path }) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: path.split('/').filter(Boolean).length > 2 ? 0.6 : 0.8,
    })),
  ];
}
