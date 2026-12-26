"use client";

import Link from "next/link";
import { useState } from "react";
import type {
  GalleryItem,
  GiftAccount,
  InvitationConfig,
  SectionToggles,
  StoryChapter,
  WeddingEvent,
} from "@/types/invitation";
import type { InvitationStatus, StoredInvitation } from "@/lib/invitationStore";
import { MediaUploadField } from "@/components/admin/MediaUploadField";

interface InvitationEditorClientProps {
  initialInvitation: StoredInvitation;
}

type EditorTab =
  | "identitas"
  | "mempelai"
  | "acara"
  | "kisah-galeri"
  | "kado-penutup"
  | "modul-audio";

const TABS: { id: EditorTab; label: string }[] = [
  { id: "identitas", label: "Identitas & WA" },
  { id: "mempelai", label: "Mempelai & Foto" },
  { id: "acara", label: "Rangkaian Acara" },
  { id: "kisah-galeri", label: "Kisah & Galeri" },
  { id: "kado-penutup", label: "Kado & Penutup" },
  { id: "modul-audio", label: "Modul & Audio" },
];

const SECTION_LABELS: { key: keyof SectionToggles; label: string }[] = [
  { key: "hero", label: "Panggung Pembuka 2.5D & Ayat" },
  { key: "couple", label: "Profil Kedua Mempelai" },
  { key: "countdown", label: "Hitung Mundur (Save The Date)" },
  { key: "events", label: "Rangkaian Prosesi & Jadwal" },
  { key: "loveStory", label: "Kisah Cinta (Lakon Tresna)" },
  { key: "gallery", label: "Galeri Foto & Lightbox" },
  { key: "gift", label: "Tanda Kasih (Amplop Digital)" },
  { key: "rsvp", label: "Formulir RSVP" },
  { key: "wishes", label: "Buku Tamu & Ucapan" },
  { key: "turutMengundang", label: "Daftar Turut Mengundang" },
  { key: "closing", label: "Penutup (Tancep Kayon)" },
  { key: "philosophyTooltips", label: "Tooltip Makna Filosofi Jawa" },
];

export function InvitationEditorClient({
  initialInvitation,
}: InvitationEditorClientProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("identitas");
  const [slug, setSlug] = useState(initialInvitation.slug);
  const [status, setStatus] = useState<InvitationStatus>(
    initialInvitation.status
  );
  const [tier, setTier] = useState<"madya" | "utama" | "kraton">(
    initialInvitation.tier
  );
  const [config, setConfig] = useState<InvitationConfig>(
    initialInvitation.config
  );

  const [isSaving, setIsSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSave() {
    setSaveFeedback(null);
    setIsSaving(true);
    try {
      const res = await fetch(`/api/invitations/${initialInvitation.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, status, tier, config }),
      });
      const data = (await res.json()) as {
        invitation?: StoredInvitation;
        error?: string;
      };
      if (!res.ok || !data.invitation) {
        setSaveFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan perubahan.",
        });
        return;
      }
      setSlug(data.invitation.slug);
      setConfig(data.invitation.config);
      setSaveFeedback({
        type: "success",
        text: `Perubahan tersimpan. URL aktif: /${data.invitation.slug}`,
      });
    } catch {
      setSaveFeedback({
        type: "error",
        text: "Koneksi terganggu saat menyimpan data.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  function updateEvent(index: number, patch: Partial<WeddingEvent>) {
    setConfig((prev) => {
      const next = [...prev.events];
      next[index] = { ...next[index], ...patch };
      return { ...prev, events: next };
    });
  }

  function addEvent() {
    const newEvent: WeddingEvent = {
      id: `acara-${Date.now().toString(36)}`,
      name: "Acara Tambahan",
      javaneseTitle: "Adicara",
      philosophyNote: "Makna prosesi acara pernikahan adat Jawa.",
      dateIso: "2027-11-14T11:00:00+07:00",
      displayDate: "Minggu, 14 November 2027",
      startTime: "11.00",
      endTime: "14.00",
      timezone: "WIB",
      venueName: "Nama Gedung / Kediaman",
      address: "Alamat lengkap lokasi acara",
      mapsUrl: "https://maps.google.com",
      dresscode: "Batik formal",
    };
    setConfig((prev) => ({ ...prev, events: [...prev.events, newEvent] }));
  }

  function removeEvent(index: number) {
    setConfig((prev) => ({
      ...prev,
      events: prev.events.filter((_, i) => i !== index),
    }));
  }

  function updateStory(index: number, patch: Partial<StoryChapter>) {
    setConfig((prev) => {
      const next = [...prev.loveStory];
      next[index] = { ...next[index], ...patch };
      return { ...prev, loveStory: next };
    });
  }

  function addStory() {
    setConfig((prev) => ({
      ...prev,
      loveStory: [
        ...prev.loveStory,
        {
          id: `kisah-${Date.now().toString(36)}`,
          year: "2026",
          title: "Babak Baru",
          narrative: "Tuliskan ringkasan momen berkesan di sini.",
        },
      ],
    }));
  }

  function updateGallery(index: number, patch: Partial<GalleryItem>) {
    setConfig((prev) => {
      const next = [...prev.gallery];
      next[index] = { ...next[index], ...patch };
      return { ...prev, gallery: next };
    });
  }

  function addGallery() {
    setConfig((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          id: `galeri-${Date.now().toString(36)}`,
          caption: "Momen Prewedding",
          aspect: "portrait",
          placeholderLabel: `Foto Galeri ${prev.gallery.length + 1}`,
        },
      ],
    }));
  }

  function updateAccount(index: number, patch: Partial<GiftAccount>) {
    setConfig((prev) => {
      const next = [...prev.gifts.accounts];
      next[index] = { ...next[index], ...patch };
      return { ...prev, gifts: { ...prev.gifts, accounts: next } };
    });
  }

  function addAccount() {
    setConfig((prev) => ({
      ...prev,
      gifts: {
        ...prev.gifts,
        accounts: [
          ...prev.gifts.accounts,
          {
            id: `rek-${Date.now().toString(36)}`,
            bankName: "Bank BRI",
            accountNumber: "",
            accountHolder: "",
          },
        ],
      },
    }));
  }

  const coupleTitle = `${config.couple.bride.nickname} & ${config.couple.groom.nickname}`;

  return (
    <div className="min-h-screen bg-[#F6EFE2] text-[#1F130B]">
      {/* Sticky Top Action Bar */}
      <header className="sogan-dark sticky top-0 z-30 border-b border-[#6C4D2C] bg-[#24160E] text-[#FAF4E8]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex min-h-[40px] items-center rounded-md border border-[#6C4D2C] bg-[#352115] px-3 text-xs font-medium text-[#E8D9BE] hover:border-[#D6B05C] hover:text-[#FAF4E8]"
            >
              Kembali
            </Link>
            <div>
              <h1 className="font-display text-xl font-semibold text-[#FAF4E8] sm:text-2xl">
                Edit: {coupleTitle}
              </h1>
              <p className="text-[11px] text-[#E8D9BE]">/{slug}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/${initialInvitation.id}/tamu`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] bg-[#352115] px-4 py-2 text-xs font-semibold text-[#E8D9BE] hover:border-[#D6B05C] hover:text-[#FAF4E8]"
            >
              Link Tamu WA &amp; RSVP
            </Link>
            <Link
              href={`/${slug}`}
              target="_blank"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D6B05C] px-4 py-2 text-xs font-semibold text-[#FAF4E8] hover:bg-[#352115]"
            >
              Buka Preview
            </Link>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#D6B05C] px-5 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#E4C274] disabled:opacity-60"
            >
              {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        {saveFeedback && (
          <div
            role={saveFeedback.type === "error" ? "alert" : "status"}
            className="mb-6 rounded-lg border border-[#785312] bg-[#EFE5D3] px-4 py-3 text-sm font-medium text-[#1F130B]"
          >
            {saveFeedback.text}
          </div>
        )}

        {/* 6-Tab Navigation */}
        <div
          role="tablist"
          aria-label="Kategori kustomisasi undangan"
          className="mb-6 flex flex-wrap gap-2 border-b border-[#C9B596] pb-3"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#785312] text-[#FAF4E8]"
                    : "border border-[#C9B596] bg-[#FAF4E8] text-[#523B2B] hover:border-[#785312] hover:text-[#1F130B]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Identitas & Preview WhatsApp */}
        {activeTab === "identitas" && (
          <div className="space-y-6 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
              Identitas Proyek &amp; Preview WhatsApp
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="edit-slug"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Slug URL Undangan
                </label>
                <input
                  id="edit-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-status"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Status Publikasi
                </label>
                <select
                  id="edit-status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as InvitationStatus)
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                >
                  <option value="published">Aktif (Published)</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Arsip</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-tier"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Paket Klien
                </label>
                <select
                  id="edit-tier"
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
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="edit-cover-heading"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Judul Atas Sampul
                </label>
                <input
                  id="edit-cover-heading"
                  type="text"
                  value={config.cover.javaneseHeading}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      cover: { ...p.cover, javaneseHeading: e.target.value },
                    }))
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-date-summary"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Ringkasan Tanggal &amp; Kota
                </label>
                <input
                  id="edit-date-summary"
                  type="text"
                  value={config.cover.dateSummary}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      cover: { ...p.cover, dateSummary: e.target.value },
                    }))
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>
            </div>

            <div className="border-t border-[#C9B596] pt-5 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#785312]">
                Metadata Preview WhatsApp (OpenGraph)
              </h3>

              <div>
                <label
                  htmlFor="edit-seo-title"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Judul Link WhatsApp (OG Title)
                </label>
                <input
                  id="edit-seo-title"
                  type="text"
                  value={config.seo.title}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      seo: { ...p.seo, title: e.target.value },
                    }))
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-seo-desc"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Deskripsi Singkat WhatsApp (OG Description)
                </label>
                <textarea
                  id="edit-seo-desc"
                  rows={2}
                  value={config.seo.description}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      seo: { ...p.seo, description: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <MediaUploadField
                label="Gambar Thumbnail WhatsApp (OG Image)"
                value={config.seo.ogImage}
                onChange={(url) =>
                  setConfig((p) => ({ ...p, seo: { ...p.seo, ogImage: url } }))
                }
                accept="image/*"
                kind="image"
                helperText="Gambar ini muncul saat link undangan dibagikan di WhatsApp."
              />
            </div>

            <div className="border-t border-[#C9B596] pt-5 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#785312]">
                Kutipan &amp; Salam Pembuka
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="edit-salam"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Salam Pembuka
                  </label>
                  <input
                    id="edit-salam"
                    type="text"
                    value={config.opening.salam}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        opening: { ...p.opening, salam: e.target.value },
                      }))
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-quote-src"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Sumber Kutipan / Ayat
                  </label>
                  <input
                    id="edit-quote-src"
                    type="text"
                    value={config.opening.quoteSource}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        opening: { ...p.opening, quoteSource: e.target.value },
                      }))
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-quote"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Isi Kutipan / Ayat Suci
                </label>
                <textarea
                  id="edit-quote"
                  rows={3}
                  value={config.opening.quote}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      opening: { ...p.opening, quote: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-intro"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Paragraf Pengantar Undangan
                </label>
                <textarea
                  id="edit-intro"
                  rows={3}
                  value={config.opening.introText}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      opening: { ...p.opening, introText: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Mempelai & Foto */}
        {activeTab === "mempelai" && (
          <div className="space-y-6 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                Data Mempelai &amp; Foto
              </h2>

              <div className="w-full sm:w-64">
                <label
                  htmlFor="couple-order"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Urutan Tampil Mempelai
                </label>
                <select
                  id="couple-order"
                  value={config.couple.order}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      couple: {
                        ...p.couple,
                        order: e.target.value as "bride-first" | "groom-first",
                      },
                    }))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm text-[#1F130B]"
                >
                  <option value="bride-first">
                    Mempelai Wanita Dulu (Adat Jawa)
                  </option>
                  <option value="groom-first">Mempelai Pria Dulu</option>
                </select>
              </div>
            </div>

            <MediaUploadField
              label="Foto Sampul Awal (Pasangan Pria & Wanita)"
              value={config.cover.coverPhotoUrl ?? ""}
              onChange={(url) =>
                setConfig((p) => ({
                  ...p,
                  cover: { ...p.cover, coverPhotoUrl: url || undefined },
                }))
              }
              accept="image/*"
              kind="image"
              helperText="Kosongkan untuk memakai ilustrasi pengantin adat Jawa bawaan."
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Bride */}
              <div className="space-y-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-5">
                <h3 className="font-display text-xl font-semibold text-[#785312]">
                  Mempelai Wanita
                </h3>
                <div>
                  <label
                    htmlFor="bride-nick"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Nama Panggilan
                  </label>
                  <input
                    id="bride-nick"
                    type="text"
                    value={config.couple.bride.nickname}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          bride: { ...p.couple.bride, nickname: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bride-full"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Nama Lengkap &amp; Gelar
                  </label>
                  <input
                    id="bride-full"
                    type="text"
                    value={config.couple.bride.fullName}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          bride: { ...p.couple.bride, fullName: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bride-order"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Urutan Anak
                  </label>
                  <input
                    id="bride-order"
                    type="text"
                    value={config.couple.bride.childOrder}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          bride: {
                            ...p.couple.bride,
                            childOrder: e.target.value,
                          },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bride-father"
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Ayah
                    </label>
                    <input
                      id="bride-father"
                      type="text"
                      value={config.couple.bride.fatherName}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          couple: {
                            ...p.couple,
                            bride: {
                              ...p.couple.bride,
                              fatherName: e.target.value,
                            },
                          },
                        }))
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bride-mother"
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Ibu
                    </label>
                    <input
                      id="bride-mother"
                      type="text"
                      value={config.couple.bride.motherName}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          couple: {
                            ...p.couple,
                            bride: {
                              ...p.couple.bride,
                              motherName: e.target.value,
                            },
                          },
                        }))
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="bride-city"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Kota Asal
                  </label>
                  <input
                    id="bride-city"
                    type="text"
                    value={config.couple.bride.originCity}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          bride: {
                            ...p.couple.bride,
                            originCity: e.target.value,
                          },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <MediaUploadField
                  label="Foto Profil Mempelai Wanita"
                  value={config.couple.bride.photoUrl ?? ""}
                  onChange={(url) =>
                    setConfig((p) => ({
                      ...p,
                      couple: {
                        ...p.couple,
                        bride: {
                          ...p.couple.bride,
                          photoUrl: url || undefined,
                        },
                      },
                    }))
                  }
                  accept="image/*"
                  kind="image"
                />
              </div>

              {/* Groom */}
              <div className="space-y-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-5">
                <h3 className="font-display text-xl font-semibold text-[#785312]">
                  Mempelai Pria
                </h3>
                <div>
                  <label
                    htmlFor="groom-nick"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Nama Panggilan
                  </label>
                  <input
                    id="groom-nick"
                    type="text"
                    value={config.couple.groom.nickname}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          groom: { ...p.couple.groom, nickname: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="groom-full"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Nama Lengkap &amp; Gelar
                  </label>
                  <input
                    id="groom-full"
                    type="text"
                    value={config.couple.groom.fullName}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          groom: { ...p.couple.groom, fullName: e.target.value },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="groom-order"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Urutan Anak
                  </label>
                  <input
                    id="groom-order"
                    type="text"
                    value={config.couple.groom.childOrder}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          groom: {
                            ...p.couple.groom,
                            childOrder: e.target.value,
                          },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="groom-father"
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Ayah
                    </label>
                    <input
                      id="groom-father"
                      type="text"
                      value={config.couple.groom.fatherName}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          couple: {
                            ...p.couple,
                            groom: {
                              ...p.couple.groom,
                              fatherName: e.target.value,
                            },
                          },
                        }))
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="groom-mother"
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Ibu
                    </label>
                    <input
                      id="groom-mother"
                      type="text"
                      value={config.couple.groom.motherName}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          couple: {
                            ...p.couple,
                            groom: {
                              ...p.couple.groom,
                              motherName: e.target.value,
                            },
                          },
                        }))
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="groom-city"
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Kota Asal
                  </label>
                  <input
                    id="groom-city"
                    type="text"
                    value={config.couple.groom.originCity}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        couple: {
                          ...p.couple,
                          groom: {
                            ...p.couple.groom,
                            originCity: e.target.value,
                          },
                        },
                      }))
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <MediaUploadField
                  label="Foto Profil Mempelai Pria"
                  value={config.couple.groom.photoUrl ?? ""}
                  onChange={(url) =>
                    setConfig((p) => ({
                      ...p,
                      couple: {
                        ...p.couple,
                        groom: {
                          ...p.couple.groom,
                          photoUrl: url || undefined,
                        },
                      },
                    }))
                  }
                  accept="image/*"
                  kind="image"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Rangkaian Acara */}
        {activeTab === "acara" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                  Rangkaian Prosesi &amp; Jadwal Acara
                </h2>
                <p className="text-xs text-[#523B2B]">
                  Tambahkan sebanyak mungkin sesi (Siraman, Midodareni, Akad,
                  Panggih, Resepsi, Ngunduh Mantu).
                </p>
              </div>
              <button
                type="button"
                onClick={addEvent}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#785312] px-4 py-2 text-xs font-semibold text-[#FAF4E8] hover:bg-[#5E400D]"
              >
                Tambah Sesi Acara
              </button>
            </div>

            {config.events.map((ev, idx) => (
              <div
                key={ev.id}
                className="space-y-4 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9B596] pb-3">
                  <h3 className="font-display text-xl font-semibold text-[#785312]">
                    Acara {idx + 1}: {ev.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1F130B]">
                      <input
                        type="checkbox"
                        checked={Boolean(ev.isPrimaryCountdown)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setConfig((prev) => ({
                            ...prev,
                            events: prev.events.map((item, i) => ({
                              ...item,
                              isPrimaryCountdown:
                                i === idx ? checked : false,
                            })),
                          }));
                        }}
                        className="h-4 w-4 accent-[#785312]"
                      />
                      Acara Utama (Countdown)
                    </label>
                    {config.events.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEvent(idx)}
                        className="min-h-[36px] text-xs font-medium text-[#785312] underline underline-offset-4"
                      >
                        Hapus Sesi
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`ev-name-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Acara
                    </label>
                    <input
                      id={`ev-name-${idx}`}
                      type="text"
                      value={ev.name}
                      onChange={(e) => updateEvent(idx, { name: e.target.value })}
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-jv-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Subjudul Adat Jawa
                    </label>
                    <input
                      id={`ev-jv-${idx}`}
                      type="text"
                      value={ev.javaneseTitle}
                      onChange={(e) =>
                        updateEvent(idx, { javaneseTitle: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-date-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Tanggal Tampil
                    </label>
                    <input
                      id={`ev-date-${idx}`}
                      type="text"
                      value={ev.displayDate}
                      onChange={(e) =>
                        updateEvent(idx, { displayDate: e.target.value })
                      }
                      placeholder="Minggu, 14 November 2027"
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-iso-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Tanggal ISO (untuk Countdown &amp; Kalender)
                    </label>
                    <input
                      id={`ev-iso-${idx}`}
                      type="text"
                      value={ev.dateIso}
                      onChange={(e) =>
                        updateEvent(idx, { dateIso: e.target.value })
                      }
                      placeholder="2027-11-14T08:00:00+07:00"
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label
                        htmlFor={`ev-start-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Mulai
                      </label>
                      <input
                        id={`ev-start-${idx}`}
                        type="text"
                        value={ev.startTime}
                        onChange={(e) =>
                          updateEvent(idx, { startTime: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`ev-end-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Selesai
                      </label>
                      <input
                        id={`ev-end-${idx}`}
                        type="text"
                        value={ev.endTime}
                        onChange={(e) =>
                          updateEvent(idx, { endTime: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`ev-tz-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Zona
                      </label>
                      <select
                        id={`ev-tz-${idx}`}
                        value={ev.timezone}
                        onChange={(e) =>
                          updateEvent(idx, {
                            timezone: e.target.value as "WIB" | "WITA" | "WIT",
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-2 py-2 text-sm"
                      >
                        <option value="WIB">WIB</option>
                        <option value="WITA">WITA</option>
                        <option value="WIT">WIT</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-dress-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Busana / Dresscode
                    </label>
                    <input
                      id={`ev-dress-${idx}`}
                      type="text"
                      value={ev.dresscode ?? ""}
                      onChange={(e) =>
                        updateEvent(idx, { dresscode: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-venue-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Nama Tempat / Gedung
                    </label>
                    <input
                      id={`ev-venue-${idx}`}
                      type="text"
                      value={ev.venueName}
                      onChange={(e) =>
                        updateEvent(idx, { venueName: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`ev-maps-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Tautan Google Maps
                    </label>
                    <input
                      id={`ev-maps-${idx}`}
                      type="url"
                      value={ev.mapsUrl}
                      onChange={(e) =>
                        updateEvent(idx, { mapsUrl: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`ev-addr-${idx}`}
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Alamat Lengkap
                  </label>
                  <textarea
                    id={`ev-addr-${idx}`}
                    rows={2}
                    value={ev.address}
                    onChange={(e) =>
                      updateEvent(idx, { address: e.target.value })
                    }
                    className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Kisah Cinta & Galeri Foto */}
        {activeTab === "kisah-galeri" && (
          <div className="space-y-8">
            <section className="space-y-4 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                  Kisah Cinta (Lakon Tresna)
                </h2>
                <button
                  type="button"
                  onClick={addStory}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#785312] px-4 py-2 text-xs font-semibold text-[#FAF4E8]"
                >
                  Tambah Babak Kisah
                </button>
              </div>

              {config.loveStory.map((chapter, idx) => (
                <div
                  key={chapter.id}
                  className="space-y-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#785312]">
                      Babak {idx + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((p) => ({
                          ...p,
                          loveStory: p.loveStory.filter((_, i) => i !== idx),
                        }))
                      }
                      className="min-h-[36px] text-xs font-medium text-[#785312] underline underline-offset-4"
                    >
                      Hapus
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor={`story-year-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Tahun / Waktu
                      </label>
                      <input
                        id={`story-year-${idx}`}
                        type="text"
                        value={chapter.year}
                        onChange={(e) =>
                          updateStory(idx, { year: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`story-title-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Judul Babak
                      </label>
                      <input
                        id={`story-title-${idx}`}
                        type="text"
                        value={chapter.title}
                        onChange={(e) =>
                          updateStory(idx, { title: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor={`story-body-${idx}`}
                      className="block text-xs font-semibold text-[#1F130B]"
                    >
                      Cerita Singkat
                    </label>
                    <textarea
                      id={`story-body-${idx}`}
                      rows={2}
                      value={chapter.narrative}
                      onChange={(e) =>
                        updateStory(idx, { narrative: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              ))}
            </section>

            <section className="space-y-4 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                  Galeri Foto Prewedding
                </h2>
                <button
                  type="button"
                  onClick={addGallery}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#785312] px-4 py-2 text-xs font-semibold text-[#FAF4E8]"
                >
                  Tambah Foto Galeri
                </button>
              </div>

              {config.gallery.map((item, idx) => (
                <div
                  key={item.id}
                  className="space-y-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#785312]">
                      Foto {idx + 1}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((p) => ({
                          ...p,
                          gallery: p.gallery.filter((_, i) => i !== idx),
                        }))
                      }
                      className="min-h-[36px] text-xs font-medium text-[#785312] underline underline-offset-4"
                    >
                      Hapus
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`gal-cap-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Keterangan Foto
                      </label>
                      <input
                        id={`gal-cap-${idx}`}
                        type="text"
                        value={item.caption}
                        onChange={(e) =>
                          updateGallery(idx, { caption: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`gal-aspect-${idx}`}
                        className="block text-xs font-semibold text-[#1F130B]"
                      >
                        Rasio Bingkai
                      </label>
                      <select
                        id={`gal-aspect-${idx}`}
                        value={item.aspect}
                        onChange={(e) =>
                          updateGallery(idx, {
                            aspect: e.target.value as
                              | "portrait"
                              | "landscape"
                              | "square",
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                      >
                        <option value="portrait">Portrait (3:4)</option>
                        <option value="square">Square (1:1)</option>
                        <option value="landscape">Landscape (4:3)</option>
                      </select>
                    </div>
                  </div>
                  <MediaUploadField
                    label={`File Foto ${idx + 1}`}
                    value={item.imageUrl ?? ""}
                    onChange={(url) =>
                      updateGallery(idx, { imageUrl: url || undefined })
                    }
                    accept="image/*"
                    kind="image"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* TAB 5: Kado, Turut Mengundang & Penutup */}
        {activeTab === "kado-penutup" && (
          <div className="space-y-6 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                Amplop Digital &amp; Kirim Kado
              </h2>
              <button
                type="button"
                onClick={addAccount}
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#785312] px-4 py-2 text-xs font-semibold text-[#FAF4E8]"
              >
                Tambah Rekening / E-Wallet
              </button>
            </div>

            {config.gifts.accounts.map((acc, idx) => (
              <div
                key={acc.id}
                className="grid grid-cols-1 gap-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-4 sm:grid-cols-3"
              >
                <div>
                  <label
                    htmlFor={`acc-bank-${idx}`}
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Bank / E-Wallet
                  </label>
                  <input
                    id={`acc-bank-${idx}`}
                    type="text"
                    value={acc.bankName}
                    onChange={(e) =>
                      updateAccount(idx, { bankName: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`acc-num-${idx}`}
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Nomor Rekening
                  </label>
                  <input
                    id={`acc-num-${idx}`}
                    type="text"
                    value={acc.accountNumber}
                    onChange={(e) =>
                      updateAccount(idx, { accountNumber: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`acc-holder-${idx}`}
                    className="block text-xs font-semibold text-[#1F130B]"
                  >
                    Atas Nama
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      id={`acc-holder-${idx}`}
                      type="text"
                      value={acc.accountHolder}
                      onChange={(e) =>
                        updateAccount(idx, { accountHolder: e.target.value })
                      }
                      className="min-h-[44px] flex-1 rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((p) => ({
                          ...p,
                          gifts: {
                            ...p.gifts,
                            accounts: p.gifts.accounts.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        }))
                      }
                      className="min-h-[44px] rounded-md border border-[#C9B596] px-3 text-xs font-medium text-[#785312]"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-1 gap-4 border-t border-[#C9B596] pt-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gift-recipient"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Penerima Kado Fisik
                </label>
                <input
                  id="gift-recipient"
                  type="text"
                  value={config.gifts.physicalAddress.recipientName}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      gifts: {
                        ...p.gifts,
                        physicalAddress: {
                          ...p.gifts.physicalAddress,
                          recipientName: e.target.value,
                        },
                      },
                    }))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="gift-phone"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  No. HP Penerima
                </label>
                <input
                  id="gift-phone"
                  type="text"
                  value={config.gifts.physicalAddress.phone}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      gifts: {
                        ...p.gifts,
                        physicalAddress: {
                          ...p.gifts.physicalAddress,
                          phone: e.target.value,
                        },
                      },
                    }))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="gift-addr"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Alamat Pengiriman Kado
                </label>
                <textarea
                  id="gift-addr"
                  rows={2}
                  value={config.gifts.physicalAddress.address}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      gifts: {
                        ...p.gifts,
                        physicalAddress: {
                          ...p.gifts.physicalAddress,
                          address: e.target.value,
                        },
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#C9B596] pt-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="turut-bride"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Turut Mengundang (Pihak Wanita, 1 baris per keluarga)
                </label>
                <textarea
                  id="turut-bride"
                  rows={3}
                  value={config.turutMengundang.brideFamily.join("\n")}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      turutMengundang: {
                        ...p.turutMengundang,
                        brideFamily: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="turut-groom"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Turut Mengundang (Pihak Pria, 1 baris per keluarga)
                </label>
                <textarea
                  id="turut-groom"
                  rows={3}
                  value={config.turutMengundang.groomFamily.join("\n")}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      turutMengundang: {
                        ...p.turutMengundang,
                        groomFamily: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-[#C9B596] pt-5">
              <h3 className="font-display text-xl font-semibold text-[#785312]">
                Teks Penutup (Tancep Kayon)
              </h3>
              <div>
                <label
                  htmlFor="closing-jv"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Penutup Bahasa Jawa Krama Alus
                </label>
                <textarea
                  id="closing-jv"
                  rows={2}
                  value={config.closing.javaneseClosing}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      closing: { ...p.closing, javaneseClosing: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="closing-id"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Penutup Bahasa Indonesia
                </label>
                <textarea
                  id="closing-id"
                  rows={2}
                  value={config.closing.indonesianClosing}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      closing: {
                        ...p.closing,
                        indonesianClosing: e.target.value,
                      },
                    }))
                  }
                  className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="closing-sig"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Tanda Tangan Keluarga Besar
                </label>
                <input
                  id="closing-sig"
                  type="text"
                  value={config.closing.familySignature}
                  onChange={(e) =>
                    setConfig((p) => ({
                      ...p,
                      closing: { ...p.closing, familySignature: e.target.value },
                    }))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: Modul & Audio */}
        {activeTab === "modul-audio" && (
          <div className="space-y-6 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1F130B]">
                Aktif / Nonaktif Modul Undangan
              </h2>
              <p className="mt-1 text-xs text-[#523B2B]">
                Matikan bagian yang tidak dipakai klien (misal tanpa Kisah Cinta
                atau tanpa Galeri).
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SECTION_LABELS.map((sec) => (
                  <label
                    key={sec.key}
                    className="flex min-h-[44px] items-center gap-3 rounded-lg border border-[#C9B596] bg-[#F6EFE2] px-3.5 py-2 text-xs font-medium text-[#1F130B]"
                  >
                    <input
                      type="checkbox"
                      checked={config.sections[sec.key]}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          sections: {
                            ...p.sections,
                            [sec.key]: e.target.checked,
                          },
                        }))
                      }
                      className="h-4 w-4 accent-[#785312]"
                    />
                    <span>{sec.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-[#C9B596] pt-5">
              <h3 className="font-display text-xl font-semibold text-[#785312]">
                Musik Latar &amp; Branding Vendor
              </h3>

              <div className="flex flex-wrap gap-6">
                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium text-[#1F130B]">
                  <input
                    type="checkbox"
                    checked={config.audio.enabled}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        audio: { ...p.audio, enabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-[#785312]"
                  />
                  Aktifkan Musik Latar
                </label>

                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium text-[#1F130B]">
                  <input
                    type="checkbox"
                    checked={config.theme.enableMelatiParticles}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          enableMelatiParticles: e.target.checked,
                        },
                      }))
                    }
                    className="h-4 w-4 accent-[#785312]"
                  />
                  Aktifkan Kelopak Melati Melayang
                </label>

                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium text-[#1F130B]">
                  <input
                    type="checkbox"
                    checked={config.showVendorWatermark}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        showVendorWatermark: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#785312]"
                  />
                  Tampilkan Watermark Vendor di Footer
                </label>

                <label className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium text-[#1F130B]">
                  <input
                    type="checkbox"
                    checked={config.isDemo}
                    onChange={(e) =>
                      setConfig((p) => ({ ...p, isDemo: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[#785312]"
                  />
                  Tampilkan Label Contoh Demo di Sampul
                </label>
              </div>

              <MediaUploadField
                label="File Musik Latar Custom (MP3 / M4A / OGG)"
                value={config.audio.src ?? ""}
                onChange={(url) =>
                  setConfig((p) => ({
                    ...p,
                    audio: { ...p.audio, src: url },
                  }))
                }
                accept="audio/*"
                kind="audio"
                helperText="Kosongkan untuk tetap memakai instrumen Gending Slendro bawaan."
              />

              <div className="max-w-sm">
                <label
                  htmlFor="vendor-name"
                  className="block text-xs font-semibold text-[#1F130B]"
                >
                  Nama Brand Vendor Anda
                </label>
                <input
                  id="vendor-name"
                  type="text"
                  value={config.vendorName}
                  onChange={(e) =>
                    setConfig((p) => ({ ...p, vendorName: e.target.value }))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
