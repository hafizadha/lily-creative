"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { submitBooking } from "@/lib/bookings-client";
import { localized, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { BookingSlot } from "@/lib/types";
import {
  formatSlotDate,
  formatSlotTime,
  whatsappLink,
} from "@/lib/utils";

type Props = {
  slots: BookingSlot[];
  locale: Locale;
  dict: Dictionary;
  whatsapp: string;
  shopName: string;
};

type Result = {
  id: string;
  slotDate: string;
  slotStart: string;
  slotEnd: string;
};

export function BookingForm({ slots, locale, dict, whatsapp, shopName }: Props) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(slots[0]?.id ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const labels = dict.booking;
  const selected = slots.find((slot) => slot.id === selectedId);

  const studioLink = whatsappLink(
    whatsapp,
    locale === "ms"
      ? `Salam ${shopName}, saya ingin bertanya tentang slot temujanji.`
      : `Hello ${shopName}, I would like to ask about appointment slots.`,
  );

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    if (!selectedId) {
      setError(labels.errorSlot);
      return;
    }
    if (name.trim().length < 2) {
      setError(labels.errorName);
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      setError(labels.errorPhone);
      return;
    }

    setSubmitting(true);
    try {
      const booking = await submitBooking({
        slotId: selectedId,
        name: name.trim(),
        phone: phone.trim(),
        note: note.trim(),
      });
      setResult({
        id: booking.id,
        slotDate: booking.slotDate,
        slotStart: booking.slotStart,
        slotEnd: booking.slotEnd,
      });
      setName("");
      setPhone("");
      setNote("");
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : labels.errorGeneric,
      );
    } finally {
      setSubmitting(false);
    }
  }

  function bookAnother() {
    setResult(null);
    setSelectedId(slots[0]?.id ?? "");
    setError("");
    router.refresh();
  }

  if (result) {
    return (
      <div className="card mx-auto max-w-xl p-7 text-center sm:p-9">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl leading-tight">{labels.successTitle}</h2>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {labels.successBody}
        </p>

        <dl className="mt-6 grid gap-2 rounded-lg border border-line bg-cream-soft/70 p-4 text-left text-xs">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-soft">{labels.summaryTitle}</dt>
            <dd className="font-semibold text-batik-900">
              {formatSlotDate(result.slotDate, locale)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-soft">{labels.selected}</dt>
            <dd className="font-semibold text-batik-900">
              {formatSlotTime(result.slotStart, locale)} –{" "}
              {formatSlotTime(result.slotEnd, locale)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-soft">{labels.successRef}</dt>
            <dd className="font-mono text-[0.68rem] font-semibold uppercase text-batik-900">
              {result.id.slice(-8).toUpperCase()}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <a
            href={studioLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircle className="h-4 w-4" />
            {labels.whatsappStudio}
          </a>
          <button type="button" onClick={bookAnother} className="btn btn-outline">
            {labels.bookAnother}
          </button>
        </div>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-7 text-center sm:p-9">
        <CalendarDays className="mx-auto h-8 w-8 text-gold" />
        <h2 className="mt-4 text-2xl leading-tight">{labels.noSlots}</h2>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {labels.noSlotsBody}
        </p>
        <a
          href={studioLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-6"
        >
          <MessageCircle className="h-4 w-4" />
          {labels.whatsappStudio}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-gold" />
          <h2 className="font-display text-xl text-batik-950">
            {labels.slotsTitle}
          </h2>
        </div>
        <p className="mt-2 text-xs leading-6 text-ink-soft">{labels.slotsIntro}</p>

        <div className="mt-5 grid gap-2.5">
          {slots.map((slot) => {
            const isSelected = slot.id === selectedId;
            const remaining = Math.max(0, slot.capacity - slot.booked);
            const note = localized(slot.noteMs, slot.noteEn, locale);

            return (
              <label
                key={slot.id}
                className={`group flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_16px_36px_-28px_rgba(198,141,139,0.9)]"
                    : "border-line bg-cream-soft/50 hover:-translate-y-0.5 hover:border-gold/60"
                }`}
              >
                <input
                  type="radio"
                  name="slot"
                  value={slot.id}
                  checked={isSelected}
                  onChange={() => setSelectedId(slot.id)}
                  className="mt-1 h-4 w-4 accent-batik-900"
                  required
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-batik-950">
                      {formatSlotDate(slot.date, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-batik-800">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      {formatSlotTime(slot.startTime, locale)} –{" "}
                      {formatSlotTime(slot.endTime, locale)}
                    </span>
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 text-[0.68rem] text-ink-soft">
                    <span>
                      {labels.remaining.replace("{count}", String(remaining))}
                    </span>
                    {isSelected && (
                      <span className="rounded-full bg-batik-900 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-cream">
                        {labels.selected}
                      </span>
                    )}
                  </span>
                  {note && (
                    <span className="mt-2 block text-xs leading-5 text-ink-soft">
                      <span className="font-semibold text-batik-800">
                        {labels.slotNote}:
                      </span>{" "}
                      {note}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
      </section>

      <section className="card h-fit p-5 sm:p-6">
        <h2 className="font-display text-xl text-batik-950">
          {labels.detailsTitle}
        </h2>

        {selected && (
          <div className="mt-4 rounded-lg border border-gold/30 bg-gold/10 p-3 text-xs">
            <p className="font-semibold text-batik-900">
              {labels.summaryTitle}
            </p>
            <p className="mt-1 text-ink-soft">
              {formatSlotDate(selected.date, locale)} ·{" "}
              {formatSlotTime(selected.startTime, locale)} –{" "}
              {formatSlotTime(selected.endTime, locale)}
            </p>
          </div>
        )}

        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="label">{labels.name}</span>
            <span className="relative block">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="field pl-9"
                placeholder={labels.namePlaceholder}
                autoComplete="name"
                maxLength={80}
                required
              />
            </span>
          </label>

          <label className="block">
            <span className="label">{labels.phone}</span>
            <span className="relative block">
              <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="field pl-9"
                placeholder={labels.phonePlaceholder}
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                required
              />
            </span>
          </label>

          <label className="block">
            <span className="label">{labels.note}</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="field min-h-24 resize-y"
              placeholder={labels.notePlaceholder}
              maxLength={300}
              rows={3}
            />
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-md border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary mt-5 w-full disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MessageCircle className="h-4 w-4" />
          )}
          {submitting ? labels.submitting : labels.submit}
        </button>
        <p className="mt-3 text-center text-[0.65rem] leading-5 text-ink-soft">
          {labels.privacy}
        </p>
      </section>
    </form>
  );
}
