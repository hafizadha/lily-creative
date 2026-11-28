import type { Locale } from "@/lib/i18n/config";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "ms" ? "ms-MY" : "en-MY", {
    style: "currency",
    currency: "MYR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function normaliseWhatsApp(number: string): string {
  const digits = number.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `6${digits}`;
  if (digits.startsWith("60")) return digits;
  return digits;
}

export function whatsappLink(number: string, message: string): string {
  const phone = normaliseWhatsApp(number);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatDate(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ms-MY", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function isSvg(url: string): boolean {
  return url.split("?")[0].toLowerCase().endsWith(".svg");
}

export function todayInMalaysia(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function isSlotInPast(date: string, startTime: string): boolean {
  const today = todayInMalaysia();
  if (date !== today) return date < today;

  const now = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
  return startTime < now;
}

export function formatSlotDate(date: string, locale: Locale): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(locale === "ms" ? "ms-MY" : "en-MY", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function formatSlotTime(time: string, locale: Locale): string {
  const [hour, minute] = time.split(":").map(Number);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return time;
  const parsed = new Date(2000, 0, 1, hour, minute);
  return new Intl.DateTimeFormat(locale === "ms" ? "ms-MY" : "en-MY", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
}
