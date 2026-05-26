"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type GsapHeroProps = {
  children: ReactNode;
  className?: string;
};

export function GsapHero({ children, className }: GsapHeroProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const shouldReduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const isMobile = window.matchMedia("(max-width: 760px)").matches;

      if (shouldReduceMotion) {
        gsap.set("[data-hero-item], [data-hero-image], [data-hero-panel]", {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clearProps: "filter,transform",
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from("[data-hero-image]", {
          autoAlpha: 0,
          scale: 1.18,
          filter: "saturate(0.8) contrast(0.92)",
          duration: 1.55,
        })
        .from(
          "[data-hero-item]",
          {
            autoAlpha: 0,
            y: isMobile ? 28 : 54,
            filter: "blur(14px)",
            duration: 1,
            stagger: 0.12,
          },
          "-=1.05",
        )
        .from(
          "[data-hero-panel]",
          {
            autoAlpha: 0,
            y: isMobile ? 24 : 42,
            scale: 0.92,
            filter: "blur(14px)",
            duration: 0.9,
          },
          "-=0.72",
        );

      if (isMobile) {
        return;
      }

      gsap.to("[data-hero-panel]", {
        y: -12,
        duration: 3.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.2,
      });

      gsap.to("[data-hero-image]", {
        scale: 1.045,
        duration: 8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.1,
      });

      gsap.to("[data-hero-parallax]", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className={className}>
      {children}
    </section>
  );
}
