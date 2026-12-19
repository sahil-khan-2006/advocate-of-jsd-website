import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { ensureDatabaseReady } from "@/lib/data";

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File exceeds the 10 MB upload limit." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString("base64");

    const [saved] = await db
      .insert(uploadedFiles)
      .values({
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        base64Data,
      })
      .returning({ id: uploadedFiles.id, fileName: uploadedFiles.fileName });

    return NextResponse.json({
      ok: true,
      url: `/api/files/${saved.id}`,
      fileName: saved.fileName,
    });
  } catch (error) {
    console.error("Admin upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
