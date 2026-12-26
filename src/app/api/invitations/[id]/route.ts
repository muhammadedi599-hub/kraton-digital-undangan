import { NextResponse } from "next/server";
import {
  deleteInvitation,
  getInvitationById,
  updateInvitation,
} from "@/lib/invitationStore";
import { requireAdminSession } from "@/lib/supabase";
import type { InvitationConfig } from "@/types/invitation";
import type { InvitationStatus } from "@/lib/invitationStore";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { id } = await context.params;
  const item = await getInvitationById(id);
  if (!item) {
    return NextResponse.json(
      { error: "Proyek undangan tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ invitation: item });
}

export async function PUT(request: Request, context: RouteContext) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const body = (await request.json()) as {
      slug?: string;
      status?: InvitationStatus;
      tier?: "madya" | "utama" | "kraton";
      config?: InvitationConfig;
    };
    const updated = await updateInvitation(id, body);
    if (!updated) {
      return NextResponse.json(
        { error: "Proyek undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ invitation: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan perubahan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const removed = await deleteInvitation(id);
    if (!removed) {
      return NextResponse.json(
        { error: "Proyek undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghapus proyek undangan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
