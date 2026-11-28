import { cn } from "@/lib/utils";

export function BatikMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <g
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 30C26 20 30 11 36 16C41 21 37 28 32 30Z" />
        <path
          d="M32 30C26 20 30 11 36 16C41 21 37 28 32 30Z"
          transform="rotate(72 32 32)"
        />
        <path
          d="M32 30C26 20 30 11 36 16C41 21 37 28 32 30Z"
          transform="rotate(144 32 32)"
        />
        <path
          d="M32 30C26 20 30 11 36 16C41 21 37 28 32 30Z"
          transform="rotate(216 32 32)"
        />
        <path
          d="M32 30C26 20 30 11 36 16C41 21 37 28 32 30Z"
          transform="rotate(288 32 32)"
        />
        <path d="M32 43V36" />
        <circle cx="32" cy="33.5" r="1.8" fill="currentColor" stroke="none" />
      </g>
      <path
        d="M17 51C25 45 34 42 47 29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M46 28L51 23"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="51.5" cy="22.5" r="1.1" fill="currentColor" opacity="0.8" />
    </svg>
  );
}
