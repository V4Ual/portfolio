import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";

export const metadata = {
  title: "Edit Article | Blog CMS",
};

async function EditPostContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });

  if (!post) {
    notFound();
  }

  const initialData = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    coverImage: post.coverImage,
    published: post.published,
    featured: post.featured,
    categoryName: post.category?.name || "",
    tags: post.tags.map((t) => t.tag.name).join(", "),
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    canonicalUrl: post.canonicalUrl,
    ogImage: post.ogImage,
    status: post.status,
  };

  return <PostEditor initialData={initialData} />;
}

function EditPostFallback() {
  return (
    <div className="space-y-6 animate-pulse max-w-5xl mx-auto py-6">
      <div className="h-8 w-48 rounded-lg bg-muted" />
      <div className="h-12 w-full rounded-xl bg-muted" />
      <div className="h-96 w-full rounded-2xl bg-muted" />
    </div>
  );
}

export default function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<EditPostFallback />}>
      <EditPostContent params={params} />
    </Suspense>
  );
}
