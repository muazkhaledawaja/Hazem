// Parses free-text experience periods ("Oct 2025 – Feb 2026", "Aug – Oct 2024",
// "Sep 2025", "2024 – Present") into month indexes so roles can be drawn as clips.
// ponytail: heuristic parser; unparseable periods fall back to equal slots.
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const TOKEN = /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:\s+(\d{4}))?|\b(\d{4})\b|\b(present|now|current)\b/gi;

export type Span = { start: number; end: number }; // months since year 0, inclusive

export function parsePeriod(period: string, now = new Date()): Span | null {
  const pts: { m: number | null; y: number | null }[] = [];
  for (const t of period.matchAll(TOKEN)) {
    if (t[4]) pts.push({ m: now.getMonth(), y: now.getFullYear() });
    else if (t[1]) pts.push({ m: MONTHS.indexOf(t[1].toLowerCase().slice(0, 3)), y: t[2] ? +t[2] : null });
    else pts.push({ m: null, y: +t[3] });
  }
  if (!pts.length) return null;
  // "Aug – Oct 2024": borrow the year from the next point.
  for (let i = pts.length - 2; i >= 0; i--) if (pts[i].y == null) pts[i].y = pts[i + 1].y;
  if (pts.some((p) => p.y == null)) return null;
  const first = pts[0];
  const last = pts[pts.length - 1];
  const start = first.y! * 12 + (first.m ?? 0);
  const end = last.y! * 12 + (last.m ?? 11);
  return end >= start ? { start, end } : null;
}

const SHORT = MONTHS.map((m) => m.toUpperCase());
export const monthLabel = (i: number, long = false) =>
  `${SHORT[i % 12]} ${long ? Math.floor(i / 12) : String(Math.floor(i / 12)).slice(2)}`;

export type Clip<T> = { item: T; left: number; width: number };

/** Lays items out on a shared timeline (percentages). Equal slots if any period can't be parsed. */
export function layoutTimeline<T extends { period: string }>(items: T[]) {
  const spans = items.map((i) => parsePeriod(i.period));
  if (!items.length) return { clips: [] as Clip<T>[], ticks: [] as string[] };
  if (spans.some((s) => !s)) {
    const w = 100 / items.length;
    // Rows come newest-first; the timeline reads left→right oldest-first.
    const clips = [...items].reverse().map((item, i) => ({ item, left: i * w, width: w - 0.5 }));
    return { clips, ticks: [] };
  }
  const min = Math.min(...spans.map((s) => s!.start));
  const max = Math.max(...spans.map((s) => s!.end)) + 1;
  const total = max - min;
  const clips = items.map((item, i) => {
    const s = spans[i]!;
    return { item, left: ((s.start - min) / total) * 100, width: Math.max(((s.end + 1 - s.start) / total) * 100 - 0.4, 1.5) };
  });
  const ticks = Array.from({ length: 5 }, (_, i) => monthLabel(Math.round(min + ((total - 1) * i) / 4)));
  return { clips, ticks };
}

/** Short clip tag: first word of the company, uppercased. */
export const clipTag = (company: string) => company.split(/[\s(]/)[0].toUpperCase();
