import {
  BookingError,
  createPublicBooking,
} from "@/lib/bookings-server";
import { revalidateBookings } from "@/lib/bookings-data";

type Body = {
  slotId?: string;
  name?: string;
  phone?: string;
  note?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Body | null;
  if (!body) {
    return Response.json({ error: "Permohonan tidak sah." }, { status: 400 });
  }

  try {
    const booking = await createPublicBooking({
      slotId: body.slotId ?? "",
      name: body.name ?? "",
      phone: body.phone ?? "",
      note: body.note ?? "",
    });
    revalidateBookings();
    return Response.json({
      booking: {
        id: booking.id,
        status: booking.status,
        slotDate: booking.slotDate,
        slotStart: booking.slotStart,
        slotEnd: booking.slotEnd,
      },
    });
  } catch (error) {
    if (error instanceof BookingError) {
      return Response.json(
        { error: error.message },
        { status: error.status },
      );
    }
    console.error("Unable to create booking", error);
    return Response.json(
      { error: "Tempahan tidak dapat dihantar. Sila cuba lagi." },
      { status: 500 },
    );
  }
}
