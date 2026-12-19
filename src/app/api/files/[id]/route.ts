import { NextResponse } from "next/server";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/data";
import { eq } from "drizzle-orm";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDatabaseReady();
    const { id } = await context.params;
    const numericId = Number(id);
    if (!Number.isFinite(numericId)) {
      return new NextResponse("Invalid file ID", { status: 400 });
    }

    const rows = await db
      .select()
      .from(uploadedFiles)
      .where(eq(uploadedFiles.id, numericId))
      .limit(1);

    const file = rows[0];
    if (!file) {
      return new NextResponse("File not found", { status: 404 });
    }

    const url = new URL(request.url);
    const forceDownload = url.searchParams.get("download") === "1";
    const buffer = Buffer.from(file.base64Data, "base64");
    const safeName = file.fileName.replace(/[^a-zA-Z0-9._-]/g, "_");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": file.mimeType || "application/octet-stream",
        "Content-Disposition": `${forceDownload ? "attachment" : "inline"}; filename="${safeName}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("File serve error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
