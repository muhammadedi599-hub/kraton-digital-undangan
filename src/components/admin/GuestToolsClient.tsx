"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { StoredInvitation, StoredRsvp } from "@/lib/invitationStore";

interface GuestToolsClientProps {
  invitation: StoredInvitation;
  initialRsvps: StoredRsvp[];
}

type MessageTemplateStyle = "krama" | "formal" | "santai";

function buildWaMessage(
  style: MessageTemplateStyle,
  guestName: string,
  coupleTitle: string,
  dateSummary: string,
  url: string
): string {
  if (style === "krama") {
    return [
      `Assalamu'alaikum Warahmatullahi Wabarakatuh`,
      `Katur dhumateng ${guestName},`,
      ``,
      `Kanthi nyuwun berkah saha rahmatipun Gusti Ingkang Maha Agung, kula sakulawarga nyuwun rawuh saha donga pangestu panjenengan wonten ing pawiwahan putra-putri kula:`,
      `${coupleTitle}`,
      `${dateSummary}`,
      ``,
      `Atur undhangan jangkep saged dipun pirsani lumantar tautan punika:`,
      url,
      ``,
      `Awit saking kawigatosan saha rawuhipun, kula ngaturaken agunging panuwun.`,
    ].join("\n");
  }

  if (style === "santai") {
    return [
      `Halo ${guestName},`,
      ``,
      `Dengan penuh kebahagiaan, kami mengundang kamu untuk hadir dan berbagi doa restu di hari pernikahan kami:`,
      `${coupleTitle} (${dateSummary})`,
      ``,
      `Detail acara & lokasi bisa dibuka di link undangan ini ya:`,
      url,
      ``,
      `Kehadiranmu akan sangat berarti bagi kami. Sampai jumpa di hari bahagia!`,
    ].join("\n");
  }

  return [
    `Assalamu'alaikum Warahmatullahi Wabarakatuh`,
    `Kepada Yth. ${guestName},`,
    ``,
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:`,
    `${coupleTitle}`,
    `${dateSummary}`,
    ``,
    `Berikut tautan undangan digital untuk informasi lengkap rangkaian acara dan lokasi:`,
    url,
    ``,
    `Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
    `Terima kasih.`,
  ].join("\n");
}

function escapeCsvCell(value: string | number | undefined): string {
  const text = String(value ?? "").replace(/"/g, '""');
  return `"${text}"`;
}

export function GuestToolsClient({
  invitation,
  initialRsvps,
}: GuestToolsClientProps) {
  const [baseUrl, setBaseUrl] = useState("http://localhost:3000");
  const [rawGuestList, setRawGuestList] = useState(
    "Bapak Hendra Sekeluarga\nIbu Rina Wulandari\nMas Dimas & Partner"
  );
  const [templateStyle, setTemplateStyle] =
    useState<MessageTemplateStyle>("formal");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [rsvps, setRsvps] = useState<StoredRsvp[]>(initialRsvps);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const coupleTitle = `${invitation.config.couple.bride.nickname} & ${invitation.config.couple.groom.nickname}`;

  const generatedGuests = useMemo(() => {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    return rawGuestList
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((name, idx) => {
        const url = `${cleanBase}/${invitation.slug}?to=${encodeURIComponent(name)}`;
        const message = buildWaMessage(
          templateStyle,
          name,
          coupleTitle,
          invitation.config.cover.dateSummary,
          url
        );
        const waHref = `https://wa.me/?text=${encodeURIComponent(message)}`;
        return { key: `${idx}-${name}`, name, url, message, waHref };
      });
  }, [
    baseUrl,
    rawGuestList,
    templateStyle,
    invitation.slug,
    coupleTitle,
    invitation.config.cover.dateSummary,
  ]);

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2200);
    } catch {
      setErrorMsg("Gagal menyalin teks ke clipboard.");
    }
  }

  async function handleToggleVisibility(item: StoredRsvp) {
    setBusyId(item.id);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isVisible: !item.isVisible }),
      });
      if (!res.ok) throw new Error("failed");
      setRsvps((prev) =>
        prev.map((r) =>
          r.id === item.id ? { ...r, isVisible: !r.isVisible } : r
        )
      );
    } catch {
      setErrorMsg("Gagal memperbarui status tampil ucapan.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteRsvp(id: string) {
    setBusyId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/rsvp?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("failed");
      setRsvps((prev) => prev.filter((r) => r.id !== id));
    } catch {
      setErrorMsg("Gagal menghapus data ucapan.");
    } finally {
      setBusyId(null);
    }
  }

  function handleExportCsv() {
    const header = [
      "Nama Tamu",
      "Kehadiran",
      "Jumlah Pax",
      "Sesi Pilihan",
      "Ucapan",
      "Status Tampil",
      "Waktu Kirim",
    ];
    const rows = rsvps.map((r) => [
      escapeCsvCell(r.guestName),
      escapeCsvCell(r.attendance),
      escapeCsvCell(r.pax),
      escapeCsvCell(r.sessionChoice ?? "-"),
      escapeCsvCell(r.message),
      escapeCsvCell(r.isVisible ? "Tampil" : "Disembunyikan"),
      escapeCsvCell(r.createdAt),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\r\n"
    );

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rsvp-${invitation.slug}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const hadirCount = rsvps.filter((r) => r.attendance === "hadir").length;
  const totalPax = rsvps
    .filter((r) => r.attendance === "hadir")
    .reduce((sum, r) => sum + r.pax, 0);

  return (
    <div className="min-h-screen bg-[#F6EFE2] text-[#1F130B]">
      <header className="sogan-dark border-b border-[#6C4D2C] bg-[#24160E] text-[#FAF4E8]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex min-h-[40px] items-center rounded-md border border-[#6C4D2C] bg-[#352115] px-3 text-xs font-medium text-[#E8D9BE] hover:border-[#D6B05C]"
            >
              Semua Proyek
            </Link>
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#FAF4E8]">
                Link Tamu WA &amp; RSVP: {coupleTitle}
              </h1>
              <p className="text-xs text-[#E8D9BE]">/{invitation.slug}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/admin/${invitation.id}`}
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#6C4D2C] bg-[#352115] px-4 text-xs font-semibold text-[#E8D9BE] hover:border-[#D6B05C]"
            >
              Edit Data Undangan
            </Link>
            <Link
              href={`/${invitation.slug}`}
              target="_blank"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#D6B05C] px-4 text-xs font-semibold text-[#1F130B] hover:bg-[#E4C274]"
            >
              Buka Undangan
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12">
        {/* Left: WhatsApp Guest Link Generator */}
        <section
          aria-labelledby="heading-wa-gen"
          className="space-y-5 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6 lg:col-span-7"
        >
          <div>
            <h2
              id="heading-wa-gen"
              className="font-display text-2xl font-semibold text-[#1F130B]"
            >
              Generator Link Tamu WhatsApp
            </h2>
            <p className="mt-1 text-xs text-[#523B2B]">
              Masukkan daftar nama tamu (1 nama per baris) untuk langsung
              menghasilkan tautan personal dan teks pengantar siap kirim.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="wa-domain"
                className="block text-xs font-semibold text-[#1F130B]"
              >
                Domain Website
              </label>
              <input
                id="wa-domain"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="wa-style"
                className="block text-xs font-semibold text-[#1F130B]"
              >
                Gaya Bahasa Pesan WhatsApp
              </label>
              <select
                id="wa-style"
                value={templateStyle}
                onChange={(e) =>
                  setTemplateStyle(e.target.value as MessageTemplateStyle)
                }
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
              >
                <option value="formal">Bahasa Indonesia Formal</option>
                <option value="krama">Bahasa Jawa Krama Alus</option>
                <option value="santai">Santai / Sahabat</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="wa-guest-list"
              className="block text-xs font-semibold text-[#1F130B]"
            >
              Daftar Nama Tamu (1 baris per tamu)
            </label>
            <textarea
              id="wa-guest-list"
              rows={5}
              value={rawGuestList}
              onChange={(e) => setRawGuestList(e.target.value)}
              placeholder="Tulis nama tamu per baris..."
              className="mt-1 w-full rounded-md border border-[#C9B596] bg-[#F6EFE2] px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-3 border-t border-[#C9B596] pt-4">
            <p className="text-xs font-semibold text-[#785312]">
              Hasil Generator ({generatedGuests.length} tamu siap kirim)
            </p>

            {generatedGuests.length === 0 ? (
              <p className="rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-4 text-xs text-[#523B2B]">
                Ketik minimal satu nama tamu di kotak atas untuk menghasilkan
                link WhatsApp.
              </p>
            ) : (
              <ul className="space-y-3">
                {generatedGuests.map((guest) => (
                  <li
                    key={guest.key}
                    className="rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#1F130B]">
                          {guest.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#523B2B]">
                          {guest.url}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            copyText(`msg-${guest.key}`, guest.message)
                          }
                          className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#785312] px-3.5 text-xs font-semibold text-[#FAF4E8] hover:bg-[#5E400D]"
                        >
                          {copiedKey === `msg-${guest.key}`
                            ? "Pesan Tersalin"
                            : "Salin Pesan"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(`url-${guest.key}`, guest.url)
                          }
                          className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 text-xs font-medium text-[#1F130B] hover:bg-[#EFE5D3]"
                        >
                          {copiedKey === `url-${guest.key}`
                            ? "Link Tersalin"
                            : "Salin Link"}
                        </button>
                        <a
                          href={guest.waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#785312] px-3.5 text-xs font-semibold text-[#1F130B] hover:bg-[#EFE5D3]"
                        >
                          Kirim WA
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Right: Real RSVP Moderation & CSV Export */}
        <section
          aria-labelledby="heading-rsvp-mod"
          className="space-y-5 rounded-xl border border-[#C9B596] bg-[#FAF4E8] p-6 lg:col-span-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                id="heading-rsvp-mod"
                className="font-display text-2xl font-semibold text-[#1F130B]"
              >
                Data RSVP &amp; Moderasi
              </h2>
              <p className="mt-1 text-xs text-[#523B2B]">
                {rsvps.length} ucapan masuk ({hadirCount} konfirmasi hadir,{" "}
                {totalPax} total tamu)
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={rsvps.length === 0}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#785312] px-4 text-xs font-semibold text-[#FAF4E8] hover:bg-[#5E400D] disabled:opacity-50"
            >
              Unduh CSV
            </button>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-md border border-[#785312] bg-[#EFE5D3] px-3 py-2 text-xs text-[#1F130B]"
            >
              {errorMsg}
            </p>
          )}

          {rsvps.length === 0 ? (
            <div className="rounded-lg border border-[#C9B596] bg-[#F6EFE2] p-6 text-center">
              <p className="font-display text-lg font-semibold text-[#1F130B]">
                Belum ada konfirmasi RSVP
              </p>
              <p className="mt-1 text-xs text-[#523B2B]">
                Setiap konfirmasi yang diisi tamu di halaman undangan{" "}
                <code>/{invitation.slug}</code> akan langsung muncul di sini.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {rsvps.map((item) => (
                <li
                  key={item.id}
                  className={`rounded-lg border p-4 ${
                    item.isVisible
                      ? "border-[#C9B596] bg-[#F6EFE2]"
                      : "border-[#C9B596] bg-[#EFE5D3]/60 opacity-75"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#1F130B]">
                        {item.guestName}
                      </p>
                      <p className="text-[11px] text-[#785312]">
                        {item.attendance === "hadir"
                          ? `Hadir (${item.pax} orang)`
                          : item.attendance === "tidak_hadir"
                            ? "Berhalangan Hadir"
                            : "Masih Menyesuaikan"}
                        {!item.isVisible ? " | Disembunyikan" : ""}
                      </p>
                    </div>
                    <p className="text-[11px] text-[#523B2B]">
                      {item.createdAt}
                    </p>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#1F130B]">
                    {item.message}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleToggleVisibility(item)}
                      className="min-h-[36px] rounded border border-[#C9B596] bg-[#FAF4E8] px-3 text-xs font-medium text-[#1F130B] hover:bg-[#EFE5D3]"
                    >
                      {item.isVisible ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleDeleteRsvp(item.id)}
                      className="min-h-[36px] rounded border border-[#C9B596] bg-transparent px-3 text-xs font-medium text-[#785312] hover:bg-[#EFE5D3]"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
