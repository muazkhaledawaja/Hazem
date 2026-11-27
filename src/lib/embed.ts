// Accepts a pasted <iframe> snippet, a YouTube watch/short link, or an embed URL
// and returns a URL safe to use as an iframe src (or null if none found).
export function toEmbedUrl(input: string | null | undefined): string | null {
  let s = (input ?? "").trim();
  if (!s) return null;

  // Pasted full <iframe ...> code: pull out the src attribute.
  const src = s.match(/src\s*=\s*["']([^"']+)["']/i);
  if (src) s = src[1];

  let url: URL;
  try {
    url = new URL(s);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = url.hostname.replace(/^www\.|^m\./, "");
  if (host === "youtu.be") return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
  if (host === "youtube.com") {
    const v = url.searchParams.get("v");
    if (url.pathname === "/watch" && v) return `https://www.youtube.com/embed/${v}`;
    const short = url.pathname.match(/^\/shorts\/([^/]+)/);
    if (short) return `https://www.youtube.com/embed/${short[1]}`;
  }
  if (host === "vimeo.com") {
    const id = url.pathname.match(/^\/(\d+)/);
    if (id) return `https://player.vimeo.com/video/${id[1]}`;
  }
  return url.toString();
}
