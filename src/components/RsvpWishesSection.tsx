"use client";

import { useEffect, useRef, useState } from "react";
import type {
  AttendanceStatus,
  GuestWish,
  InvitationConfig,
} from "@/types/invitation";

interface RsvpWishesSectionProps {
  slug: string;
  defaultGuestName: string;
  rsvpConfig: InvitationConfig["rsvp"];
  showWishes: boolean;
}

const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  hadir: "Hadir",
  tidak_hadir: "Tidak Hadir",
  ragu: "Menyesuaikan",
};

export function RsvpWishesSection({
  slug,
  defaultGuestName,
  rsvpConfig,
  showWishes,
}: RsvpWishesSectionProps) {
  const [guestName, setGuestName] = useState(
    defaultGuestName === "Bapak / Ibu / Saudara/i" ? "" : defaultGuestName
  );
  const [attendance, setAttendance] = useState<AttendanceStatus>("hadir");
  const [pax, setPax] = useState(1);
  const [sessionChoice, setSessionChoice] = useState(
    rsvpConfig.sessionOptions[0] ?? ""
  );
  const [message, setMessage] = useState("");

  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Defer RSVP fetch until the guest scrolls near this section so Cover & Hero load uninterrupted
  useEffect(() => {
    if (shouldLoad) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;
    async function loadWishes() {
      setIsLoading(true);
      setLoadError(null);
      try {
        const res = await fetch(
          `/api/rsvp?slug=${encodeURIComponent(slug)}`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("fetch failed");
        const data = (await res.json()) as { wishes?: GuestWish[] };
        if (!cancelled && Array.isArray(data.wishes)) {
          setWishes(data.wishes);
        }
      } catch {
        if (!cancelled) {
          setLoadError(
            "Daftar ucapan sementara tidak dapat dimuat. Anda tetap dapat mengirim konfirmasi baru."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    loadWishes();
    return () => {
      cancelled = true;
    };
  }, [slug, shouldLoad]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setSubmitSuccess(null);

    const trimmedName = guestName.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError("Mohon isi nama lengkap minimal 2 karakter.");
      return;
    }

    if (trimmedMessage.length < 5) {
      setFormError("Mohon tuliskan ucapan atau doa singkat minimal 5 karakter.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          guestName: trimmedName,
          attendance,
          pax: attendance === "tidak_hadir" ? 0 : pax,
          sessionChoice: attendance === "tidak_hadir" ? undefined : sessionChoice,
          message: trimmedMessage,
        }),
      });
      const data = (await res.json()) as { wish?: GuestWish; error?: string };
      if (!res.ok || !data.wish) {
        setFormError(data.error || "Gagal menyimpan konfirmasi. Silakan coba lagi.");
        return;
      }
      setWishes((prev) => [data.wish as GuestWish, ...prev]);
      setMessage("");
      setSubmitSuccess(
        `Terima kasih, ${trimmedName}. Konfirmasi dan doa restu Anda telah tersimpan.`
      );
    } catch {
      setFormError("Terjadi gangguan koneksi. Silakan coba beberapa saat lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const hadirCount = wishes.filter((w) => w.attendance === "hadir").length;
  const tidakHadirCount = wishes.filter(
    (w) => w.attendance === "tidak_hadir"
  ).length;

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      aria-labelledby="heading-rsvp"
      className="sogan-dark relative overflow-hidden bg-[#24160E] px-6 pt-8 pb-16 text-[#FAF4E8]"
    >
      <div
        aria-hidden="true"
        className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.07]"
      />

      <div className="relative z-10">
        <div className="text-center">
          <h2
            id="heading-rsvp"
            data-anim="fade-up"
            className="font-display text-3xl font-semibold text-[#FAF4E8]"
          >
            Ucapkan Sesuatu
          </h2>
          <p
            data-anim="fade-up"
            className="mt-2 text-xs text-[#E8D9BE]"
          >
            Berikan ucapan harapan, doa restu, serta konfirmasi kehadiran Anda.
          </p>
        </div>

        {/* Compact 2-box live counter matching 00:50-00:51 */}
        {wishes.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg border border-[#6C4D2C] bg-[#352115] py-3">
              <p className="font-display text-2xl font-semibold text-[#D6B05C]">
                {hadirCount}
              </p>
              <p className="text-[11px] text-[#E8D9BE]">Hadir</p>
            </div>
            <div className="rounded-lg border border-[#6C4D2C] bg-[#352115] py-3">
              <p className="font-display text-2xl font-semibold text-[#FAF4E8]">
                {tidakHadirCount}
              </p>
              <p className="text-[11px] text-[#E8D9BE]">Berhalangan</p>
            </div>
          </div>
        )}

        <form
          data-anim="fade-up"
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-3.5"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-medium text-[#E8D9BE]"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Tulis nama Anda"
              required
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#C9B596] bg-[#FAF4E8] px-3.5 py-2 text-sm text-[#1F130B] placeholder:text-[#523B2B]/70"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-xs font-medium text-[#E8D9BE]"
            >
              Ucapan &amp; Doa Restu
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan doa untuk kedua mempelai..."
              required
              className="mt-1 w-full rounded-lg border border-[#C9B596] bg-[#FAF4E8] px-3.5 py-2.5 text-sm text-[#1F130B] placeholder:text-[#523B2B]/70"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-attendance"
              className="block text-xs font-medium text-[#E8D9BE]"
            >
              Konfirmasi Kehadiran
            </label>
            <select
              id="rsvp-attendance"
              value={attendance}
              onChange={(e) =>
                setAttendance(e.target.value as AttendanceStatus)
              }
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#C9B596] bg-[#FAF4E8] px-3.5 py-2 text-sm text-[#1F130B]"
            >
              <option value="hadir">Berkenan Hadir</option>
              <option value="ragu">Masih Menyesuaikan</option>
              <option value="tidak_hadir">Berhalangan Hadir</option>
            </select>
          </div>

          {attendance !== "tidak_hadir" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="rsvp-pax"
                  className="block text-xs font-medium text-[#E8D9BE]"
                >
                  Jumlah Tamu
                </label>
                <select
                  id="rsvp-pax"
                  value={pax}
                  onChange={(e) => setPax(Number(e.target.value))}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm text-[#1F130B]"
                >
                  {Array.from(
                    { length: rsvpConfig.maxPax },
                    (_, i) => i + 1
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="rsvp-session"
                  className="block text-xs font-medium text-[#E8D9BE]"
                >
                  Sesi Acara
                </label>
                <select
                  id="rsvp-session"
                  value={sessionChoice}
                  onChange={(e) => setSessionChoice(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm text-[#1F130B]"
                >
                  {rsvpConfig.sessionOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {formError && (
            <p
              role="alert"
              className="rounded-md border border-[#D6B05C] bg-[#352115] px-3.5 py-2.5 text-xs text-[#FAF4E8]"
            >
              {formError}
            </p>
          )}

          {submitSuccess && (
            <p
              role="status"
              className="rounded-md border border-[#D6B05C] bg-[#352115] px-3.5 py-2.5 text-xs text-[#FAF4E8]"
            >
              {submitSuccess}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#D6B05C] px-5 py-2.5 text-sm font-semibold text-[#1F130B] transition-colors hover:bg-[#E4C274] active:bg-[#C29B47] disabled:opacity-60"
          >
            {isSubmitting ? "Menyimpan..." : "Kirim"}
          </button>
        </form>

        {showWishes && (
          <div className="mt-8 border-t border-[#6C4D2C] pt-6">
            {isLoading && (
              <p role="status" className="text-center text-xs text-[#E8D9BE]">
                Memuat ucapan tamu...
              </p>
            )}

            {loadError && (
              <p role="alert" className="text-center text-xs text-[#FAF4E8]">
                {loadError}
              </p>
            )}

            {!isLoading && wishes.length === 0 && (
              <p className="text-center text-xs leading-relaxed text-[#E8D9BE]">
                Belum ada ucapan yang masuk. Jadilah tamu pertama yang
                mengirimkan doa restu melalui formulir di atas.
              </p>
            )}

            {!isLoading && wishes.length > 0 && (
              <ul className="space-y-4">
                {wishes.map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-[#6C4D2C]/60 pb-4 last:border-b-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#D6B05C]">
                        {item.guestName}
                      </p>
                      <span className="rounded bg-[#352115] px-2 py-0.5 text-[11px] text-[#E8D9BE]">
                        {ATTENDANCE_LABELS[item.attendance]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FAF4E8]">
                      {item.message}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#E8D9BE]/80">
                      {item.createdAt}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
