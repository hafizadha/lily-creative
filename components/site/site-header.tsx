"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { otherLocale, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SiteSettings } from "@/lib/types";
import { cn, whatsappLink } from "@/lib/utils";

type Props = {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
};

export function SiteHeader({ locale, dict, settings }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const targetLocale = otherLocale(locale);
  const switchedPath = pathname.replace(/^\/(ms|en)(?=\/|$)/, `/${targetLocale}`);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/katalog`, label: dict.nav.catalog },
    { href: `/${locale}/tempahan`, label: dict.nav.booking },
    { href: `/${locale}/tentang`, label: dict.nav.about },
    { href: `/${locale}/tentang#lawati`, label: dict.nav.contact },
  ];

  const wa = whatsappLink(
    settings.whatsapp,
    locale === "ms"
      ? `Salam ${settings.shopName}, saya ingin bertanya tentang tempahan.`
      : `Hello ${settings.shopName}, I would like to ask about an order.`,
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 shadow-[0_14px_40px_-34px_rgba(36,26,61,0.85)] backdrop-blur-md">
      <div className="container-site flex h-[4.75rem] items-center justify-between gap-5">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3"
          aria-label={settings.shopName}
        >
          <BrandLogo className="h-11 w-11 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105" priority />
          <span className="leading-none">
            <span className="block font-display text-[1.22rem] font-semibold tracking-tight text-batik-950">
              {settings.shopName}
            </span>
            <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-gold">
              {locale === "ms" ? "Jahitan kreatif" : "Creative sewing"}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Utama">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={pathname === link.href}
              className={cn(
                "link-underline text-[0.79rem] font-medium tracking-wide text-ink-soft transition-colors hover:text-batik-800",
                pathname === link.href && "text-batik-800",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={switchedPath}
            className="hidden items-center rounded-full border border-line px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-batik-800 transition-colors hover:border-gold sm:inline-flex"
            aria-label={dict.nav.language}
          >
            {targetLocale === "en" ? "EN" : "MS"}
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden !min-h-10 !px-4 !text-[0.72rem] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-batik-800 lg:hidden"
            aria-expanded={open}
            aria-label={open ? dict.nav.close : dict.nav.menu}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-line bg-cream lg:hidden">
          <nav className="container-site flex flex-col py-3" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3 text-sm font-medium text-batik-900 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center gap-2 pb-2">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary flex-1"
              >
                <MessageCircle className="h-4 w-4" />
                {dict.nav.order}
              </a>
              <Link
                href={switchedPath}
                onClick={() => setOpen(false)}
                className="btn btn-outline"
                aria-label={dict.nav.language}
              >
                {targetLocale === "en" ? "EN" : "MS"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
