"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LiquidMetalShader = dynamic(() => import("./ui/liquid-metal-shader"), { ssr: false });

export function MetalBackground({ tone = "dark" }: { tone?: "dark" | "light" | "red" }) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEnabled(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className={`metal-background${tone === "dark" ? "" : ` metal-background--${tone}`}`} aria-hidden="true">
      {enabled && (
        <LiquidMetalShader
          baseColor={tone === "red" ? "#26030b" : tone === "light" ? "#000000" : "#09090b"}
          metalColor={tone === "red" ? "#b0102c" : tone === "light" ? "#707070" : "#686b73"}
          highlightColor={tone === "red" ? "#ff4b60" : tone === "light" ? "#c5c5c5" : "#c5c6cc"}
          distortion={0.7}
          speed={tone === "red" ? 0.48 : 0.3}
          scale={1.4}
          pixelRatio={0.65}
          interactive={false}
        />
      )}
    </div>
  );
}
