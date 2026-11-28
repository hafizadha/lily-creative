import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className = "h-11 w-11", priority = false }: Props) {
  return (
    <span
      className={cn(
        "relative inline-block shrink-0 overflow-hidden rounded-[1.1rem] bg-cream-soft shadow-[0_10px_24px_-14px_rgba(56,41,96,0.65)] ring-1 ring-gold/40",
        className,
      )}
    >
      <Image
        src="/lilyboutique.jpg"
        alt=""
        fill
        priority={priority}
        sizes="96px"
        className="object-cover"
      />
    </span>
  );
}
