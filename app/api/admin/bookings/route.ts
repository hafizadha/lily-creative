import {
  BookingError,
  createBookingSlot,
  deleteBooking,
  deleteBookingSlot,
  getAdminBookings,
  setBookingSlotActive,
  setBookingStatus,
} from "@/lib/bookings-server";
import { revalidateBookings } from "@/lib/bookings-data";
import { verifyAdmin } from "@/lib/firebase/admin";

type Body = {
  type?: "slot" | "booking";
  id?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  capacity?: number;
  noteMs?: string;
  noteEn?: string;
  active?: boolean;
  status?: "approved" | "rejected";
};

function handleError(error: unknown) {
  if (error instanceof BookingError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error("Admin booking request failed", error);
  return Response.json(
    { error: "Permintaan tidak dapat diproses." },
    { status: 500 },
  );
}

export async function GET(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  try {
    return Response.json(await getAdminBookings());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as Body | null;
  if (!body) {
    return Response.json({ error: "Permohonan tidak sah." }, { status: 400 });
  }

  try {
    const slot = await createBookingSlot({
      date: body.date ?? "",
      startTime: body.startTime ?? "",
      endTime: body.endTime ?? "",
      capacity: body.capacity ?? 1,
      noteMs: body.noteMs ?? "",
      noteEn: body.noteEn ?? "",
    });
    revalidateBookings();
    return Response.json({ slot });
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as Body | null;
  if (!body?.id) {
    return Response.json({ error: "Permohonan tidak sah." }, { status: 400 });
  }

  try {
    if (body.type === "slot" && typeof body.active === "boolean") {
      await setBookingSlotActive(body.id, body.active);
    } else if (
      body.type === "booking" &&
      (body.status === "approved" || body.status === "rejected")
    ) {
      await setBookingStatus(body.id, body.status);
    } else {
      return Response.json(
        { error: "Tindakan tidak sah." },
        { status: 400 },
      );
    }
    revalidateBookings();
    return Response.json({ ok: true });
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get("type");
  const id = url.searchParams.get("id") ?? "";

  if (!id || (type !== "slot" && type !== "booking")) {
    return Response.json({ error: "Permohonan tidak sah." }, { status: 400 });
  }

  try {
    if (type === "slot") {
      await deleteBookingSlot(id);
    } else {
      await deleteBooking(id);
    }
    revalidateBookings();
    return Response.json({ ok: true });
  } catch (error) {
    return handleError(error);
  }
}
