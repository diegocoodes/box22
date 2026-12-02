"use client";

import { useEffect, useRef, useState } from "react";

export function WorkshopVideo({
  src,
  poster,
  className = "about-video",
  label = "vídeo da oficina",
}: {
  src: string;
  poster: string;
  className?: string;
  label?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const preference = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      const allowed = preference.current ?? !motion.matches;
      if (visible && allowed) void element.play().catch(() => {});
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      sync();
    }, { threshold: [0, 0.15] });
    observer.observe(element);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      element.pause();
    };
  }, [src]);

  function toggle() {
    const element = video.current;
    if (!element) return;
    preference.current = element.paused;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  }

  return (
    <video
      ref={video}
      className={className}
      src={src}
      poster={poster}
      width={720}
      height={1280}
      muted
      loop
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      role="button"
      tabIndex={0}
      aria-label={`${playing ? "Pausar" : "Reproduzir"} ${label}`}
      aria-pressed={playing}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          toggle();
        }
      }}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );
}
