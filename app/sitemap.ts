import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 3600; // Revalidate dynamic sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rawBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vishalsharma.dev';
  const baseUrl = rawBaseUrl.replace(/\/+$/, '');

  // Base static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];

  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      select: {
        slug: true,
        coverImage: true,
        updatedAt: true,
        publishedAt: true,
      },
      orderBy: {
        publishedAt: 'desc',
      },
    });

    const dynamicBlogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    }));

    return [...staticRoutes, ...dynamicBlogRoutes];
  } catch (error) {
    console.error('Error generating dynamic sitemap from Prisma:', error);
    return staticRoutes;
  }
}

