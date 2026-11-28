"use client";

import { getClientAuth } from "@/lib/firebase/client";
import type {
  AdminBookingsData,
  Booking,
  BookingSlot,
  BookingStatus,
} from "@/lib/types";

async function adminRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const currentUser = getClientAuth().currentUser;
  if (!currentUser) throw new Error("Sesi admin tamat. Sila log masuk semula.");

  const token = await currentUser.getIdToken();
  const response = await fetch(path, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      Authorization: `Bearer ${token}`,
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  const data = (await response.json().catch(() => null)) as
    | ({ error?: string } & T)
    | null;

  if (!response.ok) {
    throw new Error(data?.error ?? "Permintaan tidak dapat diproses.");
  }
  return data as T;
}

export async function listAdminBookings(): Promise<AdminBookingsData> {
  return adminRequest<AdminBookingsData>("/api/admin/bookings");
}

export async function createSlot(input: {
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  noteMs: string;
  noteEn: string;
}): Promise<BookingSlot> {
  const data = await adminRequest<{ slot: BookingSlot }>(
    "/api/admin/bookings",
    {
      method: "POST",
      body: JSON.stringify({ type: "slot", ...input }),
    },
  );
  return data.slot;
}

export async function setSlotActive(
  id: string,
  active: boolean,
): Promise<void> {
  await adminRequest<{ ok: true }>("/api/admin/bookings", {
    method: "PATCH",
    body: JSON.stringify({ type: "slot", id, active }),
  });
}

export async function setBookingStatus(
  id: string,
  status: Exclude<BookingStatus, "pending">,
): Promise<void> {
  await adminRequest<{ ok: true }>("/api/admin/bookings", {
    method: "PATCH",
    body: JSON.stringify({ type: "booking", id, status }),
  });
}

export async function deleteSlot(id: string): Promise<void> {
  await adminRequest<{ ok: true }>(
    `/api/admin/bookings?type=slot&id=${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}

export async function deleteBooking(id: string): Promise<void> {
  await adminRequest<{ ok: true }>(
    `/api/admin/bookings?type=booking&id=${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
}

export async function submitBooking(input: {
  slotId: string;
  name: string;
  phone: string;
  note: string;
}): Promise<Pick<Booking, "id" | "status" | "slotDate" | "slotStart" | "slotEnd">> {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await response.json().catch(() => null)) as
    | { booking?: Pick<Booking, "id" | "status" | "slotDate" | "slotStart" | "slotEnd">; error?: string }
    | null;

  if (!response.ok || !data?.booking) {
    throw new Error(data?.error ?? "Tempahan tidak dapat dihantar.");
  }
  return data.booking;
}
