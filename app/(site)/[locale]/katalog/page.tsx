import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BatikDivider } from "@/components/batik/BatikDivider";
import { CatalogBrowser } from "@/components/site/catalog-browser";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { getCatalog } from "@/lib/data";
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
  const dict = getDictionary(locale);
  const site = getSiteUrl();

  return {
    title: dict.catalog.title,
    description: dict.catalog.intro,
    alternates: {
      canonical: `${site}/${locale}/katalog`,
      languages: {
        "ms-MY": `${site}/ms/katalog`,
        "en-MY": `${site}/en/katalog`,
      },
    },
    openGraph: {
      title: dict.catalog.title,
      description: dict.catalog.intro,
      url: `${site}/${locale}/katalog`,
    },
  };
}

export default function CatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CatalogContent params={params} />
    </Suspense>
  );
}

async function CatalogContent({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const [catalog, dict] = await Promise.all([
    getCatalog(),
    Promise.resolve(getDictionary(typedLocale)),
  ]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 animate-pulse-soft rounded-full bg-gold/15 blur-3xl" />
        <div className="container-site relative py-14 lg:py-20">
          <p className="eyebrow animate-rise">{dict.catalog.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl animate-rise text-4xl leading-[1.06] [animation-delay:90ms] sm:text-5xl lg:text-6xl">
            {dict.catalog.title}
          </h1>
          <p className="mt-5 max-w-xl animate-rise text-sm leading-7 text-ink-soft [animation-delay:180ms] sm:text-base">
            {dict.catalog.intro}
          </p>
        </div>
        <BatikDivider className="text-gold/50" />
      </section>

      <section className="container-site py-10 lg:py-14">
        <Suspense
          fallback={
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.products.slice(0, 6).map((product) => (
                <div
                  key={product.id}
                  className="aspect-[4/5] animate-pulse rounded-xl bg-cream-deep"
                />
              ))}
            </div>
          }
        >
          <CatalogBrowser
            catalog={catalog}
            locale={typedLocale}
            dict={dict}
          />
        </Suspense>
      </section>
    </>
  );
}
