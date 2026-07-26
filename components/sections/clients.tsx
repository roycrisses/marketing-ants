"use client";

import { motion, useReducedMotion } from "motion/react";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import CircularGallery from "@/components/effects/circular-gallery";

const LOGOS = [
  {
    src: "https://svgl.app/library/nvidia-wordmark-light.svg",
    alt: "Nvidia",
  },
  {
    src: "https://svgl.app/library/supabase_wordmark_light.svg",
    alt: "Supabase",
  },
  {
    src: "https://svgl.app/library/openai_wordmark_light.svg",
    alt: "OpenAI",
  },
  {
    src: "https://svgl.app/library/vercel_wordmark.svg",
    alt: "Vercel",
  },
  {
    src: "https://svgl.app/library/github_wordmark_light.svg",
    alt: "GitHub",
  },
  {
    src: "https://svgl.app/library/clerk-wordmark-light.svg",
    alt: "Clerk",
  },
  {
    src: "https://svgl.app/library/turso-wordmark-light.svg",
    alt: "Turso",
  },
  {
    src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
    alt: "Claude AI",
  },
];

const WORK_ITEMS = [
  { image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop", text: "Brand Strategy" },
  { image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop", text: "Digital Campaigns" },
  { image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&h=600&fit=crop", text: "Social Media" },
  { image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop", text: "Content Marketing" },
  { image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&h=600&fit=crop", text: "SEO Optimization" },
  { image: "https://images.unsplash.com/photo-1504711434969-e33886168d8c?w=800&h=600&fit=crop", text: "Email Marketing" },
  { image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop", text: "Analytics & Data" },
  { image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop", text: "Growth Hacking" },
];

export default function Clients() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="work">
      <div className="mx-auto max-w-5xl px-4">
        <LogoCloud logos={LOGOS} />
        <div className="mx-auto mt-5 h-px max-w-sm bg-zinc-200 [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
      </div>

      <motion.div
        className="mx-auto mt-16 max-w-7xl px-4"
        initial={reducedMotion ? undefined : { opacity: 0, y: 40 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="mb-8 text-center">
          <h3 className="mb-4 text-3xl font-bold tracking-tighter text-zinc-900 sm:text-4xl">
            Our Work
          </h3>
          <p className="mx-auto max-w-xl text-base text-zinc-500">
            Scroll through our portfolio of successful campaigns and projects.
          </p>
        </div>
        <div className="h-[400px] sm:h-[600px] relative">
          <CircularGallery
            items={WORK_ITEMS}
            bend={3}
            textColor="#e8590c"
            borderRadius={0.05}
            scrollEase={0.02}
            font="bold 30px Figtree"
          />
        </div>
      </motion.div>
    </section>
  );
}
