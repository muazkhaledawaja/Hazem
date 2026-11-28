import Link from "next/link";
import Timecode from "@/components/ui/Timecode";

const LINKS = [
  ["/#about", "About"],
  ["/#timeline", "Timeline"],
  ["/#work", "Work"],
  ["/#credits", "Credits"],
  ["/#contact", "Contact"],
] as const;

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] tracking-[0.08em] px-[clamp(20px,4vw,56px)] py-[18px] backdrop-blur-sm"
      style={{ background: "rgba(10,18,32,0.85)" }}
      aria-label="Main"
    >
      <div className="flex items-center gap-2.5">
        <span className="rec w-[9px] h-[9px] rounded-full bg-accent" aria-hidden="true" />
        <span>REC</span>
        <Timecode className="text-subtle" />
      </div>
      <div className="hidden md:flex gap-7">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className="link-hover uppercase">
            {label}
          </Link>
        ))}
      </div>
      <Link
        href="/#contact"
        className="px-[18px] py-3 border border-accent text-accent hover:bg-accent hover:text-on-accent transition-colors"
      >
        LET&apos;S ROLL →
      </Link>
    </nav>
  );
}
