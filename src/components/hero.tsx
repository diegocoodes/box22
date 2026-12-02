import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/mr-dafoe/latin-400.css";
import { site } from "@/content/site";
import { WhatsAppLink } from "./ui";
import { HeroVideo } from "./hero-video";
import { MetalBackground } from "./metal-background";

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      aria-labelledby="hero-title"
      data-has-video={Boolean(site.hero.video)}
    >
      <MetalBackground />
      <div className="hero-media" aria-hidden="true">
        <Image
          src={site.hero.image}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
        />
        {site.hero.video && (
          <HeroVideo
            src={site.hero.video}
            poster={site.hero.image}
            start={site.hero.videoStart}
            end={site.hero.videoEnd}
          />
        )}
      </div>
      <svg
        className="hero-monogram"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-lettering" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#390a0e" />
            <stop offset="0.3" stopColor="var(--hero-accent)" />
            <stop offset="0.58" stopColor="#28070a" />
            <stop offset="0.82" stopColor="#941923" />
            <stop offset="1" stopColor="#100304" />
          </linearGradient>
        </defs>
        <text
          x="720"
          y="875"
          textAnchor="middle"
          fontSize="1150"
          textLength="1750"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#hero-lettering)"
        >
          BOX22
        </text>
      </svg>
      <div className="hero-shade" aria-hidden="true" />
      <span className="hero-cross hero-cross-left" aria-hidden="true" />
      <span className="hero-cross hero-cross-right" aria-hidden="true" />
      <div className="container hero-shell">
        <div className="hero-center">
          <div className="hero-composition">
            <div className="hero-lettering">
              <h1 id="hero-title" aria-label="BOX22">
                <span className="hero-title" aria-hidden="true">
                  {Array.from("BOX22").map((letter, index) => (
                    <span className="hero-character" data-character={letter} key={index} style={{ "--letter-index": index } as CSSProperties}>
                      <span className="hero-character-face">{letter}</span>
                    </span>
                  ))}
                </span>
              </h1>
              <svg
                className="hero-signature"
                viewBox="0 0 1100 300"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="signature-red" x1="0" y1="0" x2="0.2" y2="1">
                    <stop offset="0" stopColor="#920e1b" />
                    <stop offset="0.35" stopColor="#f5293c" />
                    <stop offset="0.5" stopColor="#ff6671" />
                    <stop offset="0.58" stopColor="#c4222c" />
                    <stop offset="0.82" stopColor="#e41e34" />
                    <stop offset="1" stopColor="#9b0c1a" />
                  </linearGradient>
                  <linearGradient id="signature-glint">
                    <stop offset="0" stopColor="white" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#fff4f4" stopOpacity="0.85" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="signature-mask">
                    <text x="130" y="205" textLength="860" lengthAdjust="spacingAndGlyphs">Estética automotiva</text>
                  </clipPath>
                </defs>
                <path d="M18 225 Q230 205 480 151" fill="none" stroke="#070707" strokeWidth="23" strokeLinecap="round" />
                <path d="M18 225 Q230 205 480 151" fill="none" stroke="url(#signature-red)" strokeWidth="11" strokeLinecap="round" />
                <text
                  x="130"
                  y="205"
                  textLength="860"
                  lengthAdjust="spacingAndGlyphs"
                  fill="url(#signature-red)"
                  stroke="#070707"
                  strokeWidth="16"
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                >
                  Estética automotiva
                </text>
                <g clipPath="url(#signature-mask)">
                  <rect className="hero-signature-glint" x="-300" y="-80" width="240" height="460" fill="url(#signature-glint)" />
                </g>
              </svg>
            </div>
          </div>
          <span className="hero-intro-line" aria-hidden="true" />
          <WhatsAppLink className="button hero-cta">
            Fale com a Box22
            <ArrowUpRight size={16} aria-hidden="true" />
          </WhatsAppLink>
        </div>
        <div className="hero-bottom">
          <a href="#sobre" className="hero-explore">
            <ArrowDown size={16} aria-hidden="true" />
            Conheça a Box22
          </a>
        </div>
      </div>
    </section>
  );
}
