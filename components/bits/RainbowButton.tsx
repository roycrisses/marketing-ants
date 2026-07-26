"use client";

import { cn } from "@/lib/utils";

interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export function RainbowButton({ children, className, ...props }: RainbowButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 items-center justify-center rounded-xl px-8 font-semibold text-sm text-zinc-900 transition-all duration-300",
        "before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-r before:from-pink-500 before:via-purple-500 before:via-cyan-500 before:via-green-400 before:via-yellow-400 before:to-orange-500 before:bg-[length:200%_100%] before:animate-[rainbow-shift_3s_linear_infinite] before:opacity-0 before:transition-opacity before:duration-300",
        "hover:before:opacity-100",
        "bg-zinc-100 hover:bg-transparent",
        "motion-reduce:before:animate-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
      <style jsx>{`
        @keyframes rainbow-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </button>
  );
}
