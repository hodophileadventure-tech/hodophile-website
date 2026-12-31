"use client";

import { useRef, useState } from "react";

type HeroVideoProps = { src: string; phoneSrc?: string; poster?: string; className: string };

/** Silent looping header video with a pause control (WCAG 2.2.2). */
export function HeroVideo({ src, phoneSrc, poster, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster}
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className={`site-hero-video ${className}`}
      >
        {phoneSrc ? <source src={phoneSrc} type="video/mp4" media="(max-width: 640px) and (prefers-reduced-motion: no-preference)" /> : null}
        <source src={src} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="site-hero-video-toggle"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
        </svg>
      </button>
    </>
  );
}
