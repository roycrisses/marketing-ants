"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

type TimelineContentProps = {
  as?: "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span";
  animationNum: number;
  timelineRef: React.RefObject<HTMLElement | null>;
  customVariants: {
    visible: (i: number) => {
      y: number;
      opacity: number;
      filter: string;
      transition: { delay: number; duration: number };
    };
    hidden: { filter: string; y: number; opacity: number };
  };
  children: React.ReactNode;
  className?: string;
};

export function TimelineContent({
  as: Tag = "div",
  animationNum,
  timelineRef,
  customVariants,
  children,
  className,
}: TimelineContentProps) {
  const isInView = useInView(timelineRef as React.RefObject<Element>, { once: true, margin: "-100px" });
  const MotionTag = motion[Tag] as React.ElementType;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={customVariants}
      custom={animationNum}
    >
      {children}
    </MotionTag>
  );
}
