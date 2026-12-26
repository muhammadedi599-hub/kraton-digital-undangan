import { notFound } from "next/navigation";
import { getInvitationById } from "@/lib/invitationStore";
import { InvitationEditorClient } from "@/components/admin/InvitationEditorClient";

export const dynamic = "force-dynamic";

interface AdminEditPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditPage({ params }: AdminEditPageProps) {
  const { id } = await params;
  const invitation = await getInvitationById(id);

  if (!invitation) {
    notFound();
  }

  return <InvitationEditorClient initialInvitation={invitation} />;
}
