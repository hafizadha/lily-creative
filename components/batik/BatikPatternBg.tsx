import { cn } from "@/lib/utils";

export function BatikPatternBg({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="awan-larat"
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
          >
            <path d="M0 48C14 30 34 30 48 48C62 66 82 66 96 48" />
            <path d="M48 0C30 14 30 34 48 48C66 62 66 82 48 96" />
            <path d="M24 24C30 18 38 18 44 24C38 30 30 30 24 24Z" />
            <path d="M52 52C58 46 66 46 72 52C66 58 58 58 52 52Z" />
            <circle cx="48" cy="48" r="2" fill="currentColor" stroke="none" />
            <circle cx="0" cy="0" r="1.4" fill="currentColor" stroke="none" />
            <circle cx="96" cy="96" r="1.4" fill="currentColor" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#awan-larat)" />
    </svg>
  );
}
