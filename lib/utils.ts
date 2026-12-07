import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const DEFAULT_SITE_URL = "https://www.vishalsharma.dev";

/**
 * Returns the normalized public base URL without a trailing slash.
 */
export function getBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_URL?.trim() || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

/**
 * Resolves a blog post canonical URL, normalizing apex/www variants of the same domain to baseUrl.
 */
export function resolveCanonicalUrl(
  rawCanonical: string | null | undefined,
  baseUrl: string,
  slug: string
): string {
  const fallback = `${baseUrl}/blog/${slug}`;
  const trimmed = rawCanonical?.trim();
  if (!trimmed) return fallback;

  try {
    const base = new URL(baseUrl);
    const parsed = new URL(trimmed, baseUrl);
    const stripWww = (host: string) => host.replace(/^www\./i, "");
    if (stripWww(parsed.hostname) === stripWww(base.hostname)) {
      parsed.protocol = base.protocol;
      parsed.host = base.host;
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}

export function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  return `${minutes} min read`;
}
