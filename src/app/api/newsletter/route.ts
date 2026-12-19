import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/data";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: newsletterSubscribers.id })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "You are already subscribed to official updates from Advocate of JSD Council.",
      });
    }

    await db.insert(newsletterSubscribers).values({ email });

    return NextResponse.json({
      ok: true,
      message: "Subscribed successfully to official updates and campaign announcements.",
    });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json(
      { error: "Could not complete subscription at this moment." },
      { status: 500 }
    );
  }
}
