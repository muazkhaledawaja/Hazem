"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import Timecode from "@/components/ui/Timecode";
import { thumbnailFor, toEmbedUrl } from "@/lib/embed";
import type { Video } from "@/lib/supabase/types";

function Still({ video, label }: { video: Video; label: string }) {
  const [broken, setBroken] = useState(false);
  const src = thumbnailFor(video.embed);
  return (
    <div className="still absolute inset-0 flex items-center justify-center bg-raised">
      {src && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" onError={() => setBroken(true)} className="w-full h-full object-cover" />
      ) : (
        <span className="mono text-[11px] text-subtle">{label}</span>
      )}
    </div>
  );
}

function Player({ video }: { video: Video }) {
  return (
    <iframe
      src={toEmbedUrl(video.embed)!}
      className="absolute inset-0 w-full h-full z-10"
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      title={video.title}
    />
  );
}

export default function Work({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  if (!videos.length) return null;
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = videos.filter((v) => v.id !== featured.id);
  const canPlay = (v: Video) => !!toEmbedUrl(v.embed);

  return (
    <section id="work" className="pb-[clamp(80px,10vw,140px)] px-[clamp(20px,4vw,56px)] max-w-[1440px] mx-auto">
      <SectionLabel>03 / DAILIES — SELECTED WORK</SectionLabel>
      <h2 className="display m-0 mb-12" style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}>See it in motion</h2>

      <div className="clip relative aspect-video md:aspect-[2.39/1] bg-card border border-line overflow-hidden mb-6">
        {playing === featured.id ? (
          <Player video={featured} />
        ) : (
          <button
            type="button"
            onClick={() => canPlay(featured) && setPlaying(featured.id)}
            disabled={!canPlay(featured)}
            className="absolute inset-0 w-full text-left cursor-pointer disabled:cursor-default"
            aria-label={canPlay(featured) ? `Play ${featured.title}` : `${featured.title} — coming soon`}
          >
            <Still video={featured} label="SHOWREEL — STILL COMING SOON" />
            <div className="absolute inset-0 bg-bg/50" aria-hidden="true" />
            <div className="absolute left-6 top-5 flex gap-2.5 items-center font-mono text-[12px]">
              <span className="rec w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <Timecode />
            </div>
            <div className="absolute left-6 right-6 bottom-6 flex justify-between items-end gap-4">
              <div className="min-w-0">
                <div className="display" style={{ fontSize: "clamp(28px, 4vw, 56px)" }}>{featured.title}</div>
                <div className="text-muted text-[15px] mt-1.5 line-clamp-2">{featured.description}</div>
              </div>
              <span
                className="w-12 h-12 md:w-[72px] md:h-[72px] rounded-full bg-accent text-on-accent flex items-center justify-center text-lg md:text-[22px] shrink-0"
                aria-hidden="true"
              >
                {canPlay(featured) ? "▶" : "…"}
              </span>
            </div>
          </button>
        )}
      </div>

      {rest.length > 0 && (
        <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" }}>
          {rest.map((v, i) => (
            <article key={v.id} className="clip bg-surface border border-line">
              <div className="sprockets" aria-hidden="true" />
              <div className="relative aspect-video overflow-hidden">
                {playing === v.id ? (
                  <Player video={v} />
                ) : (
                  <button
                    type="button"
                    onClick={() => canPlay(v) && setPlaying(v.id)}
                    disabled={!canPlay(v)}
                    className="absolute inset-0 w-full cursor-pointer disabled:cursor-default"
                    aria-label={canPlay(v) ? `Play ${v.title}` : `${v.title} — in post`}
                  >
                    <Still video={v} label="NO STILL YET" />
                    <span
                      className={`absolute right-3 top-2.5 font-mono text-[11px] px-2 py-1 ${canPlay(v) ? "bg-accent text-on-accent" : "bg-line text-text"}`}
                    >
                      {canPlay(v) ? "WATCH" : "IN POST"}
                    </span>
                  </button>
                )}
              </div>
              <div className="sprockets" aria-hidden="true" />
              <div className="p-5">
                <div className="mono text-[11px] text-accent" style={{ letterSpacing: "0.1em" }}>
                  CLIP {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="display text-[26px] my-1.5">{v.title}</h3>
                <p className="m-0 text-muted text-[14px] leading-[1.55]">{v.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
