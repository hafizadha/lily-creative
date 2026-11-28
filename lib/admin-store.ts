"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { getClientAuth, getClientDb } from "@/lib/firebase/client";
import {
  sampleCategories,
  sampleProducts,
  sampleSettings,
} from "@/lib/sample-data";
import type { Category, Product, SiteSettings } from "@/lib/types";

export type ProductDraft = Omit<Product, "id" | "createdAt" | "updatedAt">;
export type CategoryDraft = Omit<Category, "id">;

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

function asIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && "toDate" in value) {
    const toDate = (value as { toDate?: () => Date }).toDate;
    if (typeof toDate === "function") return toDate.call(value).toISOString();
  }
  return undefined;
}

export async function listAllProducts(): Promise<Product[]> {
  const snapshot = await getDocs(collection(getClientDb(), "products"));
  return snapshot.docs
    .map((item) => {
      const data = item.data();
      return {
        id: item.id,
        slug: asString(data.slug, item.id),
        nameMs: asString(data.nameMs),
        nameEn: asString(data.nameEn),
        descMs: asString(data.descMs),
        descEn: asString(data.descEn),
        categoryId: asString(data.categoryId),
        price: asNumber(data.price),
        priceIsFrom: asBoolean(data.priceIsFrom, true),
        images: Array.isArray(data.images)
          ? data.images
              .map((image: unknown) => {
                if (!image || typeof image !== "object") return null;
                const record = image as Record<string, unknown>;
                const url = asString(record.url);
                if (!url) return null;
                return {
                  url,
                  publicId: asString(record.publicId) || undefined,
                  alt: asString(record.alt) || undefined,
                };
              })
              .filter(Boolean)
          : [],
        tags: asStringArray(data.tags),
        featured: asBoolean(data.featured),
        active: asBoolean(data.active, true),
        sortOrder: asNumber(data.sortOrder, 999),
        createdAt: asIso(data.createdAt),
        updatedAt: asIso(data.updatedAt),
      } as Product;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder || a.nameMs.localeCompare(b.nameMs));
}

export async function getProductById(id: string): Promise<Product | null> {
  const snapshot = await getDoc(doc(getClientDb(), "products", id));
  if (!snapshot.exists()) return null;
  const all = await listAllProducts();
  return all.find((product) => product.id === id) ?? null;
}

export async function createProduct(draft: ProductDraft): Promise<string> {
  const reference = await addDoc(collection(getClientDb(), "products"), {
    ...draft,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return reference.id;
}

export async function updateProduct(
  id: string,
  draft: ProductDraft,
): Promise<void> {
  await updateDoc(doc(getClientDb(), "products", id), {
    ...draft,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProduct(id: string): Promise<void> {
  await deleteDoc(doc(getClientDb(), "products", id));
}

export async function setProductActive(
  id: string,
  active: boolean,
): Promise<void> {
  await updateDoc(doc(getClientDb(), "products", id), {
    active,
    updatedAt: serverTimestamp(),
  });
}

export async function listCategories(): Promise<Category[]> {
  const snapshot = await getDocs(collection(getClientDb(), "categories"));
  return snapshot.docs
    .map((item) => {
      const data = item.data();
      return {
        id: item.id,
        nameMs: asString(data.nameMs),
        nameEn: asString(data.nameEn),
        slug: asString(data.slug, item.id),
        sortOrder: asNumber(data.sortOrder, 999),
      };
    })
    .sort((a, b) => a.sortOrder - b.sortOrder || a.nameMs.localeCompare(b.nameMs));
}

export async function createCategory(draft: CategoryDraft): Promise<string> {
  const reference = await addDoc(collection(getClientDb(), "categories"), draft);
  return reference.id;
}

export async function updateCategory(
  id: string,
  draft: CategoryDraft,
): Promise<void> {
  await updateDoc(doc(getClientDb(), "categories", id), draft);
}

export async function deleteCategory(id: string): Promise<void> {
  await deleteDoc(doc(getClientDb(), "categories", id));
}

export async function getAdminSettings(): Promise<SiteSettings | null> {
  const snapshot = await getDoc(doc(getClientDb(), "settings", "site"));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  return {
    shopName: asString(data.shopName),
    taglineMs: asString(data.taglineMs),
    taglineEn: asString(data.taglineEn),
    aboutMs: asString(data.aboutMs),
    aboutEn: asString(data.aboutEn),
    whatsapp: asString(data.whatsapp),
    instagram: asString(data.instagram),
    tiktok: asString(data.tiktok),
    email: asString(data.email),
    address: asString(data.address),
    mapUrl: asString(data.mapUrl),
    hoursMs: asString(data.hoursMs),
    hoursEn: asString(data.hoursEn),
    announcementMs: asString(data.announcementMs),
    announcementEn: asString(data.announcementEn),
  };
}

export async function saveAdminSettings(values: SiteSettings): Promise<void> {
  await setDoc(doc(getClientDb(), "settings", "site"), values, { merge: true });
}

export async function revalidateCatalog(tags: string[] = ["catalog", "settings"]) {
  const currentUser = getClientAuth().currentUser;
  if (!currentUser) return;
  const token = await currentUser.getIdToken();
  await fetch("/api/revalidate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ tags }),
  }).catch(() => undefined);
}

export type SeedResult = {
  categories: number;
  products: number;
  settings: boolean;
};

export async function seedDemoData(): Promise<SeedResult> {
  const existingCategories = await listCategories();
  const categoryIds = new Map(
    existingCategories.map((category) => [category.slug, category.id]),
  );
  let categoriesCreated = 0;

  for (const category of sampleCategories) {
    if (categoryIds.has(category.slug)) continue;
    const id = await createCategory({
      nameMs: category.nameMs,
      nameEn: category.nameEn,
      slug: category.slug,
      sortOrder: category.sortOrder,
    });
    categoryIds.set(category.slug, id);
    categoriesCreated += 1;
  }

  const existingProducts = await listAllProducts();
  const productSlugs = new Set(existingProducts.map((product) => product.slug));
  let productsCreated = 0;

  for (const product of sampleProducts) {
    if (productSlugs.has(product.slug)) continue;
    const sampleCategory = sampleCategories.find(
      (category) => category.id === product.categoryId,
    );
    const categoryId =
      categoryIds.get(sampleCategory?.slug ?? product.categoryId) ??
      existingCategories[0]?.id;
    if (!categoryId) continue;

    await createProduct({
      slug: product.slug,
      nameMs: product.nameMs,
      nameEn: product.nameEn,
      descMs: product.descMs,
      descEn: product.descEn,
      categoryId,
      price: product.price,
      priceIsFrom: product.priceIsFrom,
      images: product.images,
      tags: product.tags,
      featured: product.featured,
      active: product.active,
      sortOrder: product.sortOrder,
    });
    productsCreated += 1;
  }

  let settingsCreated = false;
  const existingSettings = await getAdminSettings();
  if (!existingSettings) {
    await saveAdminSettings(sampleSettings);
    settingsCreated = true;
  }

  return {
    categories: categoriesCreated,
    products: productsCreated,
    settings: settingsCreated,
  };
}
