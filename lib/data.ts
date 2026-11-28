import { cacheLife, cacheTag } from "next/cache";
import { getAdminDb } from "@/lib/firebase/admin";
import { sampleCategories, sampleProducts, sampleSettings } from "@/lib/sample-data";
import type { CatalogData, Category, Product, ProductImage, SiteSettings } from "@/lib/types";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function asImages(value: unknown): ProductImage[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item): ProductImage | null => {
      if (!item || typeof item !== "object") return null;
      const record = item as Record<string, unknown>;
      const url = asString(record.url);
      if (!url) return null;
      const image: ProductImage = { url };
      const publicId = asString(record.publicId);
      const alt = asString(record.alt);
      if (publicId) image.publicId = publicId;
      if (alt) image.alt = alt;
      return image;
    })
    .filter((item): item is ProductImage => item !== null);
}

function asIsoDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && "toDate" in value) {
    const toDate = (value as { toDate?: () => Date }).toDate;
    if (typeof toDate === "function") return toDate.call(value).toISOString();
  }
  return undefined;
}

function toProduct(id: string, data: Record<string, unknown>): Product {
  return {
    id,
    slug: asString(data.slug, id),
    nameMs: asString(data.nameMs),
    nameEn: asString(data.nameEn),
    descMs: asString(data.descMs),
    descEn: asString(data.descEn),
    categoryId: asString(data.categoryId),
    price: asNumber(data.price),
    priceIsFrom: asBoolean(data.priceIsFrom, true),
    images: asImages(data.images),
    tags: asStringArray(data.tags),
    featured: asBoolean(data.featured),
    active: asBoolean(data.active, true),
    sortOrder: asNumber(data.sortOrder, 999),
    createdAt: asIsoDate(data.createdAt),
    updatedAt: asIsoDate(data.updatedAt),
  };
}

function toCategory(id: string, data: Record<string, unknown>): Category {
  return {
    id,
    nameMs: asString(data.nameMs),
    nameEn: asString(data.nameEn),
    slug: asString(data.slug, id),
    sortOrder: asNumber(data.sortOrder, 999),
  };
}

function mergeSettings(data: Record<string, unknown> | undefined): SiteSettings {
  if (!data) return sampleSettings;
  const merged = { ...sampleSettings };
  for (const key of Object.keys(sampleSettings) as Array<keyof SiteSettings>) {
    const value = data[key];
    if (typeof value === "string") {
      merged[key] = value;
    }
  }
  return merged;
}

function sortCatalog(products: Product[], categories: Category[]): CatalogData {
  return {
    products: [...products].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.nameMs.localeCompare(b.nameMs),
    ),
    categories: [...categories].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.nameMs.localeCompare(b.nameMs),
    ),
  };
}

function demoCatalog(): CatalogData {
  return sortCatalog(
    sampleProducts.filter((product) => product.active),
    sampleCategories,
  );
}

export async function getCatalog(): Promise<CatalogData> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const db = getAdminDb();
  if (!db) return demoCatalog();

  try {
    const [productsSnap, categoriesSnap] = await Promise.all([
      db.collection("products").where("active", "==", true).get(),
      db.collection("categories").get(),
    ]);

    const products = productsSnap.docs.map((doc) =>
      toProduct(doc.id, doc.data() as Record<string, unknown>),
    );
    const categories = categoriesSnap.docs.map((doc) =>
      toCategory(doc.id, doc.data() as Record<string, unknown>),
    );

    return sortCatalog(products, categories);
  } catch (error) {
    console.error("Falling back to sample catalog", error);
    return demoCatalog();
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");

  const db = getAdminDb();
  if (!db) return sampleSettings;

  try {
    const doc = await db.collection("settings").doc("site").get();
    return mergeSettings(doc.data() as Record<string, unknown> | undefined);
  } catch (error) {
    console.error("Falling back to sample settings", error);
    return sampleSettings;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { products } = await getCatalog();
  return products.find((product) => product.slug === slug) ?? null;
}

export function getCategoryName(
  category: Category | undefined,
  locale: "ms" | "en",
): string {
  if (!category) return "";
  return locale === "en" && category.nameEn.trim()
    ? category.nameEn
    : category.nameMs;
}
