"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  initials: string;
}

interface CardStackProps {
  items: Testimonial[];
  className?: string;
}

// Layout constants matching reference
const CARD_WIDTH = 320;
const CARD_OVERLAP = 240;

function Card({
  item,
  index,
  totalCards,
  isExpanded,
  reducedMotion,
}: {
  item: Testimonial;
  index: number;
  totalCards: number;
  isExpanded: boolean;
  reducedMotion: boolean;
}) {
  const centerOffset = (totalCards - 1) * 5;
  const defaultX = index * 10 - centerOffset;
  const defaultY = index * 2;
  const defaultRotate = index * 1.5;

  const totalExpandedWidth =
    CARD_WIDTH + (totalCards - 1) * (CARD_WIDTH - CARD_OVERLAP);
  const expandedCenterOffset = totalExpandedWidth / 2;

  const spreadX =
    index * (CARD_WIDTH - CARD_OVERLAP) - expandedCenterOffset + CARD_WIDTH / 2;
  const spreadRotate = index * 5 - (totalCards - 1) * 2.5;

  const collapsedPose = {
    x: defaultX,
    y: defaultY,
    rotate: reducedMotion ? 0 : defaultRotate,
    scale: 1,
  };

  const expandedPose = {
    x: spreadX,
    y: 0,
    rotate: reducedMotion ? 0 : spreadRotate,
    scale: 1,
  };

  return (
    <motion.div
      animate={{
        ...(isExpanded ? expandedPose : collapsedPose),
        zIndex: totalCards - index,
      }}
      className={cn(
        "absolute inset-0 w-full rounded-2xl p-6",
        "bg-white/80 backdrop-blur-xl backdrop-saturate-150",
        "border border-white/20",
        "shadow-[0_8px_20px_rgb(0,0,0,0.08)]",
        "hover:border-white/30",
        "hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)]",
        "transition-[border-color,box-shadow] duration-300 ease-out",
        "transform-gpu overflow-hidden"
      )}
      initial={collapsedPose}
      style={{
        maxWidth: `${CARD_WIDTH}px`,
        left: "50%",
        marginLeft: `-${CARD_WIDTH / 2}px`,
      }}
      transition={
        reducedMotion
          ? { duration: 0.2, ease: "easeOut" }
          : {
              type: "spring",
              stiffness: 220,
              damping: 28,
              mass: 1,
              delay: isExpanded ? index * 0.04 : 0,
            }
      }
    >
      <div className="relative z-10 flex h-full flex-col">
        {/* Metric badge */}
        <div className="mb-3">
          <span className="inline-block rounded-full bg-brand-50 border border-brand-100 px-3 py-1 text-[10px] font-semibold tracking-wide text-brand-600">
            {item.metric}
          </span>
        </div>

        {/* Quote */}
        <blockquote className="flex-1 text-base font-medium leading-relaxed text-zinc-800">
          &ldquo;{item.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="mt-6 flex items-center gap-3 pt-4 border-t border-black/5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
            {item.initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">{item.name}</p>
            <p className="text-xs text-zinc-500">
              {item.role}, {item.company}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CardStack({ items, className }: CardStackProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <button
      aria-expanded={isExpanded}
      aria-label={isExpanded ? "Collapse card stack" : "Expand card stack"}
      className={cn(
        "relative mx-auto cursor-pointer",
        "min-h-[440px] w-full max-w-[90vw]",
        "md:max-w-[1200px]",
        "appearance-none border-0 bg-transparent p-0",
        "mb-8 flex items-center justify-center",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 focus-visible:ring-offset-white",
        className
      )}
      onClick={() => setIsExpanded((prev) => !prev)}
      type="button"
    >
      {items.map((item, index) => (
        <Card
          index={index}
          isExpanded={isExpanded}
          item={item}
          key={item.id}
          reducedMotion={reducedMotion}
          totalCards={items.length}
        />
      ))}
    </button>
  );
}
