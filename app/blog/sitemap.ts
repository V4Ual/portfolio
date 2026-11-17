import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 3600; // Revalidate dynamic blog sitemap every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rawBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vishalsharma.dev';
  const baseUrl = rawBaseUrl.replace(/\/+$/, '');

  // Blog main landing page
  const blogIndexRoute: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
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

    const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    }));

    return [...blogIndexRoute, ...postRoutes];
  } catch (error) {
    console.error('Error generating dedicated blog sitemap from Prisma:', error);
    return blogIndexRoute;
  }
}
