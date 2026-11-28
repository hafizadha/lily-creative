import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/data";
import { locales } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const { products } = await getCatalog();
  const now = new Date();

  const pages: MetadataRoute.Sitemap = locales.flatMap((locale) => [
    {
      url: `${base}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/${locale}/katalog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/${locale}/tempahan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/${locale}/tentang`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]);

  const productPages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    products.map((product) => ({
      url: `${base}/${locale}/katalog/${product.slug}`,
      lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: product.images.map((image) =>
        new URL(image.url, base).toString(),
      ),
    })),
  );

  return [...pages, ...productPages];
}
