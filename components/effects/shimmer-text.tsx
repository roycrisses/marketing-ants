"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ShimmerTextProps {
  text: string;
  className?: string;
}

export default function ShimmerText({
  text = "Text Shimmer",
  className,
}: ShimmerTextProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      className="relative overflow-hidden px-4 py-2"
      initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
    >
      {reducedMotion ? (
        <h1 className={cn("font-bold text-3xl text-zinc-900", className)}>
          {text}
        </h1>
      ) : (
        <motion.h1
          animate={{
            backgroundPosition: ["200% center", "-200% center"],
          }}
          className={cn(
            "bg-[length:200%_100%] bg-gradient-to-r from-neutral-950 via-neutral-400 to-neutral-950 bg-clip-text font-bold text-3xl text-transparent",
            className
          )}
          transition={{
            duration: 2.5,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {text}
        </motion.h1>
      )}
    </motion.div>
  );
}
