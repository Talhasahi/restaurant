import { NextResponse } from "next/server";

// POST /api/newsletter
export async function POST(request: Request) {
  try {
    const data = await request.json();
    const email = data?.email as string | undefined;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "A valid email is required." },
        { status: 400 }
      );
    }

    // TODO: add the email to your mailing list (Mailchimp/Resend/DB) here.
    console.log("[newsletter]", email);

    return NextResponse.json({ ok: true, message: "Subscribed!" });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
