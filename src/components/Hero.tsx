export default function Hero() {
  return (
    <header className="relative flex flex-col justify-center px-[clamp(20px,4vw,56px)] py-32 min-h-[min(820px,100svh)]">
      <div className="bar absolute inset-x-0 top-0 bg-letterbox z-[5]" style={{ height: 44 }} aria-hidden="true" />
      <div className="bar absolute inset-x-0 bottom-0 bg-letterbox z-[5]" style={{ height: 44 }} aria-hidden="true" />
      <div
        className="absolute pointer-events-none border border-line"
        style={{ inset: "64px clamp(20px,4vw,56px)" }}
        aria-hidden="true"
      />

      <div className="fade mono text-[13px] text-accent mb-6 relative" style={{ animationDelay: "1.4s", letterSpacing: "0.2em" }}>
        SCENE 01 — TAKE 01 · ADVERTISING / FILMMAKING / BRAND
      </div>
      <h1
        className="display m-0 relative"
        style={{ fontSize: "clamp(72px, 15vw, 232px)", lineHeight: 0.88, letterSpacing: "-0.01em" }}
      >
        <span className="block overflow-hidden">
          <span className="rise" style={{ animationDelay: "1.2s" }}>Mohamed</span>
        </span>
        <span className="block overflow-hidden">
          <span className="rise outline-text" style={{ animationDelay: "1.35s" }}>Hazem</span>
        </span>
      </h1>
      <div className="fade relative flex flex-col md:flex-row gap-8 md:items-end justify-between mt-10" style={{ animationDelay: "1.8s" }}>
        <p className="m-0 max-w-[440px] text-[19px] leading-normal text-muted">
          Inspiring brands through storytelling &amp; strategy — from the brief to the final cut.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a href="#work" className="inline-flex items-center gap-2.5 px-6 py-4 bg-accent text-on-accent font-semibold text-[15px]">
            ▶ Play showreel
          </a>
          <a href="#about" className="px-6 py-4 border border-line-strong text-[15px] link-hover">
            About me
          </a>
        </div>
      </div>
      <div
        className="hidden md:block absolute mono text-[11px] text-subtle text-right leading-[1.8]"
        style={{ right: "clamp(20px,4vw,56px)", bottom: 84, letterSpacing: "0.1em" }}
        aria-hidden="true"
      >
        ISO 800 · 24 FPS · 2.39:1
        <br />
        CAIRO, EG
      </div>
    </header>
  );
}
