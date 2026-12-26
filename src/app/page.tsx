import { getPrimaryInvitation } from "@/lib/invitationStore";
import { InvitationExperience } from "@/components/InvitationExperience";

export const dynamic = "force-dynamic";

interface HomePageProps {
  searchParams: Promise<{ to?: string | string[] }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [params, stored] = await Promise.all([
    searchParams,
    getPrimaryInvitation(),
  ]);

  const rawGuest = Array.isArray(params.to) ? params.to[0] : params.to;
  const guestName =
    rawGuest && rawGuest.trim().length > 0
      ? rawGuest.trim().slice(0, 80)
      : stored.config.cover.defaultGuestName;

  return <InvitationExperience config={stored.config} guestName={guestName} />;
}
