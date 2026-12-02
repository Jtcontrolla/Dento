"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function QtyStepper({ value, onChange, min = 1, max = 99, size = "md", label = "Quantity" }) {
  const sm = size === "sm";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-frost",
        sm ? "h-9" : "h-12"
      )}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn("focus-ring grid place-items-center rounded-full transition-colors hover:bg-mist disabled:opacity-30", sm ? "h-9 w-9" : "h-12 w-12")}
      >
        <Minus size={sm ? 14 : 16} />
      </button>
      <span aria-live="polite" className={cn("min-w-8 text-center font-semibold tabular-nums", sm ? "text-sm" : "")}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn("focus-ring grid place-items-center rounded-full transition-colors hover:bg-mist disabled:opacity-30", sm ? "h-9 w-9" : "h-12 w-12")}
      >
        <Plus size={sm ? 14 : 16} />
      </button>
    </div>
  );
}
