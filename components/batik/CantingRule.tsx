import { cn } from "@/lib/utils";

export function CantingRule({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 12"
      preserveAspectRatio="none"
      className={cn("h-2 w-full text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 6C50 1 75 11 125 6C175 1 200 11 250 6C300 1 325 11 375 6C383 5 391 5 400 6"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="125" cy="6" r="1.4" fill="currentColor" />
      <circle cx="250" cy="6" r="1.4" fill="currentColor" />
    </svg>
  );
}
