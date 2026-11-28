import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { normaliseWhatsApp } from "@/lib/utils";

export function WhatsAppFloat({ settings }: { settings: SiteSettings }) {
  const phone = normaliseWhatsApp(settings.whatsapp);
  if (!phone) return null;

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-batik-800 text-cream shadow-[0_14px_34px_-12px_rgba(36,26,61,0.9)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-batik-900 sm:bottom-6 sm:right-6"
      aria-label="WhatsApp"
    >
      <span
        className="absolute inset-0 -z-10 animate-pulse-soft rounded-full bg-lilac/45"
        aria-hidden="true"
      />
      <MessageCircle className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" />
    </a>
  );
}
