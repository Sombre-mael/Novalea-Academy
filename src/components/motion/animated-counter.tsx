"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useMemo, useRef } from "react";

type AnimatedCounterProps = {
  value: string;
  className?: string;
};

function parseValue(value: string) {
  const match = value.match(/^([^0-9]*)([0-9]+)(.*)$/);

  if (!match) {
    return { prefix: "", target: 0, suffix: value };
  }

  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  };
}

export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const { prefix, target, suffix } = useMemo(() => parseValue(value), [value]);
  const count = useMotionValue(shouldReduceMotion ? target : 0);
  const rounded = useTransform(
    count,
    (latest) => `${prefix}${Math.round(latest)}${suffix}`,
  );

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      count.set(target);
      return;
    }

    const controls = animate(count, target, {
      duration: 1.35,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, isInView, shouldReduceMotion, target]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
