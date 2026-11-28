"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { AdminField } from "@/components/admin/admin-field";
import {
  createCategory,
  deleteCategory,
  listAllProducts,
  listCategories,
  revalidateCatalog,
  updateCategory,
  type CategoryDraft,
} from "@/lib/admin-store";
import type { Category, Product } from "@/lib/types";
import { slugify } from "@/lib/utils";

const emptyDraft: CategoryDraft = {
  nameMs: "",
  nameEn: "",
  slug: "",
  sortOrder: 0,
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [draft, setDraft] = useState<CategoryDraft>(emptyDraft);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [nextCategories, nextProducts] = await Promise.all([
        listCategories(),
        listAllProducts(),
      ]);
      setCategories(nextCategories);
      setProducts(nextProducts);
    } catch {
      setError("Tidak dapat memuatkan kategori.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.all([listCategories(), listAllProducts()])
      .then(([nextCategories, nextProducts]) => {
        if (cancelled) return;
        setCategories(nextCategories);
        setProducts(nextProducts);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Tidak dapat memuatkan kategori.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const product of products) {
      map.set(product.categoryId, (map.get(product.categoryId) ?? 0) + 1);
    }
    return map;
  }, [products]);

  function resetForm() {
    setDraft(emptyDraft);
    setEditingId("");
    setError("");
  }

  function startEdit(category: Category) {
    setEditingId(category.id);
    setDraft({
      nameMs: category.nameMs,
      nameEn: category.nameEn,
      slug: category.slug,
      sortOrder: category.sortOrder,
    });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.nameMs.trim()) {
      setError("Nama kategori (Bahasa Melayu) diperlukan.");
      return;
    }

    const payload: CategoryDraft = {
      nameMs: draft.nameMs.trim(),
      nameEn: draft.nameEn.trim(),
      slug: slugify(draft.slug || draft.nameMs),
      sortOrder: Number(draft.sortOrder) || 0,
    };

    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await updateCategory(editingId, payload);
      } else {
        await createCategory(payload);
      }
      await revalidateCatalog(["catalog"]);
      resetForm();
      await load();
    } catch {
      setError("Tidak dapat menyimpan kategori.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(category: Category) {
    const count = counts.get(category.id) ?? 0;
    if (
      !window.confirm(
        `Padam kategori "${category.nameMs}"?${
          count > 0
            ? ` ${count} produk menggunakan kategori ini dan perlu dikemas kini secara manual.`
            : ""
        }`,
      )
    ) {
      return;
    }

    try {
      await deleteCategory(category.id);
      if (editingId === category.id) resetForm();
      await revalidateCatalog(["catalog"]);
      await load();
    } catch {
      setError("Tidak dapat memadam kategori.");
    }
  }

  return (
    <div>
      <div>
        <p className="eyebrow">Katalog</p>
        <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">Kategori</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Kategori digunakan untuk menapis koleksi di laman awam.
        </p>
      </div>

      {error && (
        <p className="mt-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[20rem_1fr]">
        <form onSubmit={handleSubmit} className="card h-fit p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-batik-950">
              {editingId ? "Sunting kategori" : "Kategori baharu"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft"
                aria-label="Batal sunting"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="mt-4 space-y-3">
            <AdminField label="Nama (Bahasa Melayu)">
              <input
                value={draft.nameMs}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    nameMs: event.target.value,
                    slug: editingId
                      ? current.slug
                      : slugify(event.target.value),
                  }))
                }
                className="field"
                placeholder="Baju Kurung"
                required
              />
            </AdminField>
            <AdminField label="Nama (English)" hint="Pilihan">
              <input
                value={draft.nameEn}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    nameEn: event.target.value,
                  }))
                }
                className="field"
                placeholder="Baju Kurung"
              />
            </AdminField>
            <AdminField label="Slug URL" hint={`/${draft.slug || "slug"}`}>
              <input
                value={draft.slug}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    slug: slugify(event.target.value),
                  }))
                }
                className="field font-mono text-xs"
                placeholder="baju-kurung"
              />
            </AdminField>
            <AdminField label="Susunan">
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    sortOrder: Number(event.target.value),
                  }))
                }
                className="field"
              />
            </AdminField>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary mt-4 w-full disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <Save className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {editingId ? "Simpan perubahan" : "Tambah kategori"}
          </button>
        </form>

        <div className="card overflow-hidden">
          <div className="border-b border-line px-5 py-4">
            <h2 className="font-display text-xl text-batik-950">
              Senarai kategori
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-14 text-sm text-ink-soft">
              <Loader2 className="h-4 w-4 animate-spin" />
              Memuatkan...
            </div>
          ) : categories.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="font-display text-2xl text-batik-950">
                Belum ada kategori
              </p>
              <p className="mt-2 text-xs text-ink-soft">
                Tambah kategori pertama di sebelah kiri.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-line">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-batik-950">
                        {category.nameMs}
                      </p>
                      <span className="text-[0.62rem] text-ink-soft">
                        {counts.get(category.id) ?? 0} produk
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[0.66rem] text-ink-soft">
                      {category.nameEn || category.nameMs} · /{category.slug} ·
                      susunan {category.sortOrder}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(category)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-batik-700 hover:border-gold"
                      aria-label={`Sunting ${category.nameMs}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void remove(category)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-red-600 hover:border-red-300 hover:bg-red-50"
                      aria-label={`Padam ${category.nameMs}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
