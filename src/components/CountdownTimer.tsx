"use client";

import { useEffect, useRef, useState } from "react";
import type { WeddingEvent } from "@/types/invitation";
import { buildGoogleCalendarUrl, downloadIcsFile } from "@/lib/calendar";

interface CountdownTimerProps {
  event: WeddingEvent;
  coupleTitle: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer({ event, coupleTitle }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);
  const [icsDownloaded, setIcsDownloaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Only tick every second while the countdown is visible on screen
  useEffect(() => {
    const el = containerRef.current;
    let timer: number | null = null;

    const startTicking = () => {
      setRemaining(computeRemaining(event.dateIso));
      if (timer !== null) return;
      timer = window.setInterval(() => {
        setRemaining(computeRemaining(event.dateIso));
      }, 1000);
    };

    const stopTicking = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    if (!el || typeof IntersectionObserver === "undefined") {
      startTicking();
      return stopTicking;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startTicking();
        } else {
          stopTicking();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      stopTicking();
    };
  }, [event.dateIso]);

  const googleUrl = buildGoogleCalendarUrl(event, coupleTitle);

  const units = [
    { label: "Hari", value: remaining ? String(remaining.days).padStart(2, "0") : "--" },
    { label: "Jam", value: remaining ? String(remaining.hours).padStart(2, "0") : "--" },
    { label: "Menit", value: remaining ? String(remaining.minutes).padStart(2, "0") : "--" },
    { label: "Detik", value: remaining ? String(remaining.seconds).padStart(2, "0") : "--" },
  ];

  function handleDownloadIcs() {
    downloadIcsFile(event, coupleTitle);
    setIcsDownloaded(true);
    window.setTimeout(() => setIcsDownloaded(false), 3000);
  }

  return (
    <div ref={containerRef} className="text-center">
      <h2
        data-anim="fade-up"
        className="font-display text-3xl font-semibold text-[#FAF4E8]"
      >
        Save The Date
      </h2>
      <p
        data-anim="fade-up"
        className="mx-auto mt-2 max-w-[300px] text-xs leading-relaxed text-[#E8D9BE]"
      >
        Dengan penuh syukur, kami menanti hari istimewa untuk berbagi kebahagiaan
        bersama Bapak, Ibu, dan Saudara sekalian.
      </p>

      {remaining?.isPast ? (
        <p
          data-anim="fade-up"
          className="mt-6 rounded-lg border border-[#6C4D2C] bg-[#352115] px-4 py-3 text-xs text-[#FAF4E8]"
        >
          Rangkaian acara telah berlangsung. Terima kasih atas doa restu Anda.
        </p>
      ) : (
        <div
          data-anim="stagger-group"
          aria-live="off"
          className="mt-6 grid grid-cols-4 gap-2"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              data-anim-item
              className="rounded-lg border border-[#6C4D2C] bg-[#352115]/90 px-2 py-3"
            >
              <span className="block font-display text-2xl font-semibold tabular-nums text-[#D6B05C]">
                {unit.value}
              </span>
              <span className="mt-0.5 block text-[11px] text-[#E8D9BE]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <div
        data-anim="stagger-group"
        className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
      >
        <a
          data-anim-item
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D6B05C] px-5 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#E4C274] active:bg-[#C29B47]"
        >
          Google Calendar
        </a>
        <button
          data-anim-item
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D6B05C] px-5 py-2 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#352115]"
        >
          {icsDownloaded ? "File .ics Terunduh" : "Unduh Pengingat (.ics)"}
        </button>
      </div>
    </div>
  );
}
