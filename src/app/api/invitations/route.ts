import { NextResponse } from "next/server";
import { createInvitation, listInvitations } from "@/lib/invitationStore";
import { requireAdminSession } from "@/lib/supabase";

export async function GET() {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const items = await listInvitations();
    return NextResponse.json({ invitations: items });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat daftar undangan." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      brideNickname?: string;
      groomNickname?: string;
      slug?: string;
      cloneFromId?: string;
      tier?: "madya" | "utama" | "kraton";
    };

    const created = await createInvitation(body);
    return NextResponse.json({ invitation: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal membuat proyek undangan.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
