import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  tone = "dark",
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", tone === "light" && "text-gold-soft")}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-3 text-balance text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
          tone === "light" && "text-cream",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-pretty text-sm leading-7 text-ink-soft sm:text-[0.95rem]",
            tone === "light" && "text-cream/70",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
