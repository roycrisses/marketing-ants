"use client";

import { motion, useReducedMotion } from "motion/react";
import DynamicText from "@/components/effects/dynamic-text";
import SlideTextButton from "@/components/effects/slide-text-button";
import Lightfall from "@/components/bits/Lightfall";


const OUTCOME_WORDS = [
  "more traffic",
  "more leads",
  "more revenue",
  "more retention",
  "more growth",
];

function AntTrailSVG() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
      viewBox="0 0 800 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="trail-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8590c" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#e8590c" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Trail path */}
      <motion.path
        d="M-50,350 C150,350 200,200 350,200 C500,200 550,350 700,350 C850,350 900,200 1050,200"
        fill="none"
        className="stroke-brand-400"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
      />

      {/* Ant dots */}
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          r="3"
          className="fill-brand-500"
          cx={100 + i * 250}
          cy={250 + (i % 2 === 0 ? -20 : 20)}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 + i * 0.4, duration: 0.4 }}
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-white"
      id="hero"
    >
      <AntTrailSVG />

      <div className="absolute inset-0 opacity-[0.07] motion-reduce:opacity-0 pointer-events-none">
        <Lightfall
          colors={['#e8590c', '#d9480f', '#fbbf24']}
          backgroundColor="#e8590c"
          speed={0.3}
          streakCount={4}
          streakWidth={0.5}
          streakLength={0.6}
          glow={0.5}
          density={0.3}
          twinkle={0.3}
          zoom={2}
          backgroundGlow={0.2}
          mouseInteraction={false}
          opacity={0.4}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 pb-32 pt-36 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Small team. Outsize weight.
          </motion.p>

          <h1 className="mb-6 text-5xl font-bold tracking-tighter text-zinc-900 sm:text-7xl lg:text-8xl">
            <motion.span
              className="inline-block"
              initial={reducedMotion ? undefined : { opacity: 0, y: 40 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              We move
            </motion.span>{" "}
            <motion.span
              className="inline-block text-brand-500"
              initial={reducedMotion ? undefined : { opacity: 0, y: 40 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            >
              more weight.
            </motion.span>
          </h1>

          <motion.div
            className="mb-10 flex flex-wrap items-center justify-center gap-2 text-xl font-medium text-zinc-600 sm:text-2xl"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={reducedMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span>Delivering</span>
            <DynamicText items={OUTCOME_WORDS} />
          </motion.div>

          <motion.p
            className="mx-auto mb-12 max-w-xl text-base leading-relaxed text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={reducedMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            A focused marketing agency that turns clicks into customers.
            No fluff, no bloat, just results that compound.
          </motion.p>

          <motion.div
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <SlideTextButton
              href="#contact"
              hoverText="Book a Call"
              text="Let's Talk"
            />
            <SlideTextButton
              href="#work"
              variant="ghost"
              text="See Our Work"
            />
          </motion.div>

        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
