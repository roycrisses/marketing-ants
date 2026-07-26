"use client";

import { ArrowUp } from "lucide-react";

function handleScrollTop() {
  window.scroll({ top: 0, behavior: "smooth" });
}

export default function ThemeToggle() {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-dotted border-[#FFB5A7]/40 bg-[#FFF5EE] px-2 py-1">
        <button
          type="button"
          onClick={handleScrollTop}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-[#7A7A7A] transition-colors hover:text-[#3D3D3D]"
        >
          <ArrowUp className="h-3 w-3" />
          Back to top
        </button>
      </div>
    </div>
  );
}
