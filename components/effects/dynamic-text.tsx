"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface DynamicTextProps {
  items: string[];
  className?: string;
  interval?: number;
}

export default function DynamicText({
  items,
  className,
  interval = 2000,
}: DynamicTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (!isAnimating || items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= items.length) {
          clearInterval(timer);
          setIsAnimating(false);
          return prev;
        }
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [isAnimating, interval, items.length]);

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { y: -100, opacity: 0 },
  };

  return (
    <span
      aria-label={items.join(", ")}
      className={cn(
        "relative inline-flex items-center gap-1",
        className
      )}
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-500" />
      <span className="relative inline-flex h-8 items-center overflow-visible sm:h-10">
        {isAnimating ? (
          <AnimatePresence mode="popLayout">
            <motion.span
              animate={textVariants.visible}
              aria-live="off"
              className="absolute whitespace-nowrap font-medium text-lg sm:text-2xl text-zinc-900"
              exit={textVariants.exit}
              initial={textVariants.hidden}
              key={currentIndex}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {items[currentIndex]}
            </motion.span>
          </AnimatePresence>
        ) : (
          <span className="whitespace-nowrap font-medium text-lg sm:text-2xl text-zinc-900">
            {items[currentIndex]}
          </span>
        )}
      </span>
    </span>
  );
}
