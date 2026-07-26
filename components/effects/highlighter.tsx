"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface HighlighterProps {
  children: React.ReactNode;
  action?: "underline" | "highlight";
  color?: string;
  className?: string;
}

export default function Highlighter({
  children,
  action = "highlight",
  color = "#e8590c",
  className,
}: HighlighterProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      {action === "underline" ? (
        <motion.svg
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full overflow-visible"
          fill="none"
          height="8"
          initial="hidden"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 200 8"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.path
            d="M1 5.5C35.5 1.5 62.5 1 100 4C137.5 7 168 4.5 199 2.5"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
              },
            }}
          />
        </motion.svg>
      ) : (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 -z-0 rounded-sm"
          initial="hidden"
          style={{
            backgroundColor: `${color}20`,
            border: `1px solid ${color}30`,
          }}
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { scaleX: 0, originX: 0 },
            visible: {
              scaleX: 1,
              transition: { duration: 0.4, ease: "easeOut", delay: 0.15 },
            },
          }}
        />
      )}
    </span>
  );
}
