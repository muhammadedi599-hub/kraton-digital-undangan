import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInvitationBySlug } from "@/lib/invitationStore";
import { InvitationExperience } from "@/components/InvitationExperience";

export const dynamic = "force-dynamic";

interface SlugPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string | string[] }>;
}

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stored = await getInvitationBySlug(slug);

  if (!stored) {
    return {
      title: "Undangan Tidak Ditemukan",
    };
  }

  return {
    title: stored.config.seo.title,
    description: stored.config.seo.description,
    openGraph: {
      title: stored.config.seo.title,
      description: stored.config.seo.description,
      images: [
        {
          url: stored.config.seo.ogImage || "/images/gunungan.jpg",
          width: 1200,
          height: 630,
          alt: stored.config.seo.title,
        },
      ],
    },
  };
}

export default async function SlugInvitationPage({
  params,
  searchParams,
}: SlugPageProps) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const stored = await getInvitationBySlug(slug);

  if (!stored) {
    notFound();
  }

  const rawGuest = Array.isArray(sp.to) ? sp.to[0] : sp.to;
  const guestName =
    rawGuest && rawGuest.trim().length > 0
      ? rawGuest.trim().slice(0, 80)
      : stored.config.cover.defaultGuestName;

  return <InvitationExperience config={stored.config} guestName={guestName} />;
}
