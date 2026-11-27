// Design tokens — mirror of the @theme block in src/app/globals.css; keep in sync.
// Solid colors stay 6-digit hex so callers can append alpha: `${P.pacific}25`.
export const palette = {
  // Base
  deep: "#050A12",
  bg: "#080E18",
  navy: "#001f36",
  // Brand
  yale: "#1b4965",
  yaleLight: "#2b74a1",
  fresh: "#5fa8d3",
  pacific: "#62b6cb",
  frozen: "#bee9e8",
  pale: "#cae9ff",
  // Text
  text: "rgba(202,233,255,0.75)",
  soft: "rgba(202,233,255,0.55)",
  muted: "rgba(190,233,232,0.35)",
  // Lines & surfaces
  border: "rgba(98,182,203,0.12)",
  borderHover: "rgba(98,182,203,0.3)",
  surface: "rgba(27,73,101,0.07)",
  surfaceHover: "rgba(27,73,101,0.14)",
  field: "rgba(27,73,101,0.15)",
  // Status
  danger: "#ff5050",
  dangerText: "#ffb4b4",
  warning: "#ffc850",
  warningText: "#ffd97a",
} as const;

export const ease = [0.22, 1, 0.36, 1] as const;

export type Palette = typeof palette;

export const NAV_LINKS = [
  "About",
  "Skills",
  "Experience",
  "Portfolio",
  "Work",
  "Contact",
] as const;
