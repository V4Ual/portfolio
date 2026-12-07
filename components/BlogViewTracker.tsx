"use client";

import { useEffect, useRef } from "react";
import { incrementViewsAction } from "@/app/actions/blog";

export function BlogViewTracker({ slug }: { slug: string }) {
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (trackedRef.current === slug) return;
    trackedRef.current = slug;
    void incrementViewsAction(slug);
  }, [slug]);

  return null;
}
