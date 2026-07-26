"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface BentoItem {
  id: string;
  title: string;
  description?: string;
  href?: string;
  feature?: "spotlight" | "timeline" | "metrics" | "icons";
  spotlightItems?: string[];
  timeline?: Array<{ year: string; event: string }>;
  metrics?: Array<{ label: string; value: number; suffix?: string; color?: string }>;
  className?: string;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

function SpotlightFeature({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((item, index) => (
        <motion.li
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          key={item}
          transition={{ delay: 0.1 * index }}
        >
          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500" />
          <span className="text-neutral-700 text-sm">{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function MetricsFeature({
  metrics,
}: {
  metrics: NonNullable<BentoItem["metrics"]>;
}) {
  const getColorClass = (color = "brand") => {
    const colors: Record<string, string> = {
      brand: "bg-brand-500",
      emerald: "bg-emerald-500",
      blue: "bg-blue-500",
    };
    return colors[color] || colors.brand;
  };

  return (
    <div className="mt-3 space-y-3">
      {metrics.map((metric, index) => (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
          initial={{ opacity: 0, y: 10 }}
          key={metric.label}
          transition={{ delay: 0.15 * index }}
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1.5 font-medium text-neutral-700">
              <Clock className="h-3.5 w-3.5" />
              {metric.label}
            </div>
            <div className="font-semibold text-neutral-700">
              {metric.value}
              {metric.suffix}
            </div>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
            <motion.div
              animate={{ width: `${Math.min(100, metric.value)}%` }}
              className={cn("h-full rounded-full", getColorClass(metric.color))}
              initial={{ width: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 * index }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function TimelineFeature({
  timeline,
}: {
  timeline: NonNullable<BentoItem["timeline"]>;
}) {
  return (
    <div className="relative mt-3">
      <div className="absolute inset-y-0 left-[9px] w-[2px] bg-neutral-200" />
      {timeline.map((item) => (
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          className="relative mb-3 flex gap-3"
          initial={{ opacity: 0, x: -10 }}
          key={item.year}
          transition={{
            delay: (0.15 * Number.parseInt(item.year)) % 10,
          }}
        >
          <div className="z-10 mt-0.5 h-5 w-5 flex-shrink-0 rounded-full border-2 border-neutral-300 bg-neutral-100" />
          <div>
            <div className="font-medium text-neutral-900 text-sm">
              {item.year}
            </div>
            <div className="text-neutral-600 text-xs">{item.event}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const PARTNER_ICONS = [
  { label: "Google", icon: Zap },
  { label: "Meta", icon: Sparkles },
  { label: "Shopify", icon: ArrowUpRight },
  { label: "HubSpot", icon: Clock },
  { label: "Klaviyo", icon: Zap },
  { label: "TikTok", icon: Sparkles },
];

function IconsFeature() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-4">
      {PARTNER_ICONS.map((p) => (
        <motion.div
          className="group flex flex-col items-center gap-2 rounded-xl border border-neutral-200/50 bg-gradient-to-b from-neutral-100/80 to-neutral-100 p-3 transition-all duration-300 hover:border-neutral-300"
          key={p.label}
        >
          <div className="relative flex h-8 w-8 items-center justify-center">
            <p.icon className="h-6 w-6 text-neutral-600 transition-transform group-hover:text-brand-500" />
          </div>
          <span className="text-center font-medium text-neutral-600 text-xs group-hover:text-neutral-900">
            {p.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function BentoCard({ item }: { item: BentoItem }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [2, -2]);
  const rotateY = useTransform(x, [-100, 100], [-2, 2]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 100);
    y.set(yPct * 100);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      className="h-full"
      onHoverEnd={handleMouseLeave}
      onHoverStart={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      variants={fadeInUp}
      whileHover={reducedMotion ? undefined : { y: -5 }}
    >
      <Link
        aria-label={`${item.title}${item.description ? ` - ${item.description}` : ""}`}
        className={cn(
          "group relative flex h-full flex-col gap-4",
          "rounded-xl border border-neutral-200/60",
          "bg-gradient-to-b from-neutral-50/60 via-neutral-50/40 to-neutral-50/30",
          "p-5 shadow-[0_4px_20px_rgb(0,0,0,0.04)] backdrop-blur-[4px]",
          "transition-all duration-500 ease-out",
          "before:absolute before:inset-0 before:rounded-xl",
          "before:bg-gradient-to-b before:from-white/10 before:via-white/20 before:to-transparent",
          "before:opacity-100 before:transition-opacity before:duration-500",
          "after:absolute after:inset-0 after:z-[-1] after:rounded-xl after:bg-neutral-50/70",
          "hover:border-neutral-300/50",
          "hover:bg-gradient-to-b hover:from-neutral-50/60 hover:via-neutral-50/30 hover:to-neutral-50/20",
          "hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
          item.className
        )}
        href={item.href || "#"}
        tabIndex={0}
      >
        <div
          className="relative z-10 flex h-full flex-col gap-3"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex flex-1 flex-col space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-neutral-900 text-xl tracking-tight transition-colors duration-300 group-hover:text-neutral-700">
                {item.title}
              </h3>
              <div className="text-neutral-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>

            {item.description && (
              <p className="text-neutral-600 text-sm tracking-tight">
                {item.description}
              </p>
            )}

            {item.feature === "spotlight" && item.spotlightItems && (
              <SpotlightFeature items={item.spotlightItems} />
            )}
            {item.feature === "timeline" && item.timeline && (
              <TimelineFeature timeline={item.timeline} />
            )}
            {item.feature === "metrics" && item.metrics && (
              <MetricsFeature metrics={item.metrics} />
            )}
            {item.feature === "icons" && <IconsFeature />}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BentoGrid({
  items,
  className,
}: {
  items: BentoItem[];
  className?: string;
}) {
  return (
    <motion.div
      className={cn("grid gap-6", className)}
      initial="hidden"
      variants={staggerContainer}
      viewport={{ once: true }}
      whileInView="visible"
    >
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div className="md:col-span-1" variants={fadeInUp}>
          <BentoCard item={items[0]} />
        </motion.div>
        <motion.div className="md:col-span-2" variants={fadeInUp}>
          <BentoCard item={items[1]} />
        </motion.div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div variants={fadeInUp}>
          <BentoCard item={items[2]} />
        </motion.div>
        <motion.div variants={fadeInUp}>
          <BentoCard item={items[3]} />
        </motion.div>
      </div>
    </motion.div>
  );
}
