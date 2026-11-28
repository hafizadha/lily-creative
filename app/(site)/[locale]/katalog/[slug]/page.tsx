import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  MessageCircle,
  Ruler,
  Shirt,
} from "lucide-react";
import { BatikDivider } from "@/components/batik/BatikDivider";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { ProductCard } from "@/components/site/product-card";
import { ProductGallery } from "@/components/site/product-gallery";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { ShareButton } from "@/components/site/share-button";
import { getCatalog, getProductBySlug, getSiteSettings } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  isLocale,
  localized,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { formatPrice, whatsappLink } from "@/lib/utils";
import { getSiteUrl } from "@/lib/site";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams() {
  const { products } = await getCatalog();
  const entries = locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug })),
  );
  if (entries.length > 0) return entries;
  return [{ locale: "ms", slug: "__placeholder__" }];
}


async function resolveParams(params: Params) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  return { locale: locale as Locale, slug };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await resolveParams(params);
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const site = getSiteUrl();
  const name = localized(product.nameMs, product.nameEn, locale);
  const description = localized(product.descMs, product.descEn, locale);
  const image = product.images[0]?.url;

  return {
    title: name,
    description,
    alternates: {
      canonical: `${site}/${locale}/katalog/${product.slug}`,
      languages: {
        "ms-MY": `${site}/ms/katalog/${product.slug}`,
        "en-MY": `${site}/en/katalog/${product.slug}`,
      },
    },
    openGraph: {
      title: name,
      description,
      url: `${site}/${locale}/katalog/${product.slug}`,
      images: image ? [{ url: new URL(image, site).toString(), alt: name }] : [],
    },
  };
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: Params }) {
  const { locale, slug } = await resolveParams(params);
  const [product, catalog, settings, dict] = await Promise.all([
    getProductBySlug(slug),
    getCatalog(),
    getSiteSettings(),
    Promise.resolve(getDictionary(locale)),
  ]);

  if (!product || !product.active) notFound();

  const site = getSiteUrl();
  const name = localized(product.nameMs, product.nameEn, locale);
  const description = localized(product.descMs, product.descEn, locale);
  const category = catalog.categories.find(
    (item) => item.id === product.categoryId,
  );
  const categoryName = category
    ? localized(category.nameMs, category.nameEn, locale)
    : "";
  const price = formatPrice(product.price, locale);
  const productUrl = `${site}/${locale}/katalog/${product.slug}`;
  const message = dict.product.whatsappMessage
    .replace("{product}", name)
    .replace("{price}", price)
    .replace("{url}", productUrl);
  const contactMessage = dict.product.contactMessage
    .replace("{product}", name)
    .replace("{price}", price)
    .replace("{url}", productUrl);
  const whatsapp = whatsappLink(settings.whatsapp, message);
  const contactWhatsapp = whatsappLink(settings.whatsapp, contactMessage);
  const related = catalog.products
    .filter(
      (item) =>
        item.id !== product.id &&
        item.categoryId === product.categoryId &&
        item.active,
    )
    .slice(0, 3);
  const fallbackRelated = catalog.products
    .filter((item) => item.id !== product.id)
    .slice(0, 3);
  const relatedProducts = related.length > 0 ? related : fallbackRelated;
  const imageUrl = product.images[0]
    ? new URL(product.images[0].url, site).toString()
    : `${site}/og.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: [imageUrl],
    brand: { "@type": "Brand", name: settings.shopName },
    category: categoryName,
    offers: {
      "@type": "Offer",
      priceCurrency: "MYR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${site}/${locale}/katalog/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="container-site pt-8 lg:pt-10">
        <nav className="flex animate-rise flex-wrap items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink-soft">
          <Link href={`/${locale}`} className="hover:text-batik-800">
            {dict.nav.home}
          </Link>
          <span className="text-line">/</span>
          <Link href={`/${locale}/katalog`} className="hover:text-batik-800">
            {dict.nav.catalog}
          </Link>
          <span className="text-line">/</span>
          <span className="text-batik-800">{name}</span>
        </nav>
      </section>

      <section className="container-site grid gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-12">
        <Reveal direction="left">
          <ProductGallery images={product.images} title={name} />
        </Reveal>

        <Reveal direction="right" className="lg:pt-4">
          <p className="eyebrow">{categoryName || dict.product.eyebrow}</p>
          <h1 className="mt-3 text-4xl leading-[1.06] sm:text-5xl">{name}</h1>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {product.priceIsFrom && (
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold">
                {dict.product.priceNote}
              </span>
            )}
            <span className="font-display text-3xl text-batik-800">{price}</span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="prose-batik mt-6 max-w-xl text-[0.94rem]">
            {description.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex-1 !min-h-[3.25rem]"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.product.orderViaWhatsapp}
            </a>
            <a
              href={contactWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline flex-1 !min-h-[3.25rem]"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.product.contactOwner}
            </a>
            <ShareButton
              title={name}
              text={description}
              label={dict.product.share}
            />
          </div>

          <p className="mt-3 text-xs leading-6 text-ink-soft">
            {dict.product.madeToMeasureBody}
          </p>

          <div className="mt-8 space-y-5 border-t border-line pt-6">
            <div className="flex gap-3">
              <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <h2 className="text-sm font-semibold text-batik-900">
                  {dict.product.madeToMeasureTitle}
                </h2>
                <p className="mt-1 text-xs leading-6 text-ink-soft">
                  {dict.product.madeToMeasureBody}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <h2 className="text-sm font-semibold text-batik-900">
                  {dict.product.leadTimeTitle}
                </h2>
                <p className="mt-1 text-xs leading-6 text-ink-soft">
                  {dict.product.leadTimeBody}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <h2 className="text-sm font-semibold text-batik-900">
                  {dict.product.fabricTitle}
                </h2>
                <p className="mt-1 text-xs leading-6 text-ink-soft">
                  {dict.product.fabricBody}
                </p>
              </div>
            </div>
          </div>

          <Link
            href={`/${locale}/katalog`}
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-batik-800 hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.common.backToCatalog}
          </Link>
        </Reveal>
      </section>

      <div className="container-site">
        <BatikDivider className="text-gold/50" />
      </div>

      {relatedProducts.length > 0 && (
        <section className="container-site py-14 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={dict.product.relatedEyebrow}
              title={dict.product.relatedTitle}
            />
          </Reveal>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item, index) => (
              <Reveal key={item.id} delay={index * 90}>
                <ProductCard
                  product={item}
                  category={catalog.categories.find(
                    (categoryItem) => categoryItem.id === item.categoryId,
                  )}
                  locale={locale}
                  dict={dict}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
