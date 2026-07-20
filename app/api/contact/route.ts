import { NextResponse } from "next/server";

// POST /api/contact
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, subject, message } = data ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    // TODO: send an email (Resend/Nodemailer) or store the message here.
    console.log("[contact]", { name, email, subject, message });

    return NextResponse.json({
      ok: true,
      message: "Message received. We'll reply within 2 hours.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
