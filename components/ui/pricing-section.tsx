"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { CheckCheck, Play, Palette, Globe, Cpu, Sparkles, Headphones } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

const plans = [
  {
    name: "Starter",
    price: 8000,
    description: "Kickstart your brand with essential marketing tools",
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
    features: [
      { text: "$10 Facebook Ad Spend", icon: <Globe size={20} /> },
      { text: "Page Optimization", icon: <Cpu size={20} /> },
      { text: "1 Ad Video", icon: <Play size={20} /> },
      { text: "1 AI Video", icon: <Cpu size={20} /> },
    ],
  },
  {
    name: "Ecom",
    price: 15000,
    description: "Everything you need to launch and scale your ecommerce brand",
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    features: [
      { text: "3 Ad Videos", icon: <Play size={20} /> },
      { text: "$15 Ad Video Spend", icon: <Globe size={20} /> },
      { text: "1 Poster Design", icon: <Palette size={20} /> },
      { text: "1 Instagram Carousel", icon: <Sparkles size={20} /> },
    ],
  },
  {
    name: "Special Deluxe",
    price: 25000,
    description: "Complete brand package with premium content & lifetime support",
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    popular: true,
    features: [
      { text: "3 Professional Ad Videos", icon: <Play size={20} /> },
      { text: "2 Creative Ad Videos", icon: <Play size={20} /> },
      { text: "2 AI Videos", icon: <Cpu size={20} /> },
      { text: "Logo Design", icon: <Palette size={20} /> },
      { text: "2 Poster Designs", icon: <Palette size={20} /> },
      { text: "Festival Design Template (Canva)", icon: <Sparkles size={20} /> },
      { text: "$20 Facebook Ad Spend", icon: <Globe size={20} /> },
      { text: "Website with Free Hosting", icon: <Globe size={20} />, highlight: true },
      { text: "Lifetime Support", icon: <Headphones size={20} /> },
    ],
  },
];

const formatPrice = (price: number) => {
  if (price === 0) return "Free";
  if (price >= 1000) {
    return `Rs. ${price.toLocaleString("en-IN")}`;
  }
  return `$${price}`;
};

export default function PricingSection() {
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <section className="px-4 py-20 min-h-screen mx-auto relative bg-neutral-100" id="pricing" ref={pricingRef}>
      <div
        className="absolute top-0 left-[10%] right-[10%] w-[80%] h-full z-0"
        style={{
          backgroundImage: `
        radial-gradient(circle at center, #e8590c 0%, transparent 70%)
      `,
          opacity: 0.12,
        }}
      />

      <div className="text-center mb-6 max-w-3xl mx-auto relative z-10">
        <TimelineContent
          as="h2"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="md:text-5xl sm:text-4xl text-3xl font-bold tracking-tighter text-gray-900 mb-4"
        >
          Marketing{" "}
          <TimelineContent
            as="span"
            animationNum={1}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="text-brand-500"
          >
            Ants
          </TimelineContent>
          {" "}Packages
        </TimelineContent>

        <TimelineContent
          as="p"
          animationNum={2}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="sm:text-lg text-sm text-gray-600 sm:w-[70%] w-[80%] mx-auto"
        >
          Creative. Strategic. Result Driven. Pick the package that fits your brand.
        </TimelineContent>
      </div>

      <div className="grid md:grid-cols-3 max-w-7xl gap-6 py-6 mx-auto relative z-10">
        {plans.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={3 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
          >
            <Card
              className={`relative border-neutral-200 flex flex-col h-[650px] ${
                plan.popular
                  ? "ring-2 ring-brand-500 bg-brand-50/30 scale-[1.02] md:scale-105"
                  : "bg-white hover:shadow-lg transition-shadow"
              }`}
            >
              <CardHeader className="text-left flex-shrink-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-500">{plan.description}</p>
                  </div>
                  {plan.popular && (
                    <span className="bg-brand-500 text-white px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="mt-6">
                  {plan.price === 0 ? (
                    <span className="text-4xl font-bold text-gray-900">Free</span>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-medium text-gray-500">Rs.</span>
                      <span className="text-5xl font-bold tracking-tight text-gray-900">
                        {plan.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-gray-400 mt-1">One-time payment</p>
                </div>
              </CardHeader>

              <CardContent className="pt-0 flex flex-col flex-1">
                <button
                  className={`w-full mb-6 p-3 text-base font-semibold rounded-xl transition-all ${
                    plan.popular
                      ? "bg-gradient-to-t from-brand-500 to-brand-600 shadow-lg shadow-brand-500/30 border border-brand-400 text-white hover:shadow-xl hover:shadow-brand-500/40"
                      : plan.buttonVariant === "outline"
                        ? "bg-gradient-to-t from-neutral-900 to-neutral-700 shadow-lg shadow-neutral-900/20 border border-neutral-700 text-white hover:shadow-xl"
                        : "bg-gradient-to-t from-brand-500/80 to-brand-600 shadow-lg shadow-brand-500/20 border border-brand-400 text-white hover:shadow-xl hover:shadow-brand-500/30"
                  }`}
                >
                  {plan.buttonText}
                </button>

                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className={`flex items-start gap-3 rounded-lg px-2 py-1 -mx-2 ${
                        (feature as any).highlight
                          ? "bg-gradient-to-r from-brand-500/10 to-secondary-400/10 border border-brand-200/50 shadow-sm"
                          : ""
                      }`}
                    >
                      <span className={`mt-0.5 flex-shrink-0 ${(feature as any).highlight ? "text-brand-500" : "text-brand-500"}`}>
                        {feature.icon}
                      </span>
                      <span className={`text-sm ${(feature as any).highlight ? "font-semibold text-brand-700" : "text-gray-700"}`}>
                        {feature.text}
                      </span>
                      {(feature as any).highlight && (
                        <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-brand-500 whitespace-nowrap self-center">
                          Free
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>
    </section>
  );
}
