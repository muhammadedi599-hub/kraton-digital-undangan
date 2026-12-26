import type { Metadata } from "next";
import { listInvitations } from "@/lib/invitationStore";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Vendor | Kraton Digital Studio",
  description:
    "Kelola proyek undangan pernikahan adat Jawa, kustomisasi data klien, dan generator link tamu WhatsApp.",
};

export default async function AdminPage() {
  const invitations = await listInvitations();
  return <AdminDashboardClient initialInvitations={invitations} />;
}
