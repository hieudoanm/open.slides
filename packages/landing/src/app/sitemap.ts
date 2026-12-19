import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = 'https://hieudoanm.github.io/open.slides/';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
];

export default sitemap;
