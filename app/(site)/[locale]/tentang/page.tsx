import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";
import { BatikCorner } from "@/components/batik/BatikCorner";
import { BatikDivider } from "@/components/batik/BatikDivider";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { CantingRule } from "@/components/batik/CantingRule";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { Reveal } from "@/components/site/reveal";
import { getSiteSettings } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, localized, locales, type Locale } from "@/lib/i18n/config";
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
    title: dict.about.eyebrow,
    description: dict.about.intro,
    alternates: {
      canonical: `${site}/${locale}/tentang`,
      languages: {
        "ms-MY": `${site}/ms/tentang`,
        "en-MY": `${site}/en/tentang`,
      },
    },
    openGraph: {
      title: dict.about.title,
      description: dict.about.intro,
      url: `${site}/${locale}/tentang`,
    },
  };
}

export default function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AboutContent params={params} />
    </Suspense>
  );
}

async function AboutContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const [settings, dict] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(getDictionary(locale)),
  ]);
  const about = localized(settings.aboutMs, settings.aboutEn, locale);
  const hours = localized(settings.hoursMs, settings.hoursEn, locale);
  const tagline = localized(settings.taglineMs, settings.taglineEn, locale);
  const whatsapp = whatsappLink(
    settings.whatsapp,
    locale === "ms"
      ? `Salam ${settings.shopName}, saya ingin menetapkan sesi ukur.`
      : `Hello ${settings.shopName}, I would like to book a fitting.`,
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.about.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <BatikPatternBg className="text-gold opacity-[0.07]" />
        <div className="container-site relative py-14 lg:py-20">
          <p className="eyebrow animate-rise">{dict.about.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl animate-rise text-4xl leading-[1.06] [animation-delay:90ms] sm:text-5xl lg:text-6xl">
            {dict.about.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-rise text-sm leading-7 text-ink-soft [animation-delay:180ms] sm:text-base">
            {dict.about.intro}
          </p>
        </div>
        <BatikDivider className="text-gold/50" />
      </section>

      <section className="container-site py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative" direction="left">
            <div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-tl-[2rem] rounded-tr-[2rem] rounded-b-lg border border-line">
              <Image
                src="/images/products/kebaya-deep.svg"
                alt={tagline}
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="absolute -bottom-5 left-4 max-w-[15rem] animate-float rounded-lg border border-gold/30 bg-cream p-4 shadow-xl [animation-delay:300ms]">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold">
                {locale === "ms" ? "Studio kami" : "Our studio"}
              </p>
              <p className="mt-1 font-display text-lg leading-tight text-batik-950">
                {tagline}
              </p>
            </div>
            <BatikCorner className="absolute -right-2 -top-2 h-12 w-12 animate-float text-gold [animation-delay:600ms]" />
          </Reveal>

          <Reveal direction="right">
            <p className="eyebrow">{dict.about.storyTitle}</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
              {locale === "ms" ? "Setiap helaian bermula dengan perbualan." : "Every piece begins with a conversation."}
            </h2>
            <div className="prose-batik mt-6 space-y-4 text-sm sm:text-[0.95rem]">
              <p>{about}</p>
              <p>{dict.about.storyBody1}</p>
              <p>{dict.about.storyBody2}</p>
            </div>
            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                {settings.address}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep/60 py-16 lg:py-20">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{dict.about.valuesEyebrow}</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
              {dict.about.valuesTitle}
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {dict.about.values.map((value, index) => (
              <Reveal
                key={value.title}
                delay={index * 90}
                className="relative rounded-lg border border-line bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_50px_-32px_rgba(56,41,96,0.45)]"
              >
                <span className="font-display text-4xl italic text-gold/40">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-xl text-batik-950">
                  {value.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-ink-soft">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="lawati" className="container-site py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <Reveal direction="left">
            <p className="eyebrow">{dict.about.visitEyebrow}</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
              {dict.about.visitTitle}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-ink-soft">
              {dict.about.visitBody}
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    {dict.about.locationLabel}
                  </p>
                  <p className="mt-1 text-sm text-batik-900">{settings.address}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                    {dict.about.hoursLabel}
                  </p>
                  <p className="mt-1 text-sm text-batik-900">{hours}</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                {settings.whatsapp ? dict.nav.order : "WhatsApp"}
              </a>
              <a
                href={settings.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {dict.about.mapCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" className="relative overflow-hidden rounded-xl border border-line bg-gradient-to-br from-batik-900 via-batik-900 to-batik-950 p-8 text-cream">
            <BatikPatternBg className="text-gold opacity-10" />
            <div className="relative">
              <p className="eyebrow text-gold-soft">
                {locale === "ms" ? "Temujanji" : "Appointments"}
              </p>
              <p className="mt-4 font-display text-3xl leading-tight">
                {locale === "ms"
                  ? "Sesi ukur yang tenang, tanpa tergesa-gesa."
                  : "An unhurried fitting, with time for you."}
              </p>
              <CantingRule className="mt-6 text-gold/50" />
              <ul className="mt-6 space-y-3 text-sm text-cream/70">
                <li>
                  {locale === "ms"
                    ? "Bawa kain sendiri atau pilih dari koleksi studio."
                    : "Bring your own fabric or choose from the studio collection."}
                </li>
                <li>
                  {locale === "ms"
                    ? "Sesi ukur lebih kurang 30 hingga 45 minit."
                    : "A fitting takes around 30 to 45 minutes."}
                </li>
                <li>
                  {locale === "ms"
                    ? "Hubungi kami dahulu untuk menetapkan masa."
                    : "Contact us first to arrange a time."}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="soalan"
        className="border-t border-line bg-cream-soft py-16 lg:py-20"
      >
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left">
            <p className="eyebrow">{dict.about.faqEyebrow}</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
              {dict.about.faqTitle}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ink-soft">
              {locale === "ms"
                ? "Jika soalan anda tiada di sini, hantar mesej melalui WhatsApp."
                : "If your question is not here, send us a message on WhatsApp."}
            </p>
          </Reveal>

          <Reveal direction="right" className="divide-y divide-line border-y border-line">
            {dict.about.faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group py-4 transition-colors hover:border-gold"
                style={{ transitionDelay: `${index * 20}ms` }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-batik-900 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="h-4 w-4 shrink-0 text-gold transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-batik-900 via-batik-900 to-batik-950 py-14 text-cream">
        <BatikPatternBg className="text-gold opacity-[0.08]" />
        <div className="container-site relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Reveal direction="left">
            <p className="eyebrow text-gold-soft">{dict.home.ctaEyebrow}</p>
            <h2 className="mt-2 text-2xl leading-tight text-cream sm:text-3xl">
              {dict.home.ctaTitle}
            </h2>
          </Reveal>
          <Reveal direction="right">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.home.ctaButton}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
