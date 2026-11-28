import { cacheLife, cacheTag, revalidatePath, revalidateTag } from "next/cache";
import { getAdminDb } from "@/lib/firebase/admin";
import type { BookingSlot } from "@/lib/types";
import { isSlotInPast } from "@/lib/utils";
import { sortSlots } from "@/lib/bookings-server";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function toSlot(id: string, data: Record<string, unknown>): BookingSlot {
  return {
    id,
    date: asString(data.date),
    startTime: asString(data.startTime),
    endTime: asString(data.endTime),
    capacity: Math.max(1, asNumber(data.capacity, 1)),
    booked: Math.max(0, asNumber(data.booked, 0)),
    noteMs: asString(data.noteMs),
    noteEn: asString(data.noteEn),
    active: asBoolean(data.active, true),
    createdAt: typeof data.createdAt === "string" ? data.createdAt : undefined,
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
  };
}

export async function getPublicBookingSlots(): Promise<BookingSlot[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("bookings");

  const db = getAdminDb();
  if (!db) return [];

  try {
    const snapshot = await db.collection("bookingSlots").get();
    return sortSlots(
      snapshot.docs
        .map((item) =>
          toSlot(item.id, item.data() as Record<string, unknown>),
        )
        .filter(
          (slot) =>
            slot.active &&
            slot.booked < slot.capacity &&
            !isSlotInPast(slot.date, slot.startTime),
        ),
    );
  } catch (error) {
    console.error("Unable to load booking slots", error);
    return [];
  }
}

export function revalidateBookings() {
  revalidateTag("bookings", "max");
  revalidatePath("/", "layout");
}
