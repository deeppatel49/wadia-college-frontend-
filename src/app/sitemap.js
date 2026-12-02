import { SITE_URL, siteRoutes } from './siteRoutes';

export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    ...siteRoutes.map(({ path }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'monthly',
      priority: path.split('/').filter(Boolean).length > 2 ? 0.6 : 0.8,
    })),
  ];
}
