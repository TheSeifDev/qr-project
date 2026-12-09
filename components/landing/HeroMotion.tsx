"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

type HeroMotionProps = {
  children: ReactNode;
  className?: string;
};

export function HeroMotion({ children, className }: HeroMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-item]", {
          autoAlpha: 0,
          y: 32,
          duration: 0.5,
          ease: "power3.out",
          stagger: { amount: 0.3 },
        });

        gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((track) => {
          const reverse = track.dataset.marquee === "reverse";
          gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            { xPercent: reverse ? 0 : -50, duration: 28, ease: "none", repeat: -1 },
          );
        });

        gsap.to("[data-cloud]", {
          y: -14,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.8,
        });

        gsap.to("[data-sparkle]", {
          scale: 1.25,
          rotate: 20,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.35,
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
