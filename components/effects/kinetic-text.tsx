"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface KineticTextProps {
  text: string;
  className?: string;
  stagger?: number;
  initialDelay?: number;
}

export default function KineticText({
  text,
  className,
  stagger = 0.04,
  initialDelay = 0,
}: KineticTextProps) {
  const reducedMotion = useReducedMotion() ?? false;

  if (reducedMotion) {
    return (
      <span className={cn("inline-block", className)} aria-label={text}>
        {text}
      </span>
    );
  }

  return (
    <motion.span
      aria-label={text}
      className={cn("inline-block whitespace-nowrap", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: initialDelay,
          },
        },
      }}
    >
      {Array.from(text).map((char, index) => (
        <motion.span
          aria-hidden="true"
          className="inline-block will-change-transform"
          key={`${char}-${index}`}
          variants={{
            hidden: { opacity: 0, y: "0.6em", rotate: 8 },
            visible: {
              opacity: 1,
              y: 0,
              rotate: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
