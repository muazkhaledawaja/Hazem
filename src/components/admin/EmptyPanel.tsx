import Link from "next/link";

export function EmptyPanel({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <section className="fade-sm flex-[3_1_460px] min-w-0 border border-dashed border-line-strong p-10 flex flex-col items-center gap-4 text-center">
      <p className="m-0 text-[14px] text-muted">{text}</p>
      <Link href={href} className="text-accent text-[14px] link-hover">
        {cta} →
      </Link>
    </section>
  );
}
