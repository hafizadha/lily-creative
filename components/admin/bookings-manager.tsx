"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  Trash2,
  User,
  X,
} from "lucide-react";
import { AdminField } from "@/components/admin/admin-field";
import {
  createSlot,
  deleteBooking,
  deleteSlot,
  listAdminBookings,
  setBookingStatus,
  setSlotActive,
} from "@/lib/bookings-client";
import type {
  AdminBookingsData,
  Booking,
  BookingSlot,
  BookingStatus,
} from "@/lib/types";
import {
  formatSlotDate,
  formatSlotTime,
  todayInMalaysia,
  whatsappLink,
} from "@/lib/utils";

type SlotDraft = {
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  noteMs: string;
  noteEn: string;
};

const emptyData: AdminBookingsData = { slots: [], bookings: [] };

function newDraft(): SlotDraft {
  return {
    date: todayInMalaysia(),
    startTime: "10:00",
    endTime: "12:00",
    capacity: 1,
    noteMs: "",
    noteEn: "",
  };
}

const statusLabel: Record<BookingStatus, string> = {
  pending: "Menunggu",
  approved: "Disahkan",
  rejected: "Ditolak",
};

const statusStyle: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  approved: "bg-emerald-50 text-emerald-800 border-emerald-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

export function BookingsManager() {
  const [data, setData] = useState<AdminBookingsData>(emptyData);
  const [draft, setDraft] = useState<SlotDraft>(newDraft);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      setData(await listAdminBookings());
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Tidak dapat memuatkan tempahan.",
      );
    } finally {
      if (showSpinner) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    listAdminBookings()
      .then((nextData) => {
        if (!cancelled) setData(nextData);
      })
      .catch((loadError: unknown) => {
        if (cancelled) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Tidak dapat memuatkan tempahan.",
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const pending = useMemo(
    () => data.bookings.filter((booking) => booking.status === "pending"),
    [data.bookings],
  );

  function updateDraft<K extends keyof SlotDraft>(key: K, value: SlotDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function handleCreateSlot(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!draft.date) {
      setError("Sila pilih tarikh slot.");
      return;
    }
    if (draft.date < todayInMalaysia()) {
      setError("Tarikh slot tidak boleh pada masa lalu.");
      return;
    }
    if (draft.endTime <= draft.startTime) {
      setError("Masa tamat mesti selepas masa mula.");
      return;
    }
    if (draft.capacity < 1 || draft.capacity > 20) {
      setError("Kapasiti mesti antara 1 hingga 20.");
      return;
    }

    setSaving(true);
    try {
      await createSlot({
        date: draft.date,
        startTime: draft.startTime,
        endTime: draft.endTime,
        capacity: Number(draft.capacity),
        noteMs: draft.noteMs.trim(),
        noteEn: draft.noteEn.trim(),
      });
      setDraft((current) => ({
        ...newDraft(),
        date: current.date,
        startTime: current.startTime,
        endTime: current.endTime,
        capacity: current.capacity,
      }));
      setNotice("Slot temujanji ditambah.");
      await load();
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Slot tidak dapat ditambah.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function runAction(id: string, action: () => Promise<void>) {
    setBusyId(id);
    setError("");
    setNotice("");
    try {
      await action();
      await load();
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : "Tindakan tidak dapat dilakukan.",
      );
    } finally {
      setBusyId("");
    }
  }

  async function toggleSlot(slot: BookingSlot) {
    await runAction(slot.id, async () => {
      await setSlotActive(slot.id, !slot.active);
      setNotice(slot.active ? "Slot disembunyikan." : "Slot diaktifkan.");
    });
  }

  async function removeSlot(slot: BookingSlot) {
    if (
      !window.confirm(
        `Padam slot ${formatSlotDate(slot.date, "ms")} ${slot.startTime}–${slot.endTime}? Slot yang mempunyai tempahan tidak boleh dipadam.`,
      )
    ) {
      return;
    }
    await runAction(slot.id, async () => {
      await deleteSlot(slot.id);
      setNotice("Slot dipadam.");
    });
  }

  async function updateStatus(
    booking: Booking,
    status: Exclude<BookingStatus, "pending">,
  ) {
    if (
      status === "rejected" &&
      !window.confirm(`Tolak permohonan ${booking.name}?`)
    ) {
      return;
    }
    await runAction(booking.id, async () => {
      await setBookingStatus(booking.id, status);
      setNotice(
        status === "approved"
          ? "Tempahan disahkan. Hantar butiran melalui WhatsApp kepada pelanggan."
          : "Tempahan ditolak.",
      );
    });
  }

  async function removeBooking(booking: Booking) {
    if (!window.confirm(`Padam rekod tempahan ${booking.name}?`)) return;
    await runAction(booking.id, async () => {
      await deleteBooking(booking.id);
      setNotice("Rekod tempahan dipadam.");
    });
  }

  function customerLink(booking: Booking) {
    const confirmed = booking.status === "approved";
    const message = confirmed
      ? `Salam ${booking.name}, tempahan sesi ukur anda pada ${formatSlotDate(booking.slotDate, "ms")}, ${formatSlotTime(booking.slotStart, "ms")}–${formatSlotTime(booking.slotEnd, "ms")} telah disahkan. Jumpa anda nanti!`
      : `Salam ${booking.name}, kami telah menerima permohonan tempahan anda pada ${formatSlotDate(booking.slotDate, "ms")}, ${formatSlotTime(booking.slotStart, "ms")}–${formatSlotTime(booking.slotEnd, "ms")}. Kami akan mengesahkannya tidak lama lagi.`;
    return whatsappLink(booking.phone, message);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-sm text-ink-soft">
        <Loader2 className="h-4 w-4 animate-spin" />
        Memuatkan tempahan...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Temujanji</p>
          <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">Tempahan</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Tetapkan slot sesi ukur, sahkan permohonan, dan hubungi pelanggan
            melalui WhatsApp.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load(true)}
          className="btn btn-outline !min-h-10 !px-4 !text-[0.72rem]"
        >
          <RefreshCw className="h-4 w-4" />
          Muat semula
        </button>
      </div>

      {error && (
        <p className="rounded-md border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p className="rounded-md border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          {notice}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="card p-4">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Menunggu
          </p>
          <p className="mt-1 font-display text-2xl text-amber-700">
            {pending.length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Disahkan
          </p>
          <p className="mt-1 font-display text-2xl text-emerald-700">
            {data.bookings.filter((booking) => booking.status === "approved").length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Slot aktif
          </p>
          <p className="mt-1 font-display text-2xl text-batik-900">
            {data.slots.filter((slot) => slot.active).length}
          </p>
        </div>
      </div>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-gold" />
          <h2 className="font-display text-xl text-batik-950">
            Tambah slot temujanji
          </h2>
        </div>
        <form onSubmit={handleCreateSlot} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminField label="Tarikh">
              <input
                type="date"
                value={draft.date}
                min={todayInMalaysia()}
                onChange={(event) => updateDraft("date", event.target.value)}
                className="field"
                required
              />
            </AdminField>
            <AdminField label="Masa mula">
              <input
                type="time"
                value={draft.startTime}
                onChange={(event) => updateDraft("startTime", event.target.value)}
                className="field"
                required
              />
            </AdminField>
            <AdminField label="Masa tamat">
              <input
                type="time"
                value={draft.endTime}
                onChange={(event) => updateDraft("endTime", event.target.value)}
                className="field"
                required
              />
            </AdminField>
            <AdminField label="Kapasiti" hint="1–20">
              <input
                type="number"
                min={1}
                max={20}
                value={draft.capacity}
                onChange={(event) =>
                  updateDraft("capacity", Number(event.target.value))
                }
                className="field"
                required
              />
            </AdminField>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <AdminField label="Nota studio (Bahasa Melayu)" hint="Pilihan">
              <input
                value={draft.noteMs}
                onChange={(event) => updateDraft("noteMs", event.target.value)}
                className="field"
                placeholder="Contoh: Sesi ukur di studio"
                maxLength={160}
              />
            </AdminField>
            <AdminField label="Nota studio (English)" hint="Pilihan">
              <input
                value={draft.noteEn}
                onChange={(event) => updateDraft("noteEn", event.target.value)}
                className="field"
                placeholder="Example: Fitting at the studio"
                maxLength={160}
              />
            </AdminField>
          </div>
          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary !min-h-10 !px-4 !text-[0.72rem] disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {saving ? "Menyimpan..." : "Tambah slot"}
            </button>
          </div>
        </form>
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-gold" />
          <h2 className="font-display text-xl text-batik-950">Slot temujanji</h2>
        </div>

        {data.slots.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-sm text-ink-soft">
            Belum ada slot. Tambah slot pertama di atas.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {data.slots.map((slot) => {
              const remaining = Math.max(0, slot.capacity - slot.booked);
              const busy = busyId === slot.id;
              return (
                <article
                  key={slot.id}
                  className={`rounded-lg border p-4 ${
                    slot.active
                      ? "border-line bg-cream-soft/50"
                      : "border-line/60 bg-cream-deep/40 opacity-70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-batik-950">
                        {formatSlotDate(slot.date, "ms")}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink-soft">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        {formatSlotTime(slot.startTime, "ms")} –{" "}
                        {formatSlotTime(slot.endTime, "ms")}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] ${
                        slot.active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-line bg-cream text-ink-soft"
                      }`}
                    >
                      {slot.active ? "Aktif" : "Tersembunyi"}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-ink-soft">
                    {slot.booked}/{slot.capacity} ditempah · {remaining} tempat
                    tinggal
                  </p>
                  {slot.noteMs && (
                    <p className="mt-1 text-xs leading-5 text-ink-soft">
                      {slot.noteMs}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void toggleSlot(slot)}
                      disabled={busy}
                      className="btn btn-outline !min-h-8 !px-3 !text-[0.65rem] disabled:opacity-50"
                    >
                      {busy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : slot.active ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      {slot.active ? "Sembunyikan" : "Aktifkan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeSlot(slot)}
                      disabled={busy}
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-red-200 px-3 text-[0.65rem] font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Padam
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gold" />
            <h2 className="font-display text-xl text-batik-950">
              Permohonan tempahan
            </h2>
          </div>
          {pending.length > 0 && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-amber-800">
              {pending.length} menunggu
            </span>
          )}
        </div>

        {data.bookings.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-line px-4 py-8 text-center text-sm text-ink-soft">
            Belum ada permohonan tempahan.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {data.bookings.map((booking) => {
              const busy = busyId === booking.id;
              return (
                <article
                  key={booking.id}
                  className="rounded-lg border border-line p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-batik-950">
                          {booking.name}
                        </p>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] ${statusStyle[booking.status]}`}
                        >
                          {statusLabel[booking.status]}
                        </span>
                      </div>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-soft">
                        <Phone className="h-3.5 w-3.5 text-gold" />
                        {booking.phone}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-soft">
                        <CalendarDays className="h-3.5 w-3.5 text-gold" />
                        {formatSlotDate(booking.slotDate, "ms")} ·{" "}
                        {formatSlotTime(booking.slotStart, "ms")} –{" "}
                        {formatSlotTime(booking.slotEnd, "ms")}
                      </p>
                      {booking.note && (
                        <p className="mt-2 rounded-md bg-cream-soft px-3 py-2 text-xs leading-5 text-ink-soft">
                          {booking.note}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {booking.status !== "approved" && (
                        <button
                          type="button"
                          onClick={() => void updateStatus(booking, "approved")}
                          disabled={busy}
                          className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-emerald-600 px-3 text-[0.65rem] font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {busy ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Check className="h-3.5 w-3.5" />
                          )}
                          Sahkan
                        </button>
                      )}
                      {booking.status !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => void updateStatus(booking, "rejected")}
                          disabled={busy}
                          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-red-200 px-3 text-[0.65rem] font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          Tolak
                        </button>
                      )}
                      <a
                        href={customerLink(booking)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line px-3 text-[0.65rem] font-semibold text-batik-800 transition-colors hover:border-gold"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => void removeBooking(booking)}
                        disabled={busy}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-red-200 hover:text-red-600 disabled:opacity-50"
                        aria-label="Padam tempahan"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
