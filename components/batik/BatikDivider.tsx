import { cn } from "@/lib/utils";

export function BatikDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 20"
      preserveAspectRatio="none"
      className={cn("h-3 w-full text-gold", className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="pucuk-rebung"
          width="64"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 17C6 5 10 5 16 17C22 5 26 5 32 17C38 5 42 5 48 17C54 5 58 5 64 17"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="16" cy="17" r="1.3" fill="currentColor" />
          <circle cx="48" cy="17" r="1.3" fill="currentColor" />
          <path
            d="M26 8C28 4 30 4 32 8C34 4 36 4 38 8"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.65"
          />
        </pattern>
      </defs>
      <rect width="640" height="20" fill="url(#pucuk-rebung)" />
    </svg>
  );
}
