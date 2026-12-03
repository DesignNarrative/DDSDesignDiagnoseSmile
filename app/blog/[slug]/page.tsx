import React from "react";
import fs from "fs";
import path from "path";
import { blogPosts } from "@/lib/data/siteData";
import BlogDetailClient from "@/components/sections/BlogDetailClient";

export function generateStaticParams() {
  const slugs = new Set<string>();

  try {
    const dbPath = path.join(process.cwd(), "data", "seo-db.json");
    if (fs.existsSync(dbPath)) {
      const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));
      for (const b of db.blogs || []) {
        if (b.slug && b.status !== "draft") {
          slugs.add(b.slug);
        }
      }
    }
  } catch {
    // Fallback below
  }

  for (const b of blogPosts) {
    if (b.slug) slugs.add(b.slug);
  }

  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let matched: any = null;

  try {
    const dbPath = path.join(process.cwd(), "data", "seo-db.json");
    if (fs.existsSync(dbPath)) {
      const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));
      const dbBlogs = db.blogs || [];
      matched = dbBlogs.find((b: any) => b.slug === slug);
      if (matched && matched.status === "draft") {
        matched = null;
      }
    }
  } catch {
    matched = null;
  }

  if (!matched) {
    matched = blogPosts.find((b: any) => b.slug === slug) || null;
  }

  return <BlogDetailClient post={matched} />;
}
