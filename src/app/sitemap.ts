import type { MetadataRoute } from 'next';
import { blogService } from '@/services/blogService';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://dhruvkumar.tech';
  const pages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: base + '/blog', changeFrequency: 'weekly', priority: 0.8 },
  ];
  try {
    const posts = await blogService.getBlogPosts(false);
    for (const post of posts) {
      pages.push({ url: base + '/blog/' + encodeURIComponent(post.slug), ...(post.publishedAt ? { lastModified: post.publishedAt } : {}), changeFrequency: 'monthly', priority: 0.6 });
    }
  } catch { /* keep core public routes discoverable */ }
  return pages;
}
