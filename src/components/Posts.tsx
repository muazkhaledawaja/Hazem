import Link from "next/link";
import { palette as P } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";
import Glass from "@/components/ui/Glass";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Post } from "@/lib/supabase/types";

type Props = { posts: Post[] };

function Card({ post }: { post: Post }) {
  return (
    <Glass className="overflow-hidden group h-full" glow>
      {post.image_url && (
        <div className="aspect-[16/10] relative" style={{ background: P.bg }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image_url}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-4 sm:p-6">
        <span
          className="text-[9px] uppercase tracking-[0.2em]"
          style={{ color: P.pacific, fontWeight: 500 }}
        >
          {post.kind}
        </span>
        <h3 className="text-sm sm:text-base font-heading font-bold mt-1 mb-1.5" style={{ color: P.pale }}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-[11px] sm:text-xs whitespace-pre-line" style={{ color: P.muted, lineHeight: 1.8, fontWeight: 300 }}>
            {post.excerpt}
          </p>
        )}
        {post.kind === "note" && post.body && (
          <p className="text-[11px] sm:text-xs mt-2 whitespace-pre-line" style={{ color: P.text, lineHeight: 1.8, fontWeight: 300 }}>
            {post.body}
          </p>
        )}
      </div>
    </Glass>
  );
}

export default function Posts({ posts }: Props) {
  if (posts.length === 0) return null;

  return (
    <section id="posts" className="py-20 sm:py-32 px-5 sm:px-8" style={{ background: P.bg }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Journal" title={<>Latest <span style={{ color: P.frozen }}>Posts</span></>} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-12 sm:mt-16">
          {posts.map((post, i) => (
            <Reveal key={post.id} delay={0.06 * i}>
              {post.kind === "article" ? (
                <Link href={`/posts/${post.slug}`} className="block h-full">
                  <Card post={post} />
                </Link>
              ) : post.link_url ? (
                <a href={post.link_url} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <Card post={post} />
                </a>
              ) : (
                <Card post={post} />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
