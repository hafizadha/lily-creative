import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { LocaleDocument } from "@/components/site/locale-document";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { getSiteSettings } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const settings = await getSiteSettings();
  const dict = getDictionary(locale);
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
      locale: locale === "ms" ? "ms_MY" : "en_MY",
      title: dict.metadata.title,
      description: dict.metadata.description,
      url: `${site}/${locale}`,
      images: [
        {
          url: `${site}/og.png`,
          width: 1200,
          height: 630,
          alt: settings.shopName,
        },
      ],
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<LocaleShellFallback />}>
      <LocaleShell params={params}>{children}</LocaleShell>
    </Suspense>
  );
}

function LocaleShellFallback() {
  return (
    <div className="min-h-screen">
      <div className="h-16 border-b border-line bg-cream-soft" />
      <div className="container-site py-16 lg:py-24">
        <div className="h-3 w-20 animate-pulse rounded-full bg-line/70" />
        <div className="mt-6 h-12 w-full max-w-xl animate-pulse rounded-lg bg-line/50 sm:h-16" />
        <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded bg-line/40" />
      </div>
    </div>
  );
}

async function LocaleShell({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const [settings, dict] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(getDictionary(typedLocale)),
  ]);
  const announcement =
    typedLocale === "en" ? settings.announcementEn : settings.announcementMs;

  return (
    <>
      <LocaleDocument locale={typedLocale} />
      <a
        href="#kandungan"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:text-batik-900"
      >
        {typedLocale === "ms" ? "Langkau ke kandungan" : "Skip to content"}
      </a>
      {announcement && (
        <div className="bg-batik-950 px-4 py-2 text-center text-[0.66rem] font-medium uppercase tracking-[0.16em] text-cream/70">
          {announcement}
        </div>
      )}
      <SiteHeader locale={typedLocale} dict={dict} settings={settings} />
      <main id="kandungan">{children}</main>
      <SiteFooter locale={typedLocale} dict={dict} settings={settings} />
      <WhatsAppFloat settings={settings} />
    </>
  );
}
