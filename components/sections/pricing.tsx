"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import SlideTextButton from "@/components/effects/slide-text-button";
import BorderGlow from "@/components/bits/BorderGlow";
import { RainbowButton } from "@/components/bits/RainbowButton";

const PLANS = [
  {
    name: "Starter",
    price: "$2,500",
    period: "/month",
    description: "For small teams getting started with performance marketing.",
    features: [
      "1 paid channel (Google or Meta)",
      "Monthly reporting & call",
      "Landing page optimization",
      "Up to $10K ad spend managed",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$5,500",
    period: "/month",
    description: "For scaling brands ready to accelerate across channels.",
    features: [
      "3 paid channels included",
      "Weekly strategy calls",
      "Full-funnel attribution setup",
      "Up to $50K ad spend managed",
      "SEO & content strategy",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Scale",
    price: "Custom",
    period: "",
    description: "For enterprises needing a dedicated growth team.",
    features: [
      "Unlimited paid channels",
      "Dedicated account strategist",
      "Custom analytics & dashboards",
      "Unlimited ad spend managed",
      "Full brand & content team",
      "24/7 Slack support",
      "Quarterly executive reviews",
    ],
    popular: false,
  },
];

export default function Pricing() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Pricing
          </motion.p>
          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tighter text-zinc-900 sm:text-5xl"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Plans that scale with you
          </motion.h2>
          <motion.p
            className="mx-auto max-w-xl text-base text-zinc-500"
            initial={reducedMotion ? undefined : { opacity: 0 }}
            whileInView={reducedMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Transparent pricing, no hidden fees.
          </motion.p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {plan.popular ? (
                <BorderGlow
                  backgroundColor="#ffffff"
                  glowColor="28 100 50"
                  colors={['#f97316', '#e8590c', '#fbbf24']}
                  borderRadius={16}
                  glowRadius={24}
                  edgeSensitivity={20}
                  coneSpread={20}
                  glowIntensity={0.8}
                  className="h-full"
                >
                  <div className="relative flex flex-col rounded-2xl border border-brand-200 bg-gradient-to-b from-brand-50/50 to-white p-8 shadow-lg shadow-brand-100/50 h-full">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-semibold text-white flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </div>
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-zinc-900">{plan.name}</h3>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="text-4xl font-bold tracking-tight text-zinc-900">{plan.price}</span>
                        {plan.period && <span className="text-sm text-zinc-500">{plan.period}</span>}
                      </div>
                      <p className="mt-3 text-sm text-zinc-500">{plan.description}</p>
                    </div>
                    <ul className="mb-8 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <li className="flex items-start gap-3 text-sm text-zinc-700" key={feature}>
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <RainbowButton className="w-full justify-center" onClick={() => window.location.href = '#contact'}>
                      Get Started
                    </RainbowButton>
                  </div>
                </BorderGlow>
              ) : (
                <div className={cn(
                  "relative flex flex-col rounded-2xl border p-8 transition-all duration-300 h-full",
                  "border-zinc-200 bg-white hover:border-brand-200 hover:shadow-md"
                )}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-zinc-900">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight text-zinc-900">{plan.price}</span>
                      {plan.period && <span className="text-sm text-zinc-500">{plan.period}</span>}
                    </div>
                    <p className="mt-3 text-sm text-zinc-500">{plan.description}</p>
                  </div>
                  <ul className="mb-8 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li className="flex items-start gap-3 text-sm text-zinc-700" key={feature}>
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <SlideTextButton
                    className="w-full justify-center"
                    href="#contact"
                    hoverText="Book a Call"
                    text={plan.popular ? "Get Started" : "Choose Plan"}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
