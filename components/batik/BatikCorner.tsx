import { cn } from "@/lib/utils";

export function BatikCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={cn("h-8 w-8 text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 2C18 2 30 8 38 20C34 18 30 17 26 18C30 22 32 27 32 33C27 29 22 28 17 30C21 34 23 38 23 42"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="9" cy="9" r="1.6" fill="currentColor" />
      <path
        d="M38 8C33 12 29 17 27 25"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.5"
      />
    </svg>
  );
}
