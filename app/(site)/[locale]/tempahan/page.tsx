import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CalendarDays, MessageCircle } from "lucide-react";
import { BatikDivider } from "@/components/batik/BatikDivider";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { BookingForm } from "@/components/site/booking-form";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { getPublicBookingSlots } from "@/lib/bookings-data";
import { getSiteSettings } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/utils";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

async function resolveLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const site = getSiteUrl();

  return {
    title: dict.booking.title,
    description: dict.booking.intro,
    alternates: {
      canonical: `${site}/${locale}/tempahan`,
      languages: {
        "ms-MY": `${site}/ms/tempahan`,
        "en-MY": `${site}/en/tempahan`,
      },
    },
    openGraph: {
      title: dict.booking.title,
      description: dict.booking.intro,
      url: `${site}/${locale}/tempahan`,
    },
  };
}

export default function BookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BookingContent params={params} />
    </Suspense>
  );
}

async function BookingContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const [settings, dict, slots] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(getDictionary(locale)),
    getPublicBookingSlots(),
  ]);

  const whatsapp = whatsappLink(
    settings.whatsapp,
    locale === "ms"
      ? `Salam ${settings.shopName}, saya ingin bertanya tentang tempahan sesi ukur.`
      : `Hello ${settings.shopName}, I would like to ask about booking a fitting.`,
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <BatikPatternBg className="text-gold opacity-[0.07]" />
        <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 animate-pulse-soft rounded-full bg-lilac/15 blur-3xl" />
        <div className="container-site relative py-14 lg:py-20">
          <p className="eyebrow animate-rise">{dict.booking.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl animate-rise text-4xl leading-[1.06] [animation-delay:90ms] sm:text-5xl lg:text-6xl">
            {dict.booking.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-rise text-sm leading-7 text-ink-soft [animation-delay:180ms] sm:text-base">
            {dict.booking.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 animate-rise [animation-delay:260ms]">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-batik-800">
              <CalendarDays className="h-3.5 w-3.5 text-gold" />
              {slots.length} {locale === "ms" ? "slot tersedia" : "slots available"}
            </span>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-batik-800 transition-colors hover:border-gold"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              WhatsApp
            </a>
          </div>
        </div>
        <BatikDivider className="text-gold/50" />
      </section>

      <section className="container-site py-12 lg:py-16">
        <BookingForm
          slots={slots}
          locale={locale}
          dict={dict}
          whatsapp={settings.whatsapp}
          shopName={settings.shopName}
        />
      </section>
    </>
  );
}
