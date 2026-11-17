import { prisma } from "../lib/prisma";

async function main() {
  const images = await prisma.blogImage.findMany();
  console.log("Successfully connected! Current blog_images count:", images.length);
  if (images.length > 0) {
    console.log("Sample image row structure:", images[0]);
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
