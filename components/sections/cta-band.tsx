"use client";

import { motion, useReducedMotion } from "motion/react";
import SlideTextButton from "@/components/effects/slide-text-button";

export default function CTABand() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-zinc-900 py-24 sm:py-32" id="contact">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          className="mb-6 text-4xl font-bold tracking-tighter text-white sm:text-5xl"
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Ready to move the colony forward?
        </motion.h2>
        <motion.p
          className="mx-auto mb-10 max-w-xl text-base text-zinc-400"
          initial={reducedMotion ? undefined : { opacity: 0 }}
          whileInView={reducedMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Book a free 20-minute strategy call. We&apos;ll audit your current
          marketing and show you where the wins are hiding.
        </motion.p>
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <SlideTextButton
            className="bg-white text-zinc-900 hover:bg-zinc-100"
            href="https://wa.me/9779705666678"
            hoverText="WhatsApp"
            text="Let's Talk"
          />
        </motion.div>
      </div>
    </section>
  );
}
