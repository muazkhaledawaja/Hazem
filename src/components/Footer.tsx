import SectionLabel from "@/components/ui/SectionLabel";
import Timecode from "@/components/ui/Timecode";
import type { ContactContent } from "@/lib/supabase/types";

export default function Footer({ contact }: { contact: ContactContent | null }) {
  const pill = "px-5 py-3.5 border border-line-strong link-hover";
  return (
    <footer id="contact" className="relative pt-[clamp(80px,10vw,140px)] pb-12 px-[clamp(20px,4vw,56px)] border-t border-line text-center">
      <SectionLabel>07 / THAT&apos;S A WRAP</SectionLabel>
      {contact?.email ? (
        <a href={`mailto:${contact.email}`} className="block display link-hover" style={{ fontSize: "clamp(64px, 13vw, 200px)", lineHeight: 0.9 }}>
          Let&apos;s <span className="text-accent">roll.</span>
        </a>
      ) : (
        <p className="display m-0" style={{ fontSize: "clamp(64px, 13vw, 200px)", lineHeight: 0.9 }}>
          Let&apos;s <span className="text-accent">roll.</span>
        </p>
      )}
      {contact?.blurb && <p className="mt-7 mb-10 mx-auto max-w-[520px] text-muted text-[17px] leading-[1.6]">{contact.blurb}</p>}
      {contact && (
        <div className="flex justify-center gap-3 flex-wrap font-mono text-[13px] mt-10">
          {contact.email && <a href={`mailto:${contact.email}`} className={pill}>{contact.email}</a>}
          {contact.phone && <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={pill}>{contact.phone}</a>}
          {contact.linkedin && (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={pill}>
              LinkedIn ↗
            </a>
          )}
        </div>
      )}
      <div className="mt-24 flex justify-between flex-wrap gap-3 font-mono text-[11px] text-subtle">
        <span>© {new Date().getFullYear()} MOHAMED HAZEM</span>
        <span>
          <Timecode /> · END OF REEL
        </span>
      </div>
    </footer>
  );
}
