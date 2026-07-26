"use client";

import { motion, useReducedMotion } from "motion/react";
import Highlighter from "@/components/effects/highlighter";
import BentoGrid, { type BentoItem } from "@/components/effects/bento-grid";

const ABOUT_ITEMS: BentoItem[] = [
  {
    id: "main",
    title: "What we do",
    href: "#services",
    feature: "spotlight",
    spotlightItems: [
      "Full-funnel performance marketing",
      "Brand & content strategy",
      "SEO & growth engineering",
      "Paid social & programmatic",
      "Analytics, CRO & attribution",
    ],
    className: "col-span-2 row-span-1 md:col-span-2 md:row-span-1",
  },
  {
    id: "metrics",
    title: "By the numbers",
    href: "#",
    feature: "metrics",
    metrics: [
      { label: "Avg. ROAS", value: 5.4, suffix: "x", color: "brand" },
      { label: "Client retention", value: 94, suffix: "%", color: "emerald" },
      { label: "Campaigns launched", value: 280, suffix: "+", color: "blue" },
    ],
    className: "col-span-2 row-span-1 md:col-span-2 md:row-span-1",
  },
  {
    id: "timeline",
    title: "Our journey",
    href: "#",
    feature: "timeline",
    timeline: [
      { year: "2019", event: "Founded as a two-person growth consultancy" },
      { year: "2021", event: "Expanded to full-service performance marketing" },
      { year: "2023", event: "200+ campaigns delivered across 12 verticals" },
      { year: "2025", event: "Launched proprietary analytics & CRO platform" },
    ],
    className: "col-span-1 row-span-1",
  },
  {
    id: "tools",
    title: "Platforms we run on",
    href: "#",
    feature: "icons",
    className: "col-span-1 row-span-1",
  },
];

export default function About() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="about">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About
          </motion.p>
          <motion.h2
            className="mb-6 text-4xl font-bold tracking-tighter text-zinc-900 sm:text-5xl"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            A small team that punches above its weight
          </motion.h2>
          <motion.p
            className="text-base leading-relaxed text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            whileInView={reducedMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Marketing Ants was built on a simple belief: you don&apos;t need a
            bloated agency to get outsized results. We&apos;re a{" "}
            <Highlighter action="highlight" color="#e8590c">tight-knit crew</Highlighter>
            {" "}of strategists, creators, and analysts who move fast and measure
            everything. Like a colony, we coordinate{" "}
            <Highlighter action="underline" color="#e8590c">every move</Highlighter>
            {" "}so your budget works harder.
          </motion.p>
        </div>

        <BentoGrid items={ABOUT_ITEMS} />
      </div>
    </section>
  );
}
