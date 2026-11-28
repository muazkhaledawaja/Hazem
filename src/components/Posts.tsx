import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import type { Post } from "@/lib/supabase/types";

function Card({ post }: { post: Post }) {
  return (
    <div className="clip h-full bg-surface border border-line overflow-hidden">
      {post.image_url && (
        <div className="aspect-[16/10] relative overflow-hidden bg-raised">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image_url} alt="" className="still absolute inset-0 w-full h-full object-cover" loading="lazy" />
        </div>
      )}
      <div className="p-5">
        <span className="mono text-[11px] text-accent" style={{ letterSpacing: "0.1em" }}>{post.kind}</span>
        <h3 className="display text-[24px] mt-1.5 mb-2">{post.title}</h3>
        {post.excerpt && <p className="m-0 text-muted text-[14px] leading-[1.6] whitespace-pre-line">{post.excerpt}</p>}
        {post.kind === "note" && post.body && (
          <p className="mt-2 mb-0 text-muted text-[14px] leading-[1.6] whitespace-pre-line">{post.body}</p>
        )}
      </div>
    </div>
  );
}

export default function Posts({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <section id="posts" className="pb-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto">
      <SectionLabel>06 / BEHIND THE SCENES — JOURNAL</SectionLabel>
      <h2 className="display m-0 mb-12" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>Latest posts</h2>
      <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" }}>
        {posts.map((post) =>
          post.kind === "article" ? (
            <Link key={post.id} href={`/posts/${post.slug}`} className="block h-full">
              <Card post={post} />
            </Link>
          ) : post.link_url ? (
            <a key={post.id} href={post.link_url} target="_blank" rel="noopener noreferrer" className="block h-full">
              <Card post={post} />
            </a>
          ) : (
            <Card key={post.id} post={post} />
          )
        )}
      </div>
    </section>
  );
}
