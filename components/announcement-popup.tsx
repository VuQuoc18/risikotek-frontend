"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CmsLink, type LinkData } from "@/components/cms-link";
import { asset } from "@/lib/site-links";

export type Announcement = {
  enabled?: boolean | null;
  showOn?: "home" | "all" | null;
  delay?: number | null;
  kicker?: string | null;
  title?: string | null;
  text?: string | null;
  primary?: LinkData | null;
  videoUrl?: string | null;
  secondary?: LinkData | null;
};

const STORAGE_KEY = "rt-popup-dismissed";

/** YouTube and Vimeo links become embeddable player URLs; anything else plays in a <video> element. */
function embedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

function readDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function AnnouncementPopup({ data }: { data?: Announcement | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const closeVideoRef = useRef<HTMLButtonElement>(null);

  const title = data?.title?.trim();
  const active = Boolean(data?.enabled && title) && (data?.showOn === "all" || pathname === "/");

  useEffect(() => {
    if (!active || readDismissed() === title) {
      setOpen(false);
      return;
    }
    const timer = window.setTimeout(() => setOpen(true), Math.max(0, data?.delay ?? 3) * 1000);
    return () => window.clearTimeout(timer);
  }, [active, title, data?.delay]);

  const dismiss = () => {
    setOpen(false);
    setPlaying(false);
    try {
      if (title) localStorage.setItem(STORAGE_KEY, title);
    } catch {
      // Storage can be unavailable (private mode); the popup then simply returns on the next visit.
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (playing) setPlaying(false);
      else dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, playing]);

  useEffect(() => {
    if (!playing) return;
    closeVideoRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [playing]);

  if (!open || !data) return null;

  const { primary, secondary, videoUrl } = data;
  const embed = videoUrl ? embedUrl(videoUrl) : null;

  return (
    <>
      <aside className="rt-popup" role="dialog" aria-labelledby="rt-popup-title" aria-modal="false">
        <button type="button" className="rt-popup-close" onClick={dismiss} aria-label="Close">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <img className="rt-popup-wheel" src={asset("/assets/img/data-wheel-white.png")} alt="" width={56} height={56} />
        <div className="rt-popup-body">
          {data.kicker && <div className="rt-popup-kicker">{data.kicker}</div>}
          <h2 id="rt-popup-title">{title}</h2>
          {data.text && <p>{data.text}</p>}
          <div className="rt-popup-links">
            {primary?.label &&
              (videoUrl ? (
                <button type="button" className="rt-popup-primary" onClick={() => setPlaying(true)}>
                  {primary.label}
                </button>
              ) : (
                <CmsLink href={primary.href} newTab={primary.newTab} className="rt-popup-primary" onClick={dismiss}>
                  {primary.label}
                </CmsLink>
              ))}
            {secondary?.label && (
              <CmsLink href={secondary.href} newTab={secondary.newTab} className="rt-popup-secondary" onClick={dismiss}>
                {secondary.label} <span aria-hidden="true">→</span>
              </CmsLink>
            )}
          </div>
        </div>
      </aside>

      {playing && videoUrl && (
        <div className="rt-video" role="dialog" aria-modal="true" aria-label={title} onClick={() => setPlaying(false)}>
          <div className="rt-video-frame" onClick={(e) => e.stopPropagation()}>
            <button ref={closeVideoRef} type="button" className="rt-video-close" onClick={() => setPlaying(false)} aria-label="Close video">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {embed ? (
              <iframe src={embed} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            ) : (
              <video src={videoUrl} controls autoPlay playsInline />
            )}
          </div>
        </div>
      )}
    </>
  );
}
