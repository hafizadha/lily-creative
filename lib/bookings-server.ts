import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import type {
  AdminBookingsData,
  Booking,
  BookingSlot,
  BookingStatus,
} from "@/lib/types";
import { isSlotInPast, normaliseWhatsApp } from "@/lib/utils";

export class BookingError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "BookingError";
    this.status = status;
  }
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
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
    createdAt: asIso(data.createdAt),
    updatedAt: asIso(data.updatedAt),
  };
}

function toBooking(id: string, data: Record<string, unknown>): Booking {
  const status = asString(data.status, "pending");
  return {
    id,
    slotId: asString(data.slotId),
    slotDate: asString(data.slotDate),
    slotStart: asString(data.slotStart),
    slotEnd: asString(data.slotEnd),
    name: asString(data.name),
    phone: asString(data.phone),
    note: asString(data.note),
    status:
      status === "approved" || status === "rejected" ? status : "pending",
    createdAt: asIso(data.createdAt),
    approvedAt: asIso(data.approvedAt),
  };
}

export function sortSlots(slots: BookingSlot[]): BookingSlot[] {
  return [...slots].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.startTime.localeCompare(b.startTime),
  );
}

export function sortBookings(bookings: Booking[]): Booking[] {
  const rank: Record<BookingStatus, number> = {
    pending: 0,
    approved: 1,
    rejected: 2,
  };
  return [...bookings].sort(
    (a, b) =>
      rank[a.status] - rank[b.status] ||
      b.slotDate.localeCompare(a.slotDate) ||
      a.slotStart.localeCompare(b.slotStart),
  );
}

export async function getAdminBookings(): Promise<AdminBookingsData> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);

  const [slotsSnapshot, bookingsSnapshot] = await Promise.all([
    db.collection("bookingSlots").get(),
    db.collection("bookings").get(),
  ]);

  return {
    slots: sortSlots(
      slotsSnapshot.docs.map((item) =>
        toSlot(item.id, item.data() as Record<string, unknown>),
      ),
    ),
    bookings: sortBookings(
      bookingsSnapshot.docs.map((item) =>
        toBooking(item.id, item.data() as Record<string, unknown>),
      ),
    ),
  };
}

function assertDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new BookingError("Tarikh slot tidak sah.");
  }
}

function assertTime(value: string) {
  if (!/^\d{2}:\d{2}$/.test(value)) {
    throw new BookingError("Masa slot tidak sah.");
  }
}

export async function createBookingSlot(input: {
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  noteMs?: string;
  noteEn?: string;
}): Promise<BookingSlot> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);

  const date = input.date.trim();
  const startTime = input.startTime.trim();
  const endTime = input.endTime.trim();
  const capacity = Math.round(Number(input.capacity) || 1);
  const noteMs = (input.noteMs ?? "").trim().slice(0, 240);
  const noteEn = (input.noteEn ?? "").trim().slice(0, 240);

  assertDate(date);
  assertTime(startTime);
  assertTime(endTime);
  if (endTime <= startTime) {
    throw new BookingError("Masa tamat mesti selepas masa mula.");
  }
  if (capacity < 1 || capacity > 20) {
    throw new BookingError("Kapasiti mestilah antara 1 dan 20.");
  }
  if (isSlotInPast(date, startTime)) {
    throw new BookingError("Slot ini sudah berlalu.");
  }

  const reference = db.collection("bookingSlots").doc();
  await reference.set({
    date,
    startTime,
    endTime,
    capacity,
    booked: 0,
    noteMs,
    noteEn,
    active: true,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  const created = await reference.get();
  return toSlot(created.id, created.data() as Record<string, unknown>);
}

export async function setBookingSlotActive(
  id: string,
  active: boolean,
): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);
  const reference = db.collection("bookingSlots").doc(id);
  const snapshot = await reference.get();
  if (!snapshot.exists) throw new BookingError("Slot tidak ditemui.", 404);
  await reference.update({
    active,
    updatedAt: FieldValue.serverTimestamp(),
  });
}

export async function deleteBookingSlot(id: string): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);
  const reference = db.collection("bookingSlots").doc(id);
  const snapshot = await reference.get();
  if (!snapshot.exists) throw new BookingError("Slot tidak ditemui.", 404);
  const booked = Math.max(0, asNumber(snapshot.data()?.booked, 0));
  if (booked > 0) {
    throw new BookingError(
      "Slot ini masih mempunyai tempahan aktif. Tolak atau batalkan tempahan terlebih dahulu.",
    );
  }
  await reference.delete();
}

export async function setBookingStatus(
  id: string,
  status: Exclude<BookingStatus, "pending">,
): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);

  const bookingReference = db.collection("bookings").doc(id);
  await db.runTransaction(async (transaction) => {
    const bookingSnapshot = await transaction.get(bookingReference);
    if (!bookingSnapshot.exists) {
      throw new BookingError("Tempahan tidak ditemui.", 404);
    }

    const booking = toBooking(
      bookingSnapshot.id,
      bookingSnapshot.data() as Record<string, unknown>,
    );
    if (booking.status === status) return;

    const slotReference = db.collection("bookingSlots").doc(booking.slotId);
    const slotSnapshot = await transaction.get(slotReference);
    const slot = slotSnapshot.exists
      ? toSlot(slotSnapshot.id, slotSnapshot.data() as Record<string, unknown>)
      : null;

    let nextBooked = slot?.booked ?? 0;

    if (status === "rejected") {
      if (booking.status === "pending" || booking.status === "approved") {
        nextBooked = Math.max(0, nextBooked - 1);
      }
    }

    if (status === "approved" && booking.status === "rejected") {
      if (slot && nextBooked >= slot.capacity) {
        throw new BookingError("Slot ini sudah penuh.");
      }
      if (slot) nextBooked += 1;
    }

    if (slot && nextBooked !== slot.booked) {
      transaction.update(slotReference, {
        booked: nextBooked,
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    transaction.update(bookingReference, {
      status,
      approvedAt:
        status === "approved" ? FieldValue.serverTimestamp() : null,
      updatedAt: FieldValue.serverTimestamp(),
    });
  });
}

export async function deleteBooking(id: string): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Firebase Admin belum dikonfigurasikan.", 503);

  const bookingReference = db.collection("bookings").doc(id);
  await db.runTransaction(async (transaction) => {
    const bookingSnapshot = await transaction.get(bookingReference);
    if (!bookingSnapshot.exists) {
      throw new BookingError("Tempahan tidak ditemui.", 404);
    }
    const booking = toBooking(
      bookingSnapshot.id,
      bookingSnapshot.data() as Record<string, unknown>,
    );

    if (booking.status === "pending" || booking.status === "approved") {
      const slotReference = db.collection("bookingSlots").doc(booking.slotId);
      const slotSnapshot = await transaction.get(slotReference);
      if (slotSnapshot.exists) {
        const slot = toSlot(
          slotSnapshot.id,
          slotSnapshot.data() as Record<string, unknown>,
        );
        transaction.update(slotReference, {
          booked: Math.max(0, slot.booked - 1),
          updatedAt: FieldValue.serverTimestamp(),
        });
      }
    }

    transaction.delete(bookingReference);
  });
}

export async function createPublicBooking(input: {
  slotId: string;
  name: string;
  phone: string;
  note?: string;
}): Promise<Booking> {
  const db = getAdminDb();
  if (!db) throw new BookingError("Tempahan dalam talian belum tersedia.", 503);

  const slotId = input.slotId.trim();
  const name = input.name.trim().slice(0, 80);
  const phone = normaliseWhatsApp(input.phone);
  const note = (input.note ?? "").trim().slice(0, 300);

  if (!slotId) throw new BookingError("Sila pilih slot temujanji.");
  if (name.length < 2) throw new BookingError("Sila masukkan nama penuh.");
  if (phone.length < 9 || phone.length > 15) {
    throw new BookingError("Nombor telefon tidak sah.");
  }

  const slotReference = db.collection("bookingSlots").doc(slotId);
  const bookingReference = db.collection("bookings").doc();

  await db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(slotReference);
    if (!snapshot.exists) throw new BookingError("Slot tidak ditemui.", 404);

    const slot = toSlot(
      snapshot.id,
      snapshot.data() as Record<string, unknown>,
    );
    if (!slot.active) throw new BookingError("Slot ini tidak lagi tersedia.");
    if (isSlotInPast(slot.date, slot.startTime)) {
      throw new BookingError("Slot ini sudah berlalu.");
    }
    if (slot.booked >= slot.capacity) {
      throw new BookingError("Slot ini sudah penuh.", 409);
    }

    transaction.set(bookingReference, {
      slotId,
      slotDate: slot.date,
      slotStart: slot.startTime,
      slotEnd: slot.endTime,
      name,
      phone,
      note,
      status: "pending",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    transaction.update(slotReference, {
      booked: slot.booked + 1,
      updatedAt: FieldValue.serverTimestamp(),
    });
  });

  const created = await bookingReference.get();
  return toBooking(created.id, created.data() as Record<string, unknown>);
}
