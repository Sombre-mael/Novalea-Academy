"use client";

import {
  stagger,
  useAnimate,
  useInView,
  useReducedMotion,
} from "motion/react";
import type { ReactNode } from "react";
import { useEffect } from "react";

type RevealVariant =
  | "fade-up"
  | "slide-left"
  | "slide-right"
  | "scale-soft"
  | "image-reveal"
  | "stagger";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
};

const variantKeyframes = {
  "fade-up": {
    opacity: [0, 1],
    y: [42, 0],
    filter: ["blur(12px)", "blur(0px)"],
  },
  "slide-left": {
    opacity: [0, 1],
    x: [46, 0],
    filter: ["blur(10px)", "blur(0px)"],
  },
  "slide-right": {
    opacity: [0, 1],
    x: [-46, 0],
    filter: ["blur(10px)", "blur(0px)"],
  },
  "scale-soft": {
    opacity: [0, 1],
    y: [22, 0],
    scale: [0.92, 1],
    filter: ["blur(10px)", "blur(0px)"],
  },
  "image-reveal": {
    opacity: [0.18, 1],
    scale: [1.12, 1],
    filter: ["blur(12px) saturate(0.88)", "blur(0px) saturate(1)"],
  },
  stagger: {
    opacity: [0, 1],
    y: [28, 0],
    filter: ["blur(8px)", "blur(0px)"],
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
}: RevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const isInView = useInView(scope, { once: true, amount: 0.22 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      return;
    }

    if (variant === "stagger") {
      const childrenToReveal = Array.from(
        scope.current.querySelectorAll<HTMLElement>("[data-reveal-child]"),
      );

      if (childrenToReveal.length === 0) {
        return;
      }

      void animate(
        childrenToReveal,
        variantKeyframes.stagger,
        {
          delay: stagger(0.08, { startDelay: delay }),
          duration: 0.82,
          ease: [0.16, 1, 0.3, 1],
        },
      );
      return;
    }

    void animate(scope.current, variantKeyframes[variant], {
      delay,
      duration: variant === "image-reveal" ? 1.05 : 0.82,
      ease: [0.16, 1, 0.3, 1],
    });
  }, [animate, delay, isInView, scope, shouldReduceMotion, variant]);

  return (
    <div
      ref={scope}
      className={className}
      style={{ willChange: shouldReduceMotion ? "auto" : "transform, opacity" }}
    >
      {children}
    </div>
  );
}
