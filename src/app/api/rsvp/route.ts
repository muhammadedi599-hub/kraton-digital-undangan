import { NextResponse } from "next/server";
import {
  createRsvp,
  deleteRsvp,
  listRsvpsBySlug,
  toggleRsvpVisibility,
} from "@/lib/invitationStore";
import { requireAdminSession } from "@/lib/supabase";
import type { AttendanceStatus } from "@/types/invitation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();
  const includeHidden = searchParams.get("all") === "1";

  if (!slug) {
    return NextResponse.json(
      { error: "Parameter slug wajib diisi." },
      { status: 400 }
    );
  }

  try {
    const wishes = await listRsvpsBySlug(slug, includeHidden);
    return NextResponse.json({ wishes });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat daftar RSVP dan ucapan." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      slug?: string;
      guestName?: string;
      attendance?: AttendanceStatus;
      pax?: number;
      sessionChoice?: string;
      message?: string;
    };

    if (!body.slug?.trim()) {
      return NextResponse.json(
        { error: "Slug undangan tidak valid." },
        { status: 400 }
      );
    }
    if (!body.guestName || body.guestName.trim().length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }
    if (!body.message || body.message.trim().length < 5) {
      return NextResponse.json(
        { error: "Ucapan atau doa minimal 5 karakter." },
        { status: 400 }
      );
    }

    const allowed: AttendanceStatus[] = ["hadir", "tidak_hadir", "ragu"];
    const attendance = allowed.includes(body.attendance as AttendanceStatus)
      ? (body.attendance as AttendanceStatus)
      : "hadir";

    const entry = await createRsvp({
      slug: body.slug.trim(),
      guestName: body.guestName,
      attendance,
      pax: Number(body.pax) || 1,
      sessionChoice: body.sessionChoice,
      message: body.message,
    });

    return NextResponse.json({ wish: entry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan konfirmasi kehadiran." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id?: string; isVisible?: boolean };
    if (!body.id || typeof body.isVisible !== "boolean") {
      return NextResponse.json(
        { error: "Data moderasi tidak lengkap." },
        { status: 400 }
      );
    }
    const updated = await toggleRsvpVisibility(body.id, body.isVisible);
    if (!updated) {
      return NextResponse.json(
        { error: "Data ucapan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ wish: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengubah status ucapan." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Parameter id wajib diisi." },
      { status: 400 }
    );
  }
  const removed = await deleteRsvp(id);
  if (!removed) {
    return NextResponse.json(
      { error: "Data ucapan tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
