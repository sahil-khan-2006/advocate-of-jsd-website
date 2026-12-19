import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/data";

export async function POST(request: Request) {
  try {
    await ensureDatabaseReady();
    const body = await request.json();

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const category = String(body.category || "General Enquiry").trim();
    const subject = String(body.subject || "Website Enquiry").trim();
    const message = String(body.message || "").trim();

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your full name, email address, and message." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const [inserted] = await db
      .insert(contactMessages)
      .values({
        fullName,
        email,
        phone: phone || null,
        category,
        subject,
        message,
      })
      .returning({ id: contactMessages.id });

    return NextResponse.json({
      ok: true,
      referenceId: inserted.id,
      message:
        "Thank you for contacting Advocate of JSD Council (N.P.O.). Your enquiry has been recorded for our coordination team.",
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try again or reach us via email/WhatsApp." },
      { status: 500 }
    );
  }
}
