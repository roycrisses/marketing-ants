"use client";

import { motion, useReducedMotion } from "motion/react";
import CardStack from "@/components/effects/card-stack";

const TESTIMONIALS = [
  {
    id: "t1",
    quote: "Marketing Ants tripled our qualified leads in 90 days while cutting cost-per-lead by 40%. The ROI speaks for itself.",
    name: "Sarah Chen",
    role: "VP Marketing",
    company: "NovaTech",
    metric: "3x leads in 90 days",
    initials: "SC",
  },
  {
    id: "t2",
    quote: "Their SEO work moved us from page 3 to position 1 for our core keywords. Organic traffic is now our #1 revenue driver.",
    name: "Marcus Rivera",
    role: "Head of Growth",
    company: "Zenith Labs",
    metric: "Page 1 rankings",
    initials: "MR",
  },
  {
    id: "t3",
    quote: "Fast, transparent, and obsessed with results. They feel like an extension of our own team. Can't recommend them enough.",
    name: "Priya Patel",
    role: "Founder & CEO",
    company: "Spark SaaS",
    metric: "5.2x ROAS on Meta",
    initials: "PP",
  },
  {
    id: "t4",
    quote: "We tried three agencies before Marketing Ants. They're the first team that actually understood our numbers and moved fast.",
    name: "James Whitfield",
    role: "CMO",
    company: "Atlas Finance",
    metric: "$2.1M attributed revenue",
    initials: "JW",
  },
];

export default function Testimonials() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-zinc-50 py-24 sm:py-32" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.p>
          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tighter text-zinc-900 sm:text-5xl"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            What our clients say
          </motion.h2>
          <motion.p
            className="mx-auto max-w-xl text-base text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            whileInView={reducedMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Real words from real partners. Click the stack to explore each story.
          </motion.p>
        </div>

        <CardStack items={TESTIMONIALS} />
      </div>
    </section>
  );
}
