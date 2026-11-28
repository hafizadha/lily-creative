"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Save } from "lucide-react";
import { AdminField } from "@/components/admin/admin-field";
import {
  getAdminSettings,
  revalidateCatalog,
  saveAdminSettings,
} from "@/lib/admin-store";
import { sampleSettings } from "@/lib/sample-data";
import type { SiteSettings } from "@/lib/types";

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(sampleSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const stored = await getAdminSettings();
        if (!cancelled && stored) setSettings(stored);
      } catch {
        if (!cancelled) setError("Tidak dapat memuatkan tetapan.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  function update<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await saveAdminSettings(settings);
      await revalidateCatalog(["settings"]);
      setSaved(true);
    } catch {
      setError("Tidak dapat menyimpan tetapan.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-sm text-ink-soft">
        <Loader2 className="h-4 w-4 animate-spin" />
        Memuatkan tetapan...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Studio</p>
          <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">Tetapan</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Maklumat ini digunakan di seluruh laman dan butang WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/ms"
            target="_blank"
            className="btn btn-outline !min-h-10 !px-4 !text-[0.72rem]"
          >
            <ExternalLink className="h-4 w-4" />
            Lihat laman
          </Link>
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
            {saving ? "Menyimpan..." : "Simpan tetapan"}
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-5 rounded-md border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}
      {saved && (
        <p className="mt-5 rounded-md border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          Tetapan disimpan. Perubahan akan muncul di laman sebaik sahaja cache
          dikemas kini.
        </p>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-display text-xl text-batik-950">Identiti studio</h2>
          <div className="mt-4 space-y-4">
            <AdminField label="Nama studio">
              <input
                value={settings.shopName}
                onChange={(event) => update("shopName", event.target.value)}
                className="field"
                required
              />
            </AdminField>
            <AdminField label="Tagline (Bahasa Melayu)">
              <input
                value={settings.taglineMs}
                onChange={(event) => update("taglineMs", event.target.value)}
                className="field"
              />
            </AdminField>
            <AdminField label="Tagline (English)" hint="Pilihan">
              <input
                value={settings.taglineEn}
                onChange={(event) => update("taglineEn", event.target.value)}
                className="field"
              />
            </AdminField>
            <AdminField label="Tentang studio (Bahasa Melayu)">
              <textarea
                value={settings.aboutMs}
                onChange={(event) => update("aboutMs", event.target.value)}
                className="field min-h-28 resize-y"
                rows={5}
              />
            </AdminField>
            <AdminField label="Tentang studio (English)" hint="Pilihan">
              <textarea
                value={settings.aboutEn}
                onChange={(event) => update("aboutEn", event.target.value)}
                className="field min-h-28 resize-y"
                rows={5}
              />
            </AdminField>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-xl text-batik-950">Hubungan</h2>
          <div className="mt-4 space-y-4">
            <AdminField
              label="Nombor WhatsApp"
              hint="Format antarabangsa tanpa '+' contoh: 60123456789"
            >
              <input
                value={settings.whatsapp}
                onChange={(event) => update("whatsapp", event.target.value)}
                className="field font-mono text-xs"
                inputMode="tel"
                required
              />
            </AdminField>
            <AdminField label="Instagram" hint="Nama pengguna tanpa @">
              <input
                value={settings.instagram}
                onChange={(event) => update("instagram", event.target.value)}
                className="field"
                placeholder="lilycreative"
              />
            </AdminField>
            <AdminField label="TikTok" hint="Nama pengguna tanpa @">
              <input
                value={settings.tiktok}
                onChange={(event) => update("tiktok", event.target.value)}
                className="field"
                placeholder="lilycreative"
              />
            </AdminField>
            <AdminField label="E-mel">
              <input
                type="email"
                value={settings.email}
                onChange={(event) => update("email", event.target.value)}
                className="field"
                placeholder="hello@studio.my"
              />
            </AdminField>
            <AdminField label="Alamat">
              <input
                value={settings.address}
                onChange={(event) => update("address", event.target.value)}
                className="field"
                placeholder="Bandar, negeri"
              />
            </AdminField>
            <AdminField label="Pautan peta">
              <input
                type="url"
                value={settings.mapUrl}
                onChange={(event) => update("mapUrl", event.target.value)}
                className="field"
                placeholder="https://maps.google.com/..."
              />
            </AdminField>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-xl text-batik-950">Waktu operasi</h2>
          <div className="mt-4 space-y-4">
            <AdminField label="Waktu (Bahasa Melayu)">
              <input
                value={settings.hoursMs}
                onChange={(event) => update("hoursMs", event.target.value)}
                className="field"
                placeholder="Isnin - Sabtu, 9 pagi - 6 petang"
              />
            </AdminField>
            <AdminField label="Waktu (English)" hint="Pilihan">
              <input
                value={settings.hoursEn}
                onChange={(event) => update("hoursEn", event.target.value)}
                className="field"
                placeholder="Monday - Saturday, 9am - 6pm"
              />
            </AdminField>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-xl text-batik-950">
            Pengumuman laman
          </h2>
          <p className="mt-1 text-[0.7rem] text-ink-soft">
            Dipaparkan sebagai bar nipis di atas header. Biarkan kosong untuk
            menyembunyikannya.
          </p>
          <div className="mt-4 space-y-4">
            <AdminField label="Pengumuman (Bahasa Melayu)">
              <textarea
                value={settings.announcementMs}
                onChange={(event) =>
                  update("announcementMs", event.target.value)
                }
                className="field min-h-20 resize-y"
                rows={3}
              />
            </AdminField>
            <AdminField label="Pengumuman (English)" hint="Pilihan">
              <textarea
                value={settings.announcementEn}
                onChange={(event) =>
                  update("announcementEn", event.target.value)
                }
                className="field min-h-20 resize-y"
                rows={3}
              />
            </AdminField>
          </div>
        </section>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-[0.68rem] leading-5 text-ink-soft">
          Perubahan disimpan ke Firestore dan cache laman akan dikemas kini.
        </p>
        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary shrink-0 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </form>
  );
}
