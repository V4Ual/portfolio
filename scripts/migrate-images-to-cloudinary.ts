/**
 * Migration Script: Migrate existing in-database PostgreSQL images to Cloudinary CDN
 *
 * Usage:
 *   npx tsx scripts/migrate-images-to-cloudinary.ts
 */

import { PrismaClient } from "@prisma/client";
import { uploadImageBuffer, isCloudinaryConfigured } from "../lib/cloudinary";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Starting Blog Image Migration to Cloudinary CDN...\n");

  if (!isCloudinaryConfigured()) {
    console.error(
      "❌ Cloudinary is not configured. Please ensure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are set in your environment."
    );
    process.exit(1);
  }

  // Check existing BlogImage records
  const existingImages = await prisma.blogImage.findMany();
  console.log(`Found ${existingImages.length} image records in the database.`);

  const idToCloudinaryUrlMap = new Map<string, string>();

  for (const img of existingImages) {
    if (img.url && img.url.includes("cloudinary.com")) {
      console.log(`- Image ${img.id} (${img.filename}) already on Cloudinary: ${img.url}`);
      idToCloudinaryUrlMap.set(img.id, img.url);
      continue;
    }

    console.log(`- Image ${img.id} already has URL: ${img.url}`);
    idToCloudinaryUrlMap.set(img.id, img.url);
  }

  // Scan all posts to replace any legacy /api/images/[id] links in content, coverImage, ogImage
  const posts = await prisma.post.findMany();
  console.log(`\nScanning ${posts.length} posts for legacy /api/images/[id] links...`);

  let updatedPostsCount = 0;

  for (const post of posts) {
    let hasChanges = false;
    let newContent = post.content;
    let newCoverImage = post.coverImage;
    let newOgImage = post.ogImage;

    // Check coverImage
    if (newCoverImage && newCoverImage.startsWith("/api/images/")) {
      const match = newCoverImage.match(/\/api\/images\/([a-zA-Z0-9_-]+)/);
      if (match && idToCloudinaryUrlMap.has(match[1])) {
        newCoverImage = idToCloudinaryUrlMap.get(match[1])!;
        hasChanges = true;
      }
    }

    // Check ogImage
    if (newOgImage && newOgImage.startsWith("/api/images/")) {
      const match = newOgImage.match(/\/api\/images\/([a-zA-Z0-9_-]+)/);
      if (match && idToCloudinaryUrlMap.has(match[1])) {
        newOgImage = idToCloudinaryUrlMap.get(match[1])!;
        hasChanges = true;
      }
    }

    // Check content for /api/images/[id]
    idToCloudinaryUrlMap.forEach((cloudinaryUrl, id) => {
      const legacyPattern = new RegExp(`/api/images/${id}`, "g");
      if (legacyPattern.test(newContent)) {
        newContent = newContent.replace(legacyPattern, cloudinaryUrl);
        hasChanges = true;
      }
    });

    if (hasChanges) {
      await prisma.post.update({
        where: { id: post.id },
        data: {
          content: newContent,
          coverImage: newCoverImage,
          ogImage: newOgImage,
        },
      });
      console.log(`✔ Updated post "${post.title}" (${post.slug}) with Cloudinary URLs.`);
      updatedPostsCount++;
    }
  }

  console.log(`\n🎉 Migration complete! ${updatedPostsCount} posts updated.`);
}

main()
  .catch((err) => {
    console.error("Migration error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
