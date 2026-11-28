// Design tokens — mirror of the @theme block in src/app/globals.css; keep in sync.
// Solid colors stay 6-digit hex so callers can append alpha: `${P.accent}25`.
// "Cutting Room" palette. Legacy keys (deep, pacific, pale…) are aliases kept so
// older admin pages keep compiling; prefer the semantic keys in new code.
const bg = "#0A1220";
const surface = "#0F1A2C";
const card = "#121F33";
const raised = "#152339";
const border = "#1E2D45";
const borderStrong = "#2C3F5C";
const text = "#E3EEF6";
const textMuted = "#A9B9CB";
const textSubtle = "#8FA3B8";
const accent = "#5FB8DC";
const warning = "#E8B04A";
const danger = "#F07A7A";

export const palette = {
  bg,
  surface,
  card,
  raised,
  borderStrong,
  textMuted,
  textSubtle,
  accent,
  onAccent: bg,
  // Legacy aliases
  deep: bg,
  navy: card,
  yale: raised,
  yaleLight: borderStrong,
  fresh: accent,
  pacific: accent,
  frozen: accent,
  pale: text,
  text: textMuted,
  soft: textMuted,
  muted: textSubtle,
  border,
  borderHover: borderStrong,
  surfaceHover: raised,
  field: bg,
  danger,
  dangerText: danger,
  warning,
  warningText: warning,
} as const;

export const ease = [0.2, 0.8, 0.2, 1] as const;

export type Palette = typeof palette;
