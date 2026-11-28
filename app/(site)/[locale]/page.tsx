import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { BatikCorner } from "@/components/batik/BatikCorner";
import { BatikDivider } from "@/components/batik/BatikDivider";
import { BatikHeroArt } from "@/components/batik/BatikHeroArt";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { BrandLogo } from "@/components/site/brand-logo";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { getCatalog, getSiteSettings } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, localized, locales, type Locale } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/utils";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

async function resolveParams(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveParams(params);
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();
  const site = getSiteUrl();

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
    alternates: {
      canonical: `${site}/${locale}`,
      languages: {
        "ms-MY": `${site}/ms`,
        "en-MY": `${site}/en`,
      },
    },
    openGraph: {
      title: `${settings.shopName} · ${dict.home.titleAccent}`,
      description: settings.taglineMs,
      url: `${site}/${locale}`,
    },
  };
}

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <HomeContent params={params} />
    </Suspense>
  );
}

async function HomeContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveParams(params);
  const [catalog, settings] = await Promise.all([
    getCatalog(),
    getSiteSettings(),
  ]);
  const dict = getDictionary(locale);
  const site = getSiteUrl();

  const featured = catalog.products.filter((product) => product.featured).slice(0, 3);
  const fallback = catalog.products.slice(0, 3);
  const selection = featured.length > 0 ? featured : fallback;
  const categoryMap = new Map(
    catalog.categories.map((category) => [category.id, category]),
  );
  const whatsapp = whatsappLink(
    settings.whatsapp,
    locale === "ms"
      ? `Salam ${settings.shopName}, saya ingin bertanya tentang tempahan.`
      : `Hello ${settings.shopName}, I would like to ask about an order.`,
  );
  const about = localized(settings.aboutMs, settings.aboutEn, locale);
  const tagline = localized(settings.taglineMs, settings.taglineEn, locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: settings.shopName,
    description: about,
    url: `${site}/${locale}`,
    image: `${site}/og.png`,
    telephone: `+${settings.whatsapp.replace(/\D/g, "")}`,
    priceRange: "RM 90 - RM 500",
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.address,
      addressCountry: "MY",
    },
    sameAs: settings.instagram
      ? [`https://instagram.com/${settings.instagram.replace(/^@/, "")}`]
      : [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-batik-900 via-batik-900 to-batik-950 text-cream">
        <BatikPatternBg className="text-gold opacity-[0.07]" />
        <BatikHeroArt className="pointer-events-none absolute -right-40 top-0 hidden h-[118%] w-auto animate-float-slow text-gold/30 lg:block" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-pulse-soft rounded-full bg-lilac/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 animate-pulse-soft rounded-full bg-gold/15 blur-3xl [animation-delay:1200ms]" />

        <div className="container-site relative grid gap-14 pb-16 pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow animate-rise text-gold-soft">{dict.home.eyebrow}</p>
            <h1 className="mt-5 max-w-2xl animate-rise [animation-delay:90ms] text-[2.85rem] leading-[1.02] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.2rem]">
              {dict.home.titleTop}{" "}
              <span className="font-display italic text-gold-soft">
                {dict.home.titleAccent}
              </span>
              <br />
              {dict.home.titleBottom}
            </h1>
            <p className="mt-6 max-w-md animate-rise text-sm leading-7 text-cream/70 [animation-delay:180ms] sm:text-base">
              {dict.home.intro}
            </p>
            <div className="mt-8 flex animate-rise flex-wrap items-center gap-3 [animation-delay:260ms]">
              <Link href={`/${locale}/katalog`} className="btn btn-gold">
                {dict.home.ctaCatalog}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${locale}/tentang`}
                className="btn border border-cream/25 text-cream hover:bg-cream/10"
              >
                {dict.home.ctaAbout}
              </Link>
            </div>
            <p className="mt-6 flex animate-rise items-center gap-2 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-cream/45 [animation-delay:340ms]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {dict.home.heroNote}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[25rem] animate-rise [animation-delay:200ms]">
            <div className="relative rounded-t-[13rem] rounded-b-[2rem] border border-gold/40 p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[1.55rem] bg-cream-deep">
                <Image
                  src="/images/products/kebaya-gold.svg"
                  alt={tagline}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 80vw, 420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-batik-950/35 via-transparent to-transparent" />
              </div>
            </div>

            <div className="absolute -right-4 top-8 z-10 animate-float-slow rounded-2xl border border-gold/30 bg-cream/85 p-2 shadow-[0_20px_45px_-24px_rgba(36,26,61,0.8)] backdrop-blur">
              <BrandLogo className="h-14 w-14" />
            </div>

            <div className="absolute -left-3 bottom-9 animate-float rounded-lg border border-gold/30 bg-cream px-4 py-3 text-batik-950 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] [animation-delay:400ms] sm:-left-8">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold">
                {locale === "ms" ? "Dibuat di Malaysia" : "Made in Malaysia"}
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-tight">
                {locale === "ms" ? "Sentuhan tangan" : "A handmade touch"}
              </p>
            </div>

            <BatikCorner className="absolute -right-2 -top-2 h-12 w-12 text-gold-soft" />
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="container-site grid gap-6 py-7 sm:grid-cols-3">
            {dict.home.proof.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 110}
                className="flex gap-3"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-cream/50">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-24">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={dict.home.featuredEyebrow}
            title={dict.home.featuredTitle}
            intro={dict.home.featuredIntro}
          />
          <Link
            href={`/${locale}/katalog`}
            className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-batik-800 hover:text-gold"
          >
            {dict.common.viewAll}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {selection.map((product, index) => (
            <Reveal key={product.id} delay={index * 90}>
              <ProductCard
                product={product}
                category={categoryMap.get(product.categoryId)}
                locale={locale}
                dict={dict}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="container-site">
        <BatikDivider className="text-gold/60" />
      </div>

      <section className="bg-cream-soft py-16 lg:py-24">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow={dict.home.categoriesEyebrow}
              title={dict.home.categoriesTitle}
              intro={dict.home.categoriesIntro}
            />
          </Reveal>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {catalog.categories.map((category, index) => {
              const count = catalog.products.filter(
                (product) => product.categoryId === category.id,
              ).length;
              return (
                <Reveal key={category.id} delay={index * 70}>
                  <Link
                    href={`/${locale}/katalog?category=${category.id}`}
                    className="group relative block overflow-hidden rounded-lg border border-line bg-cream px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_50px_-32px_rgba(56,41,96,0.55)]"
                  >
                    <BatikPatternBg className="text-gold opacity-0 transition-opacity duration-500 group-hover:opacity-[0.14]" />
                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-2 font-display text-2xl text-batik-950">
                          {localized(category.nameMs, category.nameEn, locale)}
                        </h3>
                        <p className="mt-1 text-xs text-ink-soft">
                          {count}{" "}
                          {locale === "ms" ? "helaian" : count === 1 ? "piece" : "pieces"}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-batik-700 transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-batik-950">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
            <Reveal delay={catalog.categories.length * 70}>
              <Link
                href={`/${locale}/katalog`}
                className="group flex min-h-[9.5rem] flex-col justify-between rounded-lg bg-batik-800 p-5 text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-batik-950 hover:shadow-[0_24px_50px_-30px_rgba(36,26,61,0.8)]"
              >
                <BatikCorner className="h-8 w-8 text-gold-soft transition-transform duration-500 group-hover:rotate-12" />
                <div className="flex items-end justify-between">
                  <span className="font-display text-xl">
                    {dict.common.viewAll}
                  </span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative" direction="left">
            <div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-tl-[2rem] rounded-tr-[2rem] rounded-b-lg border border-line">
              <Image
                src="/images/products/kebaya-indigo.svg"
                alt={settings.shopName}
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute -bottom-5 -right-2 w-40 animate-float rounded-lg border border-gold/30 bg-cream p-4 shadow-xl [animation-delay:300ms] sm:right-4">
              <p className="font-display text-3xl italic text-batik-800">2–4</p>
              <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {locale === "ms" ? "minggu untuk siap" : "weeks to finish"}
              </p>
            </div>
          </Reveal>

          <Reveal direction="right">
            <SectionHeading
              eyebrow={dict.home.storyEyebrow}
              title={dict.home.storyTitle}
              intro={dict.home.storyBody}
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {dict.about.values.map((value) => (
                <div
                  key={value.title}
                  className="border-t border-line pt-4 transition-colors duration-300 hover:border-gold"
                >
                  <p className="text-xs font-semibold text-batik-800">
                    {value.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-6 text-ink-soft">
                    {value.text}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href={`/${locale}/tentang`}
              className="btn btn-outline mt-7"
            >
              {dict.home.storyCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream-deep/60 py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              eyebrow={dict.home.processEyebrow}
              title={dict.home.processTitle}
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.process.map((step, index) => (
              <Reveal
                key={step.step}
                delay={index * 90}
                className="relative rounded-lg border border-line/80 bg-cream p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_50px_-34px_rgba(56,41,96,0.5)]"
              >
                <span className="font-display text-3xl italic text-gold/70">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-xl text-batik-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-ink-soft">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-batik-900 via-batik-900 to-batik-950 py-16 text-cream lg:py-20">
        <BatikPatternBg className="text-gold opacity-[0.08]" />
        <div className="pointer-events-none absolute -left-16 top-1/2 h-64 w-64 animate-pulse-soft rounded-full bg-lilac/15 blur-3xl" />
        <div className="container-site relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal direction="left">
            <p className="eyebrow text-gold-soft">{dict.home.ctaEyebrow}</p>
            <h2 className="mt-3 max-w-xl text-3xl leading-tight text-cream sm:text-4xl">
              {dict.home.ctaTitle}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-cream/65">
              {dict.home.ctaBody}
            </p>
          </Reveal>
          <Reveal direction="right" className="flex lg:justify-end">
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
