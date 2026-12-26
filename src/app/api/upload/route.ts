import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  requireAdminSession,
} from "@/lib/supabase";

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".mp3",
  ".m4a",
  ".ogg",
]);

const MAX_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  const authed = await requireAdminSession();
  if (!authed) {
    return NextResponse.json(
      { error: "Sesi admin diperlukan untuk mengunggah file." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Pilih file gambar atau audio terlebih dahulu." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 10 MB." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        {
          error:
            "Format tidak didukung. Gunakan JPG, PNG, WebP, AVIF, MP3, M4A, atau OGG.",
        },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .slice(0, 40);

    const filename = `${safeBase || "media"}-${Date.now().toString(36)}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin();
      const storagePath = `uploads/${filename}`;
      const { error } = await sb.storage
        .from("invitation-media")
        .upload(storagePath, buffer, {
          contentType: file.type || "application/octet-stream",
          upsert: false,
        });

      if (error) {
        return NextResponse.json(
          { error: `Gagal unggah ke Supabase Storage: ${error.message}` },
          { status: 500 }
        );
      }

      const { data: pub } = sb.storage
        .from("invitation-media")
        .getPublicUrl(storagePath);

      return NextResponse.json(
        { url: pub.publicUrl, filename },
        { status: 201 }
      );
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, filename), buffer);

    return NextResponse.json(
      { url: `/uploads/${filename}`, filename },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal mengunggah file media." },
      { status: 500 }
    );
  }
}
