export type YouTubePlayer = {
  mute(): void;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
  getCurrentTime(): number;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
};

type PlayerEvent = { target: YouTubePlayer; data: number };

type YouTubeAPI = {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady(event: PlayerEvent): void;
        onStateChange(event: PlayerEvent): void;
        onError(): void;
      };
    },
  ) => YouTubePlayer;
};

let apiPromise: Promise<YouTubeAPI> | undefined;

export function youtubeVideoId(src: string): string | null {
  try {
    const url = new URL(src);
    const host = url.hostname.replace(/^www\./, "");
    const id = host === "youtu.be"
      ? url.pathname.slice(1)
      : ["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)
        ? url.searchParams.get("v") ?? url.pathname.match(/^\/embed\/([^/]+)/)?.[1]
        : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function loadYouTubeAPI(): Promise<YouTubeAPI> {
  const target = window as Window & {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  };
  if (target.YT?.Player) return Promise.resolve(target.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise<YouTubeAPI>((resolve, reject) => {
    const previous = target.onYouTubeIframeAPIReady;
    const script = document.createElement("script");
    const timer = window.setTimeout(() => {
      script.remove();
      reject(new Error("YouTube player timed out"));
    }, 20_000);
    target.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timer);
      previous?.();
      if (target.YT?.Player) resolve(target.YT);
      else reject(new Error("YouTube player unavailable"));
    };
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      window.clearTimeout(timer);
      script.remove();
      reject(new Error("YouTube player could not load"));
    };
    document.head.appendChild(script);
  });

  return apiPromise;
}
