import React from "react";
import fs from "fs";
import path from "path";
import { blogPosts } from "@/lib/data/siteData";
import BlogListClient from "@/components/sections/BlogListClient";

export default function BlogPage() {
  let activeBlogs: any[] = blogPosts;

  try {
    const dbPath = path.join(process.cwd(), "data", "seo-db.json");
    if (fs.existsSync(dbPath)) {
      const fileContent = fs.readFileSync(dbPath, "utf8");
      const db = JSON.parse(fileContent);
      if (Array.isArray(db.blogs) && db.blogs.length > 0) {
        const published = db.blogs.filter((b: any) => b.status !== "draft");
        if (published.length > 0) {
          activeBlogs = published;
        }
      }
    }
  } catch {
    activeBlogs = blogPosts;
  }

  return <BlogListClient initialBlogs={activeBlogs} />;
}
