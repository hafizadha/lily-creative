import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { CurrentYear } from "@/components/site/current-year";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { CantingRule } from "@/components/batik/CantingRule";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SiteSettings } from "@/lib/types";
import { localized } from "@/lib/i18n/config";
import { normaliseWhatsApp } from "@/lib/utils";

type Props = {
  locale: Locale;
  dict: Dictionary;
  settings: SiteSettings;
};

export function SiteFooter({ locale, dict, settings }: Props) {
  const hours = localized(settings.hoursMs, settings.hoursEn, locale);
  const instagram = settings.instagram.replace(/^@/, "");
  const tiktok = settings.tiktok.replace(/^@/, "");
  const phone = normaliseWhatsApp(settings.whatsapp);

  return (
    <footer
      id="hubungi"
      className="relative overflow-hidden bg-gradient-to-br from-batik-900 via-batik-900 to-batik-950 text-cream"
    >
      <BatikPatternBg className="text-gold opacity-[0.08]" />
      <div className="container-site relative py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3 text-cream">
              <BrandLogo className="h-14 w-14 ring-cream/20" />
              <span className="font-display text-2xl font-semibold">
                {settings.shopName}
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-cream/70">
              {dict.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {instagram && (
                <a
                  href={`https://instagram.com/${instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold-soft"
                  aria-label="Instagram"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                    aria-hidden
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              )}
              {tiktok && (
                <a
                  href={`https://tiktok.com/@${tiktok}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 items-center justify-center rounded-full border border-cream/20 px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/80 transition-colors hover:border-gold hover:text-gold-soft"
                  aria-label="TikTok"
                >
                  TikTok
                </a>
              )}
              <a
                href={`https://wa.me/${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center rounded-full border border-cream/20 px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/80 transition-colors hover:border-gold hover:text-gold-soft"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              {dict.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>
                <Link href={`/${locale}`} className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/katalog`} className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream">
                  {dict.nav.catalog}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tempahan`} className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream">
                  {dict.nav.booking}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tentang`} className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tentang#soalan`}
                  className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              {dict.footer.visit}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <span>{settings.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                <span>{hours}</span>
              </li>
              {settings.email && (
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" />
                  <a href={`mailto:${settings.email}`} className="inline-block transition-transform duration-300 hover:translate-x-1 hover:text-cream">
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              {dict.footer.hours}
            </h3>
            <p className="mt-4 text-sm leading-7 text-cream/70">{hours}</p>
            <a
              href={settings.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft hover:text-cream"
            >
              {locale === "ms" ? "Lihat peta" : "View map"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12">
          <CantingRule className="text-gold/50" />
        </div>

        <div className="mt-5 flex flex-col gap-3 text-[0.7rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {settings.shopName}. {dict.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <span>{dict.footer.madeIn}</span>
            <Link href="/admin" className="hover:text-cream/80">
              {dict.footer.admin}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
