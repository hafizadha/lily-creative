/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Edit3,
  ExternalLink,
  Loader2,
  Package,
  Plus,
  Search,
  Star,
  Tags,
  Trash2,
} from "lucide-react";
import {
  deleteProduct,
  listAllProducts,
  listCategories,
  revalidateCatalog,
  seedDemoData,
  setProductActive,
} from "@/lib/admin-store";
import { deleteCloudinaryImage } from "@/lib/cloudinary-client";
import { getClientAuth } from "@/lib/firebase/client";
import type { Category, Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState("");
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([listAllProducts(), listCategories()])
      .then(([nextProducts, nextCategories]) => {
        if (cancelled) return;
        setProducts(nextProducts);
        setCategories(nextCategories);
      })
      .catch((loadError: unknown) => {
        console.error(loadError);
        if (cancelled) return;
        setError(
          "Tidak dapat memuatkan data. Semak peraturan Firestore dan sambungan.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      [
        product.nameMs,
        product.nameEn,
        product.slug,
        categoryMap.get(product.categoryId)?.nameMs ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [categoryMap, products, query]);

  const activeCount = products.filter((product) => product.active).length;
  const featuredCount = products.filter((product) => product.featured).length;


  async function importDemo() {
    if (
      !window.confirm(
        "Import kategori dan produk contoh? Anda boleh sunting atau padam semuanya selepas ini.",
      )
    ) {
      return;
    }

    setSeeding(true);
    setError("");
    setNotice("");
    try {
      const result = await seedDemoData();
      await revalidateCatalog(["catalog", "settings"]);
      const [nextProducts, nextCategories] = await Promise.all([
        listAllProducts(),
        listCategories(),
      ]);
      setProducts(nextProducts);
      setCategories(nextCategories);
      setNotice(
        `${result.categories} kategori dan ${result.products} produk contoh ditambah. Sila kemas kini butiran dan gambar.`,
      );
    } catch (importError) {
      console.error(importError);
      setError("Tidak dapat mengimport data contoh.");
    } finally {
      setSeeding(false);
    }
  }

  async function toggleActive(product: Product) {
    setBusyId(product.id);
    try {
      await setProductActive(product.id, !product.active);
      setProducts((current) =>
        current.map((item) =>
          item.id === product.id ? { ...item, active: !item.active } : item,
        ),
      );
      await revalidateCatalog();
    } catch {
      setError("Tidak dapat mengemas kini status produk.");
    } finally {
      setBusyId("");
    }
  }

  async function removeProduct(product: Product) {
    if (
      !window.confirm(
        `Padam "${product.nameMs}"? Tindakan ini tidak boleh dibatalkan.`,
      )
    ) {
      return;
    }
    setBusyId(product.id);
    try {
      const imagesToDelete = product.images;
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      await revalidateCatalog();

      const currentUser = getClientAuth().currentUser;
      const token = currentUser ? await currentUser.getIdToken() : "";
      for (const image of imagesToDelete) {
        if (image.publicId && token) {
          await deleteCloudinaryImage(image.publicId, token);
        }
      }
    } catch {
      setError("Tidak dapat memadam produk.");
    } finally {
      setBusyId("");
    }
  }

  function exportJson() {
    const blob = new Blob(
      [JSON.stringify({ products, categories }, null, 2)],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `katalog-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Pengurusan</p>
          <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">Ringkasan</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Urus koleksi, harga, dan status paparan katalog.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="btn btn-outline !min-h-10 !px-4 !text-[0.72rem]"
          >
            <Download className="h-4 w-4" />
            Eksport JSON
          </button>
          <Link
            href="/admin/produk/baru"
            className="btn btn-primary !min-h-10 !px-4 !text-[0.72rem]"
          >
            <Plus className="h-4 w-4" />
            Tambah produk
          </Link>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            label: "Jumlah produk",
            value: products.length,
            icon: Package,
          },
          {
            label: "Dipaparkan",
            value: activeCount,
            icon: ExternalLink,
          },
          {
            label: "Pilihan studio",
            value: featuredCount,
            icon: Star,
          },
          {
            label: "Kategori",
            value: categories.length,
            icon: Tags,
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-lg border border-line bg-cream p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-gold" />
              </div>
              <p className="mt-3 font-display text-3xl text-batik-950">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {error && (
        <p className="mt-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p className="mt-5 rounded-md border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          {notice}
        </p>
      )}

      {categories.length === 0 && !loading && (
        <div className="mt-5 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-batik-900">
          Belum ada kategori.{" "}
          <Link href="/admin/kategori" className="font-semibold underline">
            Tambah kategori dahulu
          </Link>{" "}
          sebelum menambah produk.
        </div>
      )}

      <div className="mt-8 rounded-xl border border-line bg-cream">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-xl text-batik-950">Senarai produk</h2>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Cari produk</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama atau slug..."
              className="field !min-h-10 !rounded-full !pl-10 !text-xs"
            />
          </label>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-soft">
            <Loader2 className="h-4 w-4 animate-spin" />
            Memuatkan produk...
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <p className="font-display text-2xl text-batik-950">
              {products.length === 0 ? "Belum ada produk" : "Tiada hasil"}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-ink-soft">
              {products.length === 0
                ? "Mulakan dengan menambah produk pertama anda. Gambar dan butiran boleh diubah bila-bila masa."
                : "Cuba kata kunci lain."}
            </p>
            {products.length === 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link href="/admin/produk/baru" className="btn btn-primary">
                  <Plus className="h-4 w-4" />
                  Tambah produk
                </Link>
                <button
                  type="button"
                  onClick={() => void importDemo()}
                  disabled={seeding}
                  className="btn btn-outline disabled:opacity-60"
                >
                  {seeding ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  {seeding ? "Mengimport..." : "Import koleksi contoh"}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="divide-y divide-line">
            {filtered.map((product) => {
              const image = product.images[0];
              const category = categoryMap.get(product.categoryId);
              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-cream-deep">
                      {image ? (
                        <img
                          src={image.url}
                          alt={product.nameMs}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="flex h-full items-center justify-center text-[0.55rem] text-ink-soft">
                          Tiada
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold text-batik-950">
                          {product.nameMs}
                        </p>
                        {product.featured && (
                          <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-gold">
                            Pilihan
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[0.68rem] text-ink-soft">
                        {category?.nameMs ?? "Tanpa kategori"} ·{" "}
                        {formatPrice(product.price, "ms")}
                        {product.priceIsFrom ? " (dari)" : ""}
                      </p>
                      <p className="mt-1 truncate font-mono text-[0.6rem] text-ink-soft/60">
                        /{product.slug}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => void toggleActive(product)}
                      disabled={busyId === product.id}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] ${
                        product.active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-line bg-cream-deep text-ink-soft"
                      }`}
                      aria-pressed={product.active}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          product.active ? "bg-emerald-600" : "bg-ink-soft/40"
                        }`}
                      />
                      {product.active ? "Aktif" : "Tidak aktif"}
                    </button>

                    <Link
                      href={`/admin/produk/${product.id}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-batik-700 hover:border-gold"
                      aria-label={`Sunting ${product.nameMs}`}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </Link>

                    {product.active && (
                      <Link
                        href={`/ms/katalog/${product.slug}`}
                        target="_blank"
                        className="hidden h-8 w-8 items-center justify-center rounded-full border border-line text-batik-700 hover:border-gold sm:flex"
                        aria-label="Lihat di laman"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => void removeProduct(product)}
                      disabled={busyId === product.id}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-red-600 hover:border-red-300 hover:bg-red-50"
                      aria-label={`Padam ${product.nameMs}`}
                    >
                      {busyId === product.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
