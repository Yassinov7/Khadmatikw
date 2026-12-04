import type { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { slugify } from '@/utils/slugify';

// Product and article URLs come from Supabase; do not require database access
// while the static build is generating route output.
export const revalidate = 0;

import { SITE_URL, iptvLandingFor } from '@/lib/seo';

const BASE_URL = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'daily' as const },
    { path: '/products', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/offers', priority: 0.8, changeFrequency: 'daily' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'daily' as const },
    { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/internet-services', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/internet-services/wifi-extender', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/internet-services/maqwi-service', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/internet-services/best-internet', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/football', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/web-development-service', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/web-design', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/software-solutions', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/additional-services', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/web-applications', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/satellite-service', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/camera-service', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/intercom-service', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/who-is-alrajaa', priority: 0.7, changeFrequency: 'monthly' as const },
    // IPTV subscriptions
    { path: '/iptv/berlin', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/iptv/spider', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/iptv/genie', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/iptv/flash-4k', priority: 0.8, changeFrequency: 'weekly' as const },
    // Football & leagues
    { path: '/football/champions-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/afc-champions-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/premier-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/la-liga', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/serie-a', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/bundesliga', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/kuwait-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/saudi-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/uae-league', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/football/qatar-league', priority: 0.8, changeFrequency: 'weekly' as const },
  ];

  // المنتجات
  const productsResult = await supabase
    .from('products')
    .select('id, name');

  // العروض
  const offersResult = await supabase
    .from('offers')
    .select('id, title, end_date');

  // المدونات
  const blogPostsResult = await supabase
    .from('blog_posts')
    .select('id, title');

  if (productsResult.error) {
    throw new Error(`Failed to build product sitemap entries: ${productsResult.error.message}`);
  }
  if (offersResult.error) {
    throw new Error(`Failed to build offer sitemap entries: ${offersResult.error.message}`);
  }
  if (blogPostsResult.error) {
    throw new Error(`Failed to build article sitemap entries: ${blogPostsResult.error.message}`);
  }

  const products = productsResult.data ?? [];
  const offers = offersResult.data ?? [];
  const blogPosts = blogPostsResult.data ?? [];

  return [
    // Static routes
    ...staticRoutes.map(route => ({
      url: `${BASE_URL}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),


    // Products
    ...products.filter(product => !iptvLandingFor(product.name)).map(product => ({
      url: `${BASE_URL}/products/${slugify(product.name)}-${product.id}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8
    })),

    // Offers
    ...offers.filter(offer => !offer.end_date || new Date(offer.end_date) >= now).map(offer => ({
      url: `${BASE_URL}/offers/${slugify(offer.title)}-${offer.id}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7
    })),

    // Blog posts
    ...blogPosts.filter(post => post.id !== 40 && post.id !== 44 && !iptvLandingFor(post.title)).map(post => ({
      url: `${BASE_URL}/blog/${slugify(post.title)}-${post.id}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6
    }))
  ];
}
