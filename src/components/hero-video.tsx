"use client";

import { useEffect, useRef, useState } from "react";
import {
  loadYouTubeAPI,
  youtubeVideoId,
  type YouTubePlayer,
} from "./youtube-player";

type VideoProps = { src: string; poster: string; start: number; end: number };

export function HeroVideo({ src, poster, start, end }: VideoProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  if (!enabled) return null;
  const id = youtubeVideoId(src);
  return id ? (
    <YouTubeBackground key={id} videoId={id} start={start} end={end} />
  ) : (
    <FileBackground key={src} src={src} poster={poster} start={start} end={end} />
  );
}

function YouTubeBackground({ videoId, start, end }: {
  videoId: string;
  start: number;
  end: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let disposed = false;
    let visible = true;
    let initialized = false;
    let playing = false;
    let rewinding = false;
    let player: YouTubePlayer | undefined;
    const rewind = (target: YouTubePlayer) => {
      if (rewinding) return;
      rewinding = true;
      target.seekTo(start, true);
    };
    const loopTimer = window.setInterval(() => {
      if (!initialized || !visible || !playing || !player) return;
      const time = player.getCurrentTime();
      if (rewinding) {
        if (time < end - 0.5) rewinding = false;
        return;
      }
      if (time >= end - 0.05) rewind(player);
    }, 50);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!initialized) return;
      if (visible) player?.playVideo();
      else player?.pauseVideo();
    });
    observer.observe(element);

    void loadYouTubeAPI().then((api) => {
      if (disposed) return;
      const mount = document.createElement("div");
      element.appendChild(mount);
      player = new api.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          start,
          end,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady({ target }) {
            if (disposed) return;
            initialized = true;
            target.mute();
            const iframe = target.getIframe();
            iframe.tabIndex = -1;
            iframe.title = "Vídeo de fundo da Box22";
            iframe.setAttribute("aria-hidden", "true");
            if (visible) target.playVideo();
            else target.pauseVideo();
          },
          onStateChange({ data, target }) {
            if (disposed) return;
            playing = data === 1;
            if (data === 0 && visible) {
              rewind(target);
              target.playVideo();
            }
            if (!playing) return;
            if (visible) setReady(true);
            else target.pauseVideo();
          },
          onError() {
            if (!disposed) setFailed(true);
          },
        },
      });
    }).catch(() => {
      if (!disposed) setFailed(true);
    });

    return () => {
      disposed = true;
      observer.disconnect();
      window.clearInterval(loopTimer);
      player?.destroy();
    };
  }, [videoId, failed, start, end]);

  if (failed) return null;

  return (
    <div
      ref={container}
      className="hero-video hero-youtube"
      data-ready={ready}
      aria-hidden="true"
    />
  );
}

function FileBackground({ src, poster, start, end }: VideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void element.play().catch(() => {});
      } else {
        element.pause();
      }
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.pause();
    };
  }, [failed, src]);

  if (failed) return null;

  return (
    <video
      ref={video}
      className="hero-video"
      data-ready={ready}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      onLoadedData={() => {
        if (video.current) video.current.currentTime = start;
        setReady(true);
      }}
      onTimeUpdate={() => {
        if (video.current && video.current.currentTime >= end) {
          video.current.currentTime = start;
        }
      }}
      onError={() => setFailed(true)}
    />
  );
}
