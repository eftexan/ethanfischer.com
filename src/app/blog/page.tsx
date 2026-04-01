import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-2 font-mono text-sm tracking-widest text-accent uppercase">Blog</p>
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Posts</h1>

      {posts.length === 0 ? (
        <p className="text-muted">No posts yet. Check back soon!</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <div className="mb-2 flex flex-wrap items-baseline gap-3">
                <h2 className="text-lg font-semibold transition-colors group-hover:text-accent">
                  {post.title}
                </h2>
                <time className="font-mono text-xs text-muted">{post.date}</time>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface-light px-2.5 py-0.5 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
