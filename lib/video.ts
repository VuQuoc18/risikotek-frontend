/**
 * Turns a YouTube or Vimeo page link into an embeddable player URL, keeping a start time (`t=1080`, `t=18m`).
 * Returns null for anything else, which callers play in a <video> element.
 */
export function embedUrl(url: string, { autoplay = false } = {}): string | null {
  const yt = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) {
    const params = new URLSearchParams({ rel: "0" });
    const start = startSeconds(url);
    if (start) params.set("start", String(start));
    if (autoplay) params.set("autoplay", "1");
    return `https://www.youtube-nocookie.com/embed/${yt[1]}?${params}`;
  }
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}${autoplay ? "?autoplay=1" : ""}`;
  return null;
}

function startSeconds(url: string): number {
  const m = url.match(/[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(\d+)?s?/);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}
