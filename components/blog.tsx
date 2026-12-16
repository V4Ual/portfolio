import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Eye, Calendar } from "lucide-react";

interface BlogPreviewPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImage: string | null;
  readTime: string;
  views: number;
  publishedAt: Date | null;
  category: { id: number; name: string; slug: string } | null;
}

/** Shared cover thumbnail with fallback gradient and category badge. */
function PostCover({
  post,
  className,
  fallbackLabel = "Article",
}: {
  post: BlogPreviewPost;
  className?: string;
  fallbackLabel?: string;
}) {
  return (
    <div className={`bg-muted/40 relative overflow-hidden ${className ?? ""}`}>
      {post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-transparent flex items-center justify-center p-8">
          <span className="text-primary font-mono text-xs tracking-widest uppercase font-semibold">
            {post.category?.name || fallbackLabel}
          </span>
        </div>
      )}
      {post.category && (
        <Badge
          variant="outline"
          className="absolute top-4 left-4 rounded-lg bg-background/90 backdrop-blur-md text-primary border-primary/30 font-mono text-[11px]"
        >
          {post.category.name}
        </Badge>
      )}
    </div>
  );
}

export async function Blog() {
  let posts: BlogPreviewPost[] = [];

  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      take: 3,
      orderBy: { publishedAt: "desc" },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });
  } catch (error) {
    console.error("Failed to load blog posts for homepage preview:", error);
  }

  if (posts.length === 0) return null;

  const [leadPost, ...secondaryPosts] = posts;

  return (
    <section id="blog" className="py-24 px-4 sm:px-6 border-t border-border/70 bg-card/20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* EDITORIAL SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/70 pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              05 / Technical Writing
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Engineering notes &amp; deep dives.
            </h2>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-xl px-5 py-2.5 h-auto bg-card border-border hover:border-primary/60 text-foreground text-xs sm:text-sm font-semibold group shrink-0"
          >
            <Link href="/blog">
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* LEAD FEATURED ARTICLE (HORIZONTAL SPLIT) */}
        {leadPost && (
          <Link
            href={`/blog/${leadPost.slug}`}
            className="group grid lg:grid-cols-12 rounded-3xl border border-border bg-card/75 backdrop-blur-xl overflow-hidden hover:border-primary/50 transition-all shadow-lg"
          >
            <PostCover
              post={leadPost}
              fallbackLabel="Featured Article"
              className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[300px]"
            />

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                  <Badge variant="secondary" className="font-mono text-[10px] uppercase">
                    Featured
                  </Badge>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {leadPost.readTime}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {leadPost.views} reads
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground group-hover:text-primary transition-colors leading-tight">
                  {leadPost.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed line-clamp-3">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  {leadPost.publishedAt
                    ? new Date(leadPost.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Recent"}
                </span>
                <span className="font-semibold text-primary inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  Read Featured Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* SECONDARY EDITORIAL CARDS */}
        {secondaryPosts.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {secondaryPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-border bg-card/75 backdrop-blur-xl hover:border-primary/50 transition-all overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <PostCover
                    post={post}
                    fallbackLabel="Architecture"
                    className="aspect-[16/9] w-full"
                  />

                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-2.5 text-[11px] font-mono text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-primary" />
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views} reads
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "Recent"}
                  </span>
                  <span className="font-semibold text-primary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
