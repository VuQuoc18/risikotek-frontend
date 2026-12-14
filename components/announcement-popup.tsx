"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Actions, type ButtonData, CmsLink, type LinkData } from "@/components/cms-link";
import { asset } from "@/lib/site-links";
import { embedUrl } from "@/lib/video";

export type Announcement = {
  enabled?: boolean | null;
  showOn?: "home" | "all" | null;
  delay?: number | null;
  kicker?: string | null;
  title?: string | null;
  text?: string | null;
  primary?: LinkData | null;
  videoUrl?: string | null;
  videoPoster?: string | null;
  modal?: { kicker?: string | null; title?: string | null; text?: string | null; actions?: ButtonData[] | null } | null;
  secondary?: LinkData | null;
};

const STORAGE_KEY = "rt-popup-dismissed";

function readDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const CloseIcon = ({ size = 22 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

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

  // Closing the popup, or following one of its links, hides it until its title changes.
  const dismiss = () => {
    setOpen(false);
    try {
      if (title) localStorage.setItem(STORAGE_KEY, title);
    } catch {
      // Storage can be unavailable (private mode); the popup then simply returns on the next visit.
    }
  };

  const openVideo = () => {
    setPlaying(true);
    dismiss();
  };

  const closeVideo = () => setPlaying(false);

  useEffect(() => {
    if (!open && !playing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (playing) closeVideo();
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

  if (!data) return null;
  const { primary, secondary, videoUrl, modal } = data;
  const embed = videoUrl ? embedUrl(videoUrl, { autoplay: true }) : null;
  const modalTitle = modal?.title || title;

  return (
    <>
      {open && (
        <aside className="rt-popup" role="dialog" aria-labelledby="rt-popup-title" aria-modal="false">
          <button type="button" className="rt-popup-close" onClick={dismiss} aria-label="Close">
            <CloseIcon />
          </button>
          <img className="rt-popup-wheel" src={asset("/assets/img/data-wheel-white.png")} alt="" width={56} height={56} />
          <div className="rt-popup-body">
            {data.kicker && <div className="rt-popup-kicker">{data.kicker}</div>}
            <h2 id="rt-popup-title">{title}</h2>
            {data.text && <p>{data.text}</p>}
            <div className="rt-popup-links">
              {primary?.label &&
                (videoUrl ? (
                  <button type="button" className="rt-popup-primary" onClick={openVideo}>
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
      )}

      {playing && videoUrl && (
        <div className="rt-video">
          <div className="rt-video-backdrop" onClick={closeVideo} />
          <div className="rt-video-dialog" role="dialog" aria-modal="true" aria-labelledby="rt-video-title">
            <button ref={closeVideoRef} type="button" className="rt-video-close" onClick={closeVideo} aria-label="Close video">
              <CloseIcon size={26} />
            </button>
            <div className="rt-video-header">
              {modal?.kicker && <span>{modal.kicker}</span>}
              <h2 id="rt-video-title">{modalTitle}</h2>
              {modal?.text && <p>{modal.text}</p>}
            </div>
            <div className="rt-video-frame">
              {embed ? (
                <iframe src={embed} title={modalTitle ?? "Video"} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              ) : (
                <video src={videoUrl} poster={data.videoPoster ?? undefined} controls autoPlay muted loop playsInline />
              )}
            </div>
            {!!modal?.actions?.length && (
              <div onClick={closeVideo}>
                <Actions actions={modal.actions} className="rt-video-footer" />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
