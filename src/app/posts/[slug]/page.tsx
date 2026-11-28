import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { palette as P } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getContact, getPostBySlug } from "@/lib/data";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {};
}

export default async function PostPage({ params }: Params) {
  const [post, contact] = await Promise.all([getPostBySlug((await params).slug), getContact()]);
  if (!post) notFound();

  const paragraphs = (post.body ?? "").split(/\n\s*\n/).filter((p) => p.trim());

  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100vh" }}>
      <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-16 pb-20">
        <Link href="/#posts" className="text-[10px] uppercase tracking-[0.2em]" style={{ color: P.pacific }}>
          ← Back
        </Link>
        <h1 className="display text-3xl sm:text-5xl mt-6 mb-4" style={{ color: P.pale }}>
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-sm sm:text-base mb-8" style={{ color: P.muted, fontWeight: 300 }}>
            {post.excerpt}
          </p>
        )}
        {post.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.image_url} alt={post.title} className="w-full mb-10" style={{ border: `1px solid ${P.border}` }} />
        )}
        <div className="flex flex-col gap-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-sm sm:text-base whitespace-pre-line" style={{ color: P.text, lineHeight: 1.9, fontWeight: 300 }}>
              {p}
            </p>
          ))}
        </div>
        {post.link_url && (
          <a href={post.link_url} target="_blank" rel="noopener noreferrer" className="inline-block mt-10 text-xs uppercase tracking-[0.2em]" style={{ color: P.pacific }}>
            Visit link →
          </a>
        )}
      </article>
      </main>
      <Footer contact={contact} />
    </>
  );
}
