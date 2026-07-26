"use client";

import { ArrowRight, Repeat2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface CardFlipProps {
  title?: string;
  subtitle?: string;
  description?: string;
  features?: string[];
  icon?: React.ReactNode;
  href?: string;
}

export default function CardFlip({
  title = "Design Systems",
  subtitle = "Explore the fundamentals",
  description = "Dive deep into the world of modern UI/UX design.",
  features = ["UI/UX", "Modern Design", "Tailwind CSS", "Kokonut UI"],
  icon,
  href = "#contact",
}: CardFlipProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group relative h-[320px] w-full [perspective:2000px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onFocus={() => setIsFlipped(true)}
      onBlur={() => setIsFlipped(false)}
      tabIndex={0}
    >
      <div
        className={cn(
          "relative h-full w-full",
          "[transform-style:preserve-3d]",
          "transition-[transform] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]",
          "motion-reduce:transition-none",
          isFlipped
            ? "[transform:rotateY(180deg)]"
            : "[transform:rotateY(0deg)]"
        )}
      >
        {/* ---- FRONT FACE ---- */}
        <div
          className={cn(
            "absolute inset-0 h-full w-full",
            "[backface-visibility:hidden] [transform:rotateY(0deg)]",
            "overflow-hidden rounded-2xl",
            "bg-zinc-50",
            "border border-zinc-200",
            "shadow-xs transition-shadow duration-500",
            "group-hover:shadow-lg"
          )}
        >
          <div className="relative flex h-full flex-col bg-gradient-to-b from-zinc-100 to-white p-6">
            {/* Icon */}
            {icon && (
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 border border-brand-100">
                {icon}
              </div>
            )}

            {/* Title & subtitle */}
            <div className="flex-1">
              <h3 className="mb-1.5 text-lg font-bold tracking-tighter text-zinc-900">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                {subtitle}
              </p>
            </div>

            {/* Feature preview chip */}
            {features && features.length > 0 && (
              <div className="mb-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 border border-brand-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  {features[0]}
                </div>
              </div>
            )}

            {/* Flip hint */}
            <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
              <span className="text-xs text-zinc-400">Hover to explore</span>
              <Repeat2
                aria-hidden="true"
                className="h-4 w-4 text-brand-500 transition-transform duration-300 group-hover:rotate-45"
              />
            </div>
          </div>
        </div>

        {/* ---- BACK FACE ---- */}
        <div
          className={cn(
            "absolute inset-0 h-full w-full",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            "rounded-2xl p-6",
            "bg-gradient-to-b from-zinc-100 to-white",
            "border border-zinc-200",
            "shadow-xs flex flex-col",
            "transition-shadow duration-500",
            "group-hover:shadow-lg"
          )}
        >
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-zinc-900 leading-snug tracking-tight transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                {title}
              </h3>
              <p className="line-clamp-2 text-sm text-zinc-600 tracking-tight transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                {description}
              </p>
            </div>

            <div className="space-y-2">
              {features.map((feature, index) => (
                <div
                  className="flex items-center gap-2 text-sm text-zinc-700 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  key={feature}
                  style={{
                    transform: isFlipped
                      ? "translateX(0)"
                      : "translateX(-10px)",
                    opacity: isFlipped ? 1 : 0,
                    transitionDelay: `${index * 50 + 150}ms`,
                  }}
                >
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3 w-3 text-brand-500"
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-6">
            <a
              className={cn(
                "group/start relative w-full",
                "flex items-center justify-between",
                "-m-3 rounded-xl p-3",
                "transition-[transform,background] duration-300",
                "bg-gradient-to-r from-zinc-100 via-zinc-100 to-zinc-100",
                "hover:from-0% hover:from-brand-500/10 hover:via-100% hover:via-brand-500/5 hover:to-100% hover:to-transparent",
                "hover:scale-[1.02] active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              )}
              href={href}
            >
              <span className="font-medium text-sm text-zinc-900 transition-colors duration-300 group-hover/start:text-brand-600">
                Start today
              </span>
              <div className="group/icon relative">
                <div
                  className={cn(
                    "absolute inset-[-6px] rounded-lg transition-[transform,opacity] duration-300",
                    "bg-gradient-to-br from-brand-500/20 via-brand-500/10 to-transparent",
                    "scale-90 opacity-0 group-hover/start:scale-100 group-hover/start:opacity-100"
                  )}
                />
                <ArrowRight
                  aria-hidden="true"
                  className="relative z-10 h-4 w-4 text-brand-500 transition-transform duration-300 group-hover/start:translate-x-0.5 group-hover/start:scale-110"
                />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Keyframes matching reference */}
      <style jsx>{`
        @keyframes scale {
          0% {
            transform: scale(2);
            opacity: 0;
            box-shadow: 0px 0px 50px rgba(232, 89, 12, 0.5);
          }
          50% {
            transform: translate(0px, -5px) scale(1);
            opacity: 1;
            box-shadow: 0px 8px 20px rgba(232, 89, 12, 0.5);
          }
          100% {
            transform: translate(0px, 5px) scale(0.1);
            opacity: 0;
            box-shadow: 0px 10px 20px rgba(232, 89, 12, 0);
          }
        }
      `}</style>
    </div>
  );
}
