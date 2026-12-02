"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SiteMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.getElementById("conteudo");
    if (!main || !progress.current) return;
    const media = gsap.matchMedia();
    let mounted = true;

    // Font metrics must settle before measuring headings and the initial anchor.
    void document.fonts.ready.then(() => {
      if (!mounted) return;
      const anchor = document.getElementById(window.location.hash.slice(1));
      anchor?.scrollIntoView({ behavior: "instant" });
      gsap.registerPlugin(ScrollTrigger);

      media.add({
        all: "all",
        desktop: "(min-width: 901px)",
        reduce: "(prefers-reduced-motion: reduce)",
      }, (context) => {
        const reduced = Boolean(context.conditions?.reduce);
        const desktop = Boolean(context.conditions?.desktop);
        main.dataset.motion = reduced ? "reduced" : "active";
        if (reduced) return () => { delete main.dataset.motion; };

        let alive = true;
        let resizeFrame = 0;
        const headings = gsap.utils.toArray<HTMLElement>("h2, h3", main);
        for (const heading of headings) {
          const letters = heading.querySelectorAll(".motion-letter");
          if (!letters.length) continue;
          gsap.from(letters, {
            opacity: 0,
            yPercent: desktop ? 85 : 55,
            rotationX: desktop ? -70 : -40,
            transformPerspective: 700,
            transformOrigin: "50% 100%",
            duration: desktop ? 0.75 : 0.55,
            stagger: desktop ? 0.018 : 0.012,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: heading, start: "top 92%", once: true },
          });
        }

        const blocks = gsap.utils.toArray<HTMLElement>([
          ".eyebrow", ".about-description", ".about-copy > .text-link", ".credentials",
          ".service-tabs", ".contact-copy > p", ".contact-direct", ".location-layout",
          ".quote-form", ".reviews-intro", ".reviews-controls", ".reviews-bottom",
          ".footer-inner",
        ].join(","));
        for (const block of blocks) {
          block.dataset.motionReveal = "";
          gsap.from(block, {
            opacity: 0,
            y: desktop ? 28 : 16,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: block, start: "top 94%", once: true },
          });
        }

        gsap.to(progress.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.25 },
        });
        gsap.to(".hero-composition", {
          y: desktop ? 65 : 22,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 },
        });
        if (desktop) {
          gsap.fromTo(".about-video-frame", { y: 16 }, {
            y: -18,
            ease: "none",
            scrollTrigger: { trigger: ".about-content", start: "top bottom", end: "bottom top", scrub: 0.7 },
          });
        }

        // Keyboard focus must reveal content immediately, including before scroll.
        const revealFocused = (event: FocusEvent) => {
          const block = (event.target as HTMLElement).closest<HTMLElement>("[data-motion-reveal]");
          if (block) {
            gsap.getTweensOf(block).forEach((tween) => tween.progress(1));
            gsap.set(block, { clearProps: "opacity,transform" });
          }
        };
        document.addEventListener("focusin", revealFocused);

        const resize = new ResizeObserver(() => {
          cancelAnimationFrame(resizeFrame);
          resizeFrame = requestAnimationFrame(() => {
            if (alive) ScrollTrigger.refresh(true);
          });
        });
        resize.observe(main);

        return () => {
          alive = false;
          resize.disconnect();
          cancelAnimationFrame(resizeFrame);
          document.removeEventListener("focusin", revealFocused);
          blocks.forEach((block) => { delete block.dataset.motionReveal; });
          delete main.dataset.motion;
        };
      });
    });

    return () => {
      mounted = false;
      media.revert();
    };
  }, []);

  return <div ref={progress} className="scroll-progress" aria-hidden="true" />;
}
