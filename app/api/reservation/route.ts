import { NextResponse } from "next/server";

// POST /api/reservation
// This is where you connect your backend / database / email service.
// Right now it validates the payload and echoes success.
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, phone, email, guests, date, time } = data ?? {};

    if (!name || !phone || !email || !date) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    // TODO: persist to your DB (Prisma/Mongo/etc.) or send an email here.
    // e.g. await db.reservation.create({ data })
    console.log("[reservation]", { name, phone, email, guests, date, time });

    return NextResponse.json({
      ok: true,
      message: "Reservation received. We'll confirm via email shortly.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
