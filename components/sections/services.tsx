"use client";

import { motion, useReducedMotion } from "motion/react";
import { BarChart3, Globe, Megaphone, Search, Target } from "lucide-react";
import CardFlip from "@/components/effects/card-flip";

const SERVICES = [
  {
    title: "Performance Marketing",
    subtitle: "Paid search, shopping & display",
    description: "Data-driven campaigns across Google, Meta, and programmatic networks that turn spend into measurable revenue.",
    features: ["Google & Bing Ads", "Meta & Instagram campaigns", "Programmatic display & retargeting", "Conversion rate optimization"],
    icon: <Target className="h-5 w-5" />,
  },
  {
    title: "Brand & Content",
    subtitle: "Strategy, creative & storytelling",
    description: "Positioning, messaging, and content that makes your brand memorable and your funnel full.",
    features: ["Brand strategy & positioning", "Content marketing & SEO copy", "Social media management", "Creative production"],
    icon: <Megaphone className="h-5 w-5" />,
  },
  {
    title: "SEO & Growth",
    subtitle: "Technical SEO & organic acquisition",
    description: "We build your organic engine — site architecture, content clusters, and link strategies that compound.",
    features: ["Technical SEO audits", "Keyword research & content planning", "Link building & digital PR", "Local SEO & Google Business"],
    icon: <Search className="h-5 w-5" />,
  },
  {
    title: "Paid Social",
    subtitle: "TikTok, LinkedIn, Pinterest & more",
    description: "Platform-native creative and targeting that reaches your audience where they actually spend time.",
    features: ["TikTok & Reels advertising", "LinkedIn B2B campaigns", "Pinterest & Snap ads", "Influencer partnerships"],
    icon: <Globe className="h-5 w-5" />,
  },
  {
    title: "Analytics & CRO",
    subtitle: "Data, dashboards & conversion",
    description: "Attribution modeling, A/B testing, and real-time dashboards so you know exactly what's working.",
    features: ["GA4 setup & custom reporting", "Multi-touch attribution", "A/B & multivariate testing", "Heatmaps & session recordings"],
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

export default function Services() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-zinc-50 py-24 sm:py-32" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Services
          </motion.p>
          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tighter text-zinc-900 sm:text-5xl"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Everything you need to grow
          </motion.h2>
          <motion.p
            className="mx-auto max-w-xl text-base text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            whileInView={reducedMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Five core service lines, each focused on driving measurable outcomes for your business.
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CardFlip
                description={service.description}
                features={service.features}
                icon={service.icon}
                subtitle={service.subtitle}
                title={service.title}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
