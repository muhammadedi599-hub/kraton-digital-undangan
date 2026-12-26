import { notFound } from "next/navigation";
import { getInvitationById, listRsvpsBySlug } from "@/lib/invitationStore";
import { GuestToolsClient } from "@/components/admin/GuestToolsClient";

export const dynamic = "force-dynamic";

interface AdminGuestPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminGuestPage({ params }: AdminGuestPageProps) {
  const { id } = await params;
  const invitation = await getInvitationById(id);

  if (!invitation) {
    notFound();
  }

  const rsvps = await listRsvpsBySlug(invitation.slug, true);
  return <GuestToolsClient invitation={invitation} initialRsvps={rsvps} />;
}
