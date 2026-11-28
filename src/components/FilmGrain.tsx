export default function FilmGrain() {
  return (
    <svg
      className="grain fixed pointer-events-none z-50"
      aria-hidden="true"
      style={{ inset: "-10%", width: "120%", height: "120%", opacity: 0.07 }}
    >
      <filter id="grain-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>
  );
}
