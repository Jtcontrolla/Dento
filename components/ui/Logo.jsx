import Link from "next/link";
import { cn } from "@/lib/utils";

// Wordmark echoing the packaging: bold italic DENTO beneath a tooth-shaped arc.
export default function Logo({ className, tone = "dark", onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="DENTO — home"
      className={cn("focus-ring group relative inline-flex items-center rounded-sm px-1 pt-1.5", tone === "light" ? "text-frost" : "text-navy", className)}
    >
      <svg aria-hidden viewBox="0 0 120 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <path
          d="M4 38 C0 16 2 3 15 3 C25 3 30 8 40 8 C52 8 58 2 74 2 C98 2 116 6 117 22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className={cn(
            "transition-[stroke-dashoffset] duration-700 ease-out [stroke-dasharray:180] [stroke-dashoffset:0] group-hover:[stroke-dashoffset:180]",
            tone === "light" ? "text-aqua" : "text-bright"
          )}
        />
      </svg>
      <span className="relative font-sans text-[1.45rem] font-extrabold italic leading-none tracking-[-0.03em]">DENTO</span>
      <sup className="relative ml-0.5 text-[0.5rem] font-bold">®</sup>
    </Link>
  );
}
