/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Plus, Trash2 } from "lucide-react";
import { getClientAuth } from "@/lib/firebase/client";
import { uploadProductImage } from "@/lib/cloudinary-client";
import type { ProductImage } from "@/lib/types";

type Props = {
  images: ProductImage[];
  productName: string;
  onChange: (images: ProductImage[]) => void;
};

export function ImageUploader({ images, productName, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    setUploading(true);

    try {
      const currentUser = getClientAuth().currentUser;
      if (!currentUser) throw new Error("Sesi tamat. Sila log masuk semula.");
      const token = await currentUser.getIdToken();

      const uploaded: ProductImage[] = [];
      for (const file of Array.from(files)) {
        const result = await uploadProductImage(file, token);
        uploaded.push({
          url: result.url,
          publicId: result.publicId,
          alt: productName || "Produk",
        });
      }
      onChange([...images, ...uploaded]);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Muat naik imej gagal.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeImage(index: number) {
    onChange(images.filter((_, itemIndex) => itemIndex !== index));
  }

  function addUrl() {
    const trimmed = url.trim();
    if (!trimmed) return;

    try {
      const parsed = new URL(trimmed, window.location.origin);
      const isLocal = parsed.origin === window.location.origin;
      const isCloudinary = parsed.hostname === "res.cloudinary.com";
      if (!isLocal && !isCloudinary) {
        setError("Gunakan pautan Cloudinary atau fail tempatan sahaja.");
        return;
      }
    } catch {
      setError("URL gambar tidak sah.");
      return;
    }

    setError("");
    onChange([...images, { url: trimmed, alt: productName || "Produk" }]);
    setUrl("");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="btn btn-outline !min-h-10 !px-4 !text-[0.72rem]"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ImagePlus className="h-4 w-4" />
          )}
          {uploading ? "Memuat naik..." : "Muat naik foto"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(event) => void handleFiles(event.target.files)}
        />
        <span className="text-[0.68rem] text-ink-soft">
          JPG, PNG, WebP · maksimum 5 MB
        </span>
      </div>

      {error && (
        <p className="mt-2 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      )}

      <div className="mt-3 flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          className="field"
          placeholder="Atau tampal URL Cloudinary..."
        />
        <button
          type="button"
          onClick={addUrl}
          className="btn btn-outline shrink-0 !min-h-11 !px-3"
          aria-label="Tambah URL gambar"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {images.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={`${image.url}-${index}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-cream-deep"
            >
              <img
                src={image.url}
                alt={image.alt || productName || "Produk"}
                className="h-full w-full object-cover"
              />
              {index === 0 && (
                <span className="absolute left-2 top-2 rounded-full bg-cream/90 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-batik-800">
                  Utama
                </span>
              )}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-batik-950/80 text-cream opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                aria-label="Buang gambar"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-xs text-ink-soft">
          Belum ada gambar. Foto pertama akan menjadi gambar utama.
        </p>
      )}
    </div>
  );
}
