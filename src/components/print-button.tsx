"use client";

import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";

/** Print / Save as PDF. `before` runs first (e.g. to unfold every answer). */
export function PrintButton({ before, className, label = "Print / PDF" }: { before?: () => void; className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        before?.();
        setTimeout(() => window.print(), 50);
      }}
      className={cn("print-hide flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-secondary-fg hover:bg-muted", className)}
    >
      <Printer className="size-4" /> {label}
    </button>
  );
}
