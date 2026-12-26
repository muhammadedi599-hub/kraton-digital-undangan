"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { InvitationStatus, StoredInvitation } from "@/lib/invitationStore";

interface AdminListItem extends StoredInvitation {
  rsvpCount: number;
  hadirCount: number;
}

interface AdminDashboardClientProps {
  initialInvitations: AdminListItem[];
}

const STATUS_LABELS: Record<InvitationStatus, string> = {
  published: "Aktif",
  draft: "Draft",
  archived: "Arsip",
};

export function AdminDashboardClient({
  initialInvitations,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminListItem[]>(initialInvitations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | InvitationStatus>(
    "all"
  );

  const [showCreate, setShowCreate] = useState(false);
  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [tier, setTier] = useState<"madya" | "utama" | "kraton">("kraton");
  const [isBusy, setIsBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      const couple = `${item.config.couple.bride.nickname} ${item.config.couple.groom.nickname} ${item.config.couple.bride.fullName} ${item.config.couple.groom.fullName}`.toLowerCase();
      return item.slug.toLowerCase().includes(q) || couple.includes(q);
    });
  }, [items, search, statusFilter]);

  async function refreshList() {
    const res = await fetch("/api/invitations", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { invitations: AdminListItem[] };
      setItems(data.invitations);
    }
  }

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (!brideName.trim() || !groomName.trim()) {
      setFeedback({
        type: "error",
        text: "Isi nama panggilan mempelai wanita dan pria terlebih dahulu.",
      });
      return;
    }

    setIsBusy(true);
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brideNickname: brideName.trim(),
          groomNickname: groomName.trim(),
          slug: customSlug.trim() || undefined,
          tier,
        }),
      });
      const data = (await res.json()) as {
        invitation?: StoredInvitation;
        error?: string;
      };
      if (!res.ok || !data.invitation) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal membuat proyek undangan.",
        });
        return;
      }
      router.push(`/admin/${data.invitation.id}`);
    } catch {
      setFeedback({
        type: "error",
        text: "Terjadi gangguan koneksi saat membuat undangan.",
      });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDuplicate(sourceId: string) {
    setFeedback(null);
    setIsBusy(true);
    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cloneFromId: sourceId }),
      });
      const data = (await res.json()) as {
        invitation?: StoredInvitation;
        error?: string;
      };
      if (!res.ok || !data.invitation) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menduplikasi proyek.",
        });
        return;
      }
      await refreshList();
      setFeedback({
        type: "success",
        text: `Proyek berhasil diduplikasi dengan slug /${data.invitation.slug}.`,
      });
    } catch {
      setFeedback({ type: "error", text: "Gagal menduplikasi proyek." });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDelete(id: string) {
    setFeedback(null);
    setIsBusy(true);
    try {
      const res = await fetch(`/api/invitations/${id}`, { method: "DELETE" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menghapus proyek.",
        });
        return;
      }
      setConfirmDeleteId(null);
      await refreshList();
      setFeedback({ type: "success", text: "Proyek undangan telah dihapus." });
    } catch {
      setFeedback({ type: "error", text: "Gagal menghapus proyek." });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F6EFE2] text-[#1F130B]">
      <header className="sogan-dark border-b border-[#6C4D2C] bg-[#24160E] text-[#FAF4E8]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D6B05C]">
              Panel Vendor
            </p>
            <h1 className="font-display text-2xl font-semibold text-[#FAF4E8] sm:text-3xl">
              Kraton Digital Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] bg-[#352115] px-4 py-2 text-xs font-semibold text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
            >
              Lihat Undangan Utama
            </Link>
            <button
              type="button"
              onClick={() => setShowCreate((prev) => !prev)}
              aria-expanded={showCreate}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#D6B05C] px-5 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#E4C274]"
            >
              {showCreate ? "Tutup Form Baru" : "Buat Undangan Klien"}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] bg-transparent px-4 py-2 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            className="mb-6 rounded-lg border border-[#785312] bg-[#EFE5D3] px-4 py-3 text-sm font-medium text-[#1F130B]"
          >
            {feedback.text}
          </div>
        )}

        {showCreate && (
          <section
            aria-labelledby="heading-buat-proyek"
            className="mb-8 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6"
          >
            <h2
              id="heading-buat-proyek"
              className="font-display text-2xl font-semibold text-[#1F130B]"
            >
              Buat Proyek Undangan Baru
            </h2>
            <p className="mt-1 text-xs text-[#523B2B]">
              Proyek baru memakai template Sogan Kraton siap edit. Setelah
              dibuat, Anda akan langsung masuk ke editor kustomisasi lengkap.
            </p>

            <form
              onSubmit={handleCreate}
              className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <label
                  htmlFor="new-bride"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Panggilan Mempelai Wanita
                </label>
                <input
                  id="new-bride"
                  type="text"
                  value={brideName}
                  onChange={(e) => setBrideName(e.target.value)}
                  placeholder="Contoh: Laras"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-groom"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Panggilan Mempelai Pria
                </label>
                <input
                  id="new-groom"
                  type="text"
                  value={groomName}
                  onChange={(e) => setGroomName(e.target.value)}
                  placeholder="Contoh: Dimas"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-slug"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Slug URL (Opsional)
                </label>
                <input
                  id="new-slug"
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder="laras-dimas"
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-tier"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Paket Layanan
                </label>
                <select
                  id="new-tier"
                  value={tier}
                  onChange={(e) =>
                    setTier(e.target.value as "madya" | "utama" | "kraton")
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                >
                  <option value="madya">Madya (Silver)</option>
                  <option value="utama">Utama (Gold)</option>
                  <option value="kraton">Kraton (Platinum)</option>
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <button
                  type="submit"
                  disabled={isBusy}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#785312] px-6 py-2 text-sm font-semibold text-[#FAF4E8] transition-colors hover:bg-[#5E400D] disabled:opacity-60"
                >
                  {isBusy ? "Membuat Proyek..." : "Simpan & Buka Editor"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Search & Status Filter Bar */}
        <section
          aria-label="Filter daftar proyek undangan"
          className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="flex-1 sm:max-w-xs">
              <label
                htmlFor="search-invitations"
                className="block text-xs font-semibold text-[#523B2B]"
              >
                Cari nama pengantin atau slug
              </label>
              <input
                id="search-invitations"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ketik nama atau slug..."
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm text-[#1F130B]"
              />
            </div>

            <div className="sm:w-44">
              <label
                htmlFor="filter-status"
                className="block text-xs font-semibold text-[#523B2B]"
              >
                Status Proyek
              </label>
              <select
                id="filter-status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | InvitationStatus)
                }
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm text-[#1F130B]"
              >
                <option value="all">Semua ({items.length})</option>
                <option value="published">Aktif</option>
                <option value="draft">Draft</option>
                <option value="archived">Arsip</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#523B2B]">
            Menampilkan {filtered.length} dari {items.length} proyek undangan
          </p>
        </section>

        {/* Invitation List */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#1F130B]">
              Tidak ada proyek yang cocok
            </p>
            <p className="mt-2 text-sm text-[#523B2B]">
              Ubah kata kunci pencarian, ganti filter status, atau buat proyek
              undangan klien baru.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {filtered.map((item) => {
              const coupleTitle = `${item.config.couple.bride.nickname} & ${item.config.couple.groom.nickname}`;
              const primaryEvent =
                item.config.events.find((e) => e.isPrimaryCountdown) ??
                item.config.events[0];

              return (
                <li
                  key={item.id}
                  className="rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                          {coupleTitle}
                        </h2>
                        <span className="rounded border border-[#C9B596] bg-[#EFE5D3] px-2.5 py-0.5 text-xs font-semibold text-[#523B2B]">
                          {STATUS_LABELS[item.status]}
                        </span>
                        <span className="rounded border border-[#C9B596] bg-[#F6EFE2] px-2.5 py-0.5 text-xs font-medium uppercase text-[#785312]">
                          {item.tier}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs text-[#523B2B]">
                        URL:{" "}
                        <code className="rounded bg-[#EFE5D3] px-1.5 py-0.5 font-mono text-[#1F130B]">
                          /{item.slug}
                        </code>{" "}
                        | Acara Utama: {primaryEvent?.displayDate ?? "-"} | RSVP:{" "}
                        {item.rsvpCount} masuk ({item.hadirCount} hadir)
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/${item.id}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#785312] px-4 py-2 text-xs font-semibold text-[#FAF4E8] transition-colors hover:bg-[#5E400D]"
                      >
                        Edit Data
                      </Link>
                      <Link
                        href={`/admin/${item.id}/tamu`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#785312] bg-[#EFE5D3] px-4 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#E4D5BC]"
                      >
                        Link Tamu WA &amp; RSVP
                      </Link>
                      <Link
                        href={`/${item.slug}`}
                        target="_blank"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C9B596] bg-transparent px-4 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#EFE5D3]"
                      >
                        Buka
                      </Link>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDuplicate(item.id)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C9B596] bg-transparent px-3.5 py-2 text-xs font-medium text-[#523B2B] transition-colors hover:bg-[#EFE5D3] hover:text-[#1F130B] disabled:opacity-60"
                      >
                        Duplikasi
                      </button>

                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(item.id)}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#24160E] px-3.5 py-2 text-xs font-semibold text-[#FAF4E8]"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C9B596] px-3 py-2 text-xs text-[#523B2B]"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C9B596] px-3.5 py-2 text-xs font-medium text-[#523B2B] transition-colors hover:border-[#785312] hover:text-[#1F130B]"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
