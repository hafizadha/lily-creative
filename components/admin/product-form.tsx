"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import { AdminField } from "@/components/admin/admin-field";
import { ImageUploader } from "@/components/admin/image-uploader";
import {
  createProduct,
  deleteProduct,
  getProductById,
  listCategories,
  revalidateCatalog,
  updateProduct,
  type ProductDraft,
} from "@/lib/admin-store";
import { deleteCloudinaryImage } from "@/lib/cloudinary-client";
import { getClientAuth } from "@/lib/firebase/client";
import type { Category } from "@/lib/types";
import { slugify } from "@/lib/utils";

const emptyDraft: ProductDraft = {
  slug: "",
  nameMs: "",
  nameEn: "",
  descMs: "",
  descEn: "",
  categoryId: "",
  price: 0,
  priceIsFrom: true,
  images: [],
  tags: [],
  featured: false,
  active: true,
  sortOrder: 0,
};

export function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter();
  const isEditing = Boolean(productId);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [tagsText, setTagsText] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const nextCategories = await listCategories();
        if (cancelled) return;
        setCategories(nextCategories);

        if (productId) {
          const product = await getProductById(productId);
          if (cancelled) return;
          if (!product) {
            setMissing(true);
            return;
          }
          setDraft({
            slug: product.slug,
            nameMs: product.nameMs,
            nameEn: product.nameEn,
            descMs: product.descMs,
            descEn: product.descEn,
            categoryId: product.categoryId,
            price: product.price,
            priceIsFrom: product.priceIsFrom,
            images: product.images,
            tags: product.tags,
            featured: product.featured,
            active: product.active,
            sortOrder: product.sortOrder,
          });
          setTagsText(product.tags.join(", "));
        } else if (nextCategories.length > 0) {
          setDraft((current) => ({
            ...current,
            categoryId: current.categoryId || nextCategories[0].id,
          }));
        }
      } catch (loadError) {
        console.error(loadError);
        if (!cancelled) {
          setError("Tidak dapat memuatkan data produk.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  function update<K extends keyof ProductDraft>(key: K, value: ProductDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function updateName(value: string) {
    setDraft((current) => ({
      ...current,
      nameMs: value,
      slug:
        !productId && !slugTouched ? slugify(value) : current.slug,
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!draft.nameMs.trim()) {
      setError("Nama produk (Bahasa Melayu) diperlukan.");
      return;
    }
    if (!draft.categoryId) {
      setError("Pilih kategori produk.");
      return;
    }
    if (!draft.price || draft.price <= 0) {
      setError("Masukkan harga yang sah.");
      return;
    }
    if (draft.images.length === 0) {
      setError("Tambah sekurang-kurangnya satu gambar.");
      return;
    }

    const nameMs = draft.nameMs.trim();
    const descMs = draft.descMs.trim();

    const payload: ProductDraft = {
      ...draft,
      nameMs,
      nameEn: draft.nameEn.trim() || nameMs,
      slug: slugify(draft.slug || draft.nameMs),
      descMs,
      descEn: draft.descEn.trim() || descMs,
      tags: tagsText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      price: Number(draft.price),
      sortOrder: Number(draft.sortOrder) || 0,
    };

    setSaving(true);
    try {
      if (productId) {
        await updateProduct(productId, payload);
      } else {
        await createProduct(payload);
      }
      await revalidateCatalog();
      router.push("/admin");
      router.refresh();
    } catch (saveError) {
      console.error(saveError);
      setError(
        "Tidak dapat menyimpan produk. Semak peraturan Firestore dan cuba lagi.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!productId) return;
    const confirmation = window.confirm(
      "Padam produk ini? Tindakan ini tidak boleh dibatalkan.",
    );
    if (!confirmation) return;

    setDeleting(true);
    try {
      await deleteProduct(productId);
      await revalidateCatalog();

      const imagesToDelete = draft.images;
      const currentUser = getClientAuth().currentUser;
      const token = currentUser ? await currentUser.getIdToken() : "";
      for (const image of imagesToDelete) {
        if (image.publicId && token) {
          await deleteCloudinaryImage(image.publicId, token);
        }
      }

      router.push("/admin");
      router.refresh();
    } catch (deleteError) {
      console.error(deleteError);
      setError("Tidak dapat memadam produk.");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-sm text-ink-soft">
        <Loader2 className="h-4 w-4 animate-spin" />
        Memuatkan produk...
      </div>
    );
  }

  if (missing) {
    return (
      <div className="rounded-xl border border-line bg-cream px-6 py-16 text-center">
        <p className="font-display text-2xl text-batik-950">
          Produk tidak ditemui
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Produk ini mungkin telah dipadam.
        </p>
        <Link href="/admin" className="btn btn-primary mt-5">
          <ArrowLeft className="h-4 w-4" />
          Kembali
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-soft hover:text-batik-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Senarai produk
          </Link>
          <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
            {isEditing ? "Sunting produk" : "Produk baharu"}
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            {isEditing
              ? "Kemas kini butiran, gambar, dan status paparan."
              : "Tambah helaian baharu ke koleksi studio."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isEditing && draft.slug && (
            <Link
              href={`/ms/katalog/${draft.slug}`}
              target="_blank"
              className="btn btn-outline !min-h-10 !px-4 !text-[0.72rem]"
            >
              <ExternalLink className="h-4 w-4" />
              Lihat
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary !min-h-10 !px-4 !text-[0.72rem] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}

      {categories.length === 0 && (
        <p className="mt-5 rounded-md border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-batik-900">
          Tiada kategori lagi.{" "}
          <Link href="/admin/kategori" className="font-semibold underline">
            Tambah kategori
          </Link>{" "}
          sebelum menyimpan produk.
        </p>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_19rem]">
        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="font-display text-xl text-batik-950">
              Maklumat asas
            </h2>
            <p className="mt-1 text-[0.7rem] text-ink-soft">
              Isi nama dan penerangan sekali sahaja. Terjemahan Inggeris
              pilihan dan tersembunyi secara lalai.
            </p>
            <AdminField label="Nama produk" className="mt-4">
              <input
                value={draft.nameMs}
                onChange={(event) => updateName(event.target.value)}
                className="field"
                placeholder="Baju Kurung Sulam"
                required
              />
            </AdminField>

            <AdminField
              label="Slug URL"
              className="mt-4"
              hint={`/${draft.slug || "slug-produk"}`}
            >
              <input
                value={draft.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  update("slug", slugify(event.target.value));
                }}
                className="field font-mono text-xs"
                placeholder="baju-kurung-sulam"
              />
            </AdminField>

            <AdminField label="Penerangan" className="mt-4">
              <textarea
                value={draft.descMs}
                onChange={(event) => update("descMs", event.target.value)}
                className="field min-h-32 resize-y"
                rows={5}
                placeholder="Ceritakan potongan, kain, dan butiran..."
              />
            </AdminField>

            <details className="mt-4 rounded-lg border border-line bg-cream-soft/60 px-4 py-3">
              <summary className="cursor-pointer text-xs font-semibold text-batik-900">
                Terjemahan Bahasa Inggeris (pilihan)
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <AdminField label="Nama (English)">
                  <input
                    value={draft.nameEn}
                    onChange={(event) => update("nameEn", event.target.value)}
                    className="field"
                  />
                </AdminField>
                <AdminField label="Penerangan (English)">
                  <textarea
                    value={draft.descEn}
                    onChange={(event) => update("descEn", event.target.value)}
                    className="field min-h-32 resize-y"
                    rows={5}
                  />
                </AdminField>
              </div>
            </details>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-xl text-batik-950">
              Harga & kategori
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <AdminField label="Kategori">
                <select
                  value={draft.categoryId}
                  onChange={(event) => update("categoryId", event.target.value)}
                  className="field"
                  required
                >
                  <option value="">Pilih kategori</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.nameMs}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Harga (RM)">
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={draft.price || ""}
                  onChange={(event) =>
                    update("price", Number(event.target.value))
                  }
                  className="field"
                  placeholder="320"
                  required
                />
              </AdminField>
            </div>

            <label className="mt-4 flex items-start gap-3 rounded-lg border border-line bg-cream-soft px-3 py-3">
              <input
                type="checkbox"
                checked={draft.priceIsFrom}
                onChange={(event) =>
                  update("priceIsFrom", event.target.checked)
                }
                className="mt-0.5 h-4 w-4 accent-batik-900"
              />
              <span>
                <span className="block text-xs font-semibold text-batik-900">
                  Papar sebagai &quot;harga bermula dari&quot;
                </span>
                <span className="mt-0.5 block text-[0.68rem] leading-5 text-ink-soft">
                  Sesuai apabila harga akhir bergantung pada kain dan sulaman.
                </span>
              </span>
            </label>

            <AdminField
              label="Label / tag"
              className="mt-4"
              hint="Pisahkan dengan koma, contoh: kebaya, majlis, batik"
            >
              <input
                value={tagsText}
                onChange={(event) => setTagsText(event.target.value)}
                className="field"
                placeholder="kebaya, majlis, batik"
              />
            </AdminField>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-xl text-batik-950">Gambar</h2>
            <p className="mt-1 text-[0.7rem] text-ink-soft">
              Susunan gambar pertama akan digunakan sebagai gambar utama.
            </p>
            <div className="mt-4">
              <ImageUploader
                images={draft.images}
                productName={draft.nameMs}
                onChange={(images) => update("images", images)}
              />
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="card p-5">
            <h2 className="font-display text-xl text-batik-950">Paparan</h2>
            <div className="mt-4 space-y-3">
              <label className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5">
                <span className="text-xs font-medium text-batik-900">
                  Aktif di laman
                </span>
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(event) => update("active", event.target.checked)}
                  className="h-4 w-4 accent-batik-900"
                />
              </label>
              <label className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5">
                <span className="text-xs font-medium text-batik-900">
                  Pilihan studio
                </span>
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(event) =>
                    update("featured", event.target.checked)
                  }
                  className="h-4 w-4 accent-batik-900"
                />
              </label>
              <AdminField label="Susunan" hint="Nombor kecil dipaparkan dahulu.">
                <input
                  type="number"
                  value={draft.sortOrder}
                  onChange={(event) =>
                    update("sortOrder", Number(event.target.value))
                  }
                  className="field"
                />
              </AdminField>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-lg text-batik-950">Pratonton</h2>
            <p className="mt-1 text-[0.7rem] leading-5 text-ink-soft">
              Perubahan hanya kelihatan di laman selepas disimpan.
            </p>
            {isEditing && draft.slug ? (
              <Link
                href={`/ms/katalog/${draft.slug}`}
                target="_blank"
                className="btn btn-outline mt-3 w-full !min-h-10 !text-[0.7rem]"
              >
                <ExternalLink className="h-4 w-4" />
                Buka halaman produk
              </Link>
            ) : (
              <p className="mt-3 text-[0.68rem] text-ink-soft/70">
                Simpan produk untuk melihat pautannya.
              </p>
            )}
          </section>

          {isEditing && (
            <section className="rounded-lg border border-red-200 bg-red-50/50 p-5">
              <h2 className="font-display text-lg text-red-800">
                Zon berbahaya
              </h2>
              <p className="mt-1 text-[0.7rem] leading-5 text-red-700/80">
                Memadam produk juga akan membuang gambar Cloudinary yang
                dikaitkan.
              </p>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={deleting}
                className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-red-200 bg-cream px-4 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-red-700 hover:bg-red-100 disabled:opacity-60"
              >
                {deleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                Padam produk
              </button>
            </section>
          )}
        </aside>
      </div>

      <div className="mt-6 flex justify-end border-t border-line pt-5">
        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Menyimpan..." : "Simpan produk"}
        </button>
      </div>
    </form>
  );
}
