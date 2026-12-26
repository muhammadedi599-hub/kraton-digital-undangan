"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { InvitationConfig } from "@/types/invitation";

interface GununganCoverProps {
  config: InvitationConfig;
  guestName: string;
  onOpened: () => void;
  onCoverExited?: () => void;
}

const COVER_PETALS = [
  { left: "18%", duration: "12s", delay: "0.5s", size: 6 },
  { left: "54%", duration: "15s", delay: "3s", size: 7 },
  { left: "82%", duration: "13.5s", delay: "1.8s", size: 6 },
];

export function GununganCover({
  config,
  guestName,
  onOpened,
  onCoverExited,
}: GununganCoverProps) {
  const [dismissed, setDismissed] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef(false);

  useEffect(() => {
    if (dismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [dismissed]);

  // Smooth choreographed entrance when guest first opens the invitation link
  useEffect(() => {
    if (dismissed || !rootRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline();

        tl.from(
          ".cover-canopy-left",
          { x: -42, y: -32, opacity: 0, duration: 0.95, ease: "power3.out" },
          0.05
        )
          .from(
            ".cover-canopy-right",
            { x: 42, y: -32, opacity: 0, duration: 0.95, ease: "power3.out" },
            0.05
          )
          .from(
            ".cover-peacock-left",
            { x: -45, y: 42, opacity: 0, duration: 1.0, ease: "power3.out" },
            0.15
          )
          .from(
            ".cover-peacock-right",
            { x: 45, y: 42, opacity: 0, duration: 1.0, ease: "power3.out" },
            0.15
          )
          .from(
            ".cover-portrait",
            {
              scale: 0.9,
              y: 22,
              opacity: 0,
              duration: 0.95,
              ease: "power3.out",
            },
            0.12
          )
          .from(
            ".cover-stagger",
            {
              y: 18,
              opacity: 0,
              duration: 0.72,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.28
          );
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [dismissed]);

  function handleOpen() {
    if (openingRef.current || dismissed) return;
    openingRef.current = true;
    onOpened();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !rootRef.current) {
      setDismissed(true);
      onCoverExited?.();
      return;
    }

    // Freeze all nested CSS animations before sliding up so Android GPU
    // composites the cover as one flat texture at 60fps (no opacity overdraw).
    rootRef.current.classList.add("cover-exiting");

    gsap.to(rootRef.current, {
      yPercent: -102,
      duration: 0.85,
      ease: "power3.inOut",
      force3D: true,
      onComplete: () => {
        setDismissed(true);
        onCoverExited?.();
      },
    });
  }

  if (dismissed) return null;

  const firstPartner =
    config.couple.order === "bride-first"
      ? config.couple.bride.nickname
      : config.couple.groom.nickname;
  const secondPartner =
    config.couple.order === "bride-first"
      ? config.couple.groom.nickname
      : config.couple.bride.nickname;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Pernikahan Adat Jawa"
      className="fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#1A0F09] will-change-transform lg:justify-end"
    >
      {/* Portrait 430px Cover Stage aligned over the right storybook column on desktop */}
      <div className="relative flex h-full w-full max-w-[430px] flex-col items-center justify-center overflow-hidden bg-[#F6EFE2] text-[#1F130B] shadow-2xl">
        {/* Visible Mount Merapi & Pendopo watercolor backdrop with subtle slow breathe */}
        <img
          src="/images/kraton-scenery.webp"
          alt=""
          aria-hidden="true"
          width={756}
          height={1344}
          fetchPriority="high"
          className="scenery-breathe pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_72%] opacity-78 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6EFE2]/45 via-[#F6EFE2]/25 to-[#F6EFE2]/72"
        />

        {/* Delicate drifting melati petals */}
        {config.theme.enableMelatiParticles && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[8] overflow-hidden"
          >
            {COVER_PETALS.map((petal, idx) => (
              <span
                key={idx}
                className="melati-petal absolute -top-4 rounded-full bg-[#FAF4E8] shadow-sm"
                style={{
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${petal.size * 1.35}px`,
                  animationDuration: petal.duration,
                  animationDelay: petal.delay,
                }}
              />
            ))}
          </div>
        )}

        {/* Top-left & Top-right swaying Beringin & Ronce Melati canopy */}
        <div
          aria-hidden="true"
          className="cover-canopy-left pointer-events-none absolute -top-2 -left-2 z-10 w-[165px]"
        >
          <img
            src="/images/canopy-beringin.webp"
            alt=""
            width={1024}
            height={1024}
            className="canopy-breeze-left h-auto w-full object-contain opacity-92 select-none"
          />
        </div>
        <div
          aria-hidden="true"
          className="cover-canopy-right pointer-events-none absolute -top-2 -right-2 z-10 w-[165px]"
        >
          <div className="-scale-x-100">
            <img
              src="/images/canopy-beringin.webp"
              alt=""
              width={1024}
              height={1024}
              className="canopy-breeze-right h-auto w-full object-contain opacity-92 select-none"
            />
          </div>
        </div>

        {/* Bottom-left & Bottom-right swaying Royal Peacocks & Melati */}
        <div
          aria-hidden="true"
          className="cover-peacock-left pointer-events-none absolute -bottom-4 -left-6 z-10 w-[205px]"
        >
          <img
            src="/images/peacock-melati.webp"
            alt=""
            width={1024}
            height={1024}
            className="sway-left h-auto w-full object-contain select-none"
          />
        </div>
        <div
          aria-hidden="true"
          className="cover-peacock-right pointer-events-none absolute -right-6 -bottom-4 z-10 w-[205px]"
        >
          <div className="-scale-x-100">
            <img
              src="/images/peacock-melati.webp"
              alt=""
              width={1024}
              height={1024}
              className="sway-right h-auto w-full object-contain select-none"
            />
          </div>
        </div>

        {/* Main Cover Content */}
        <div className="relative z-20 flex w-full flex-col items-center px-7 pb-6 text-center">
          <img
            src="/images/gebyok-ornament.webp"
            alt=""
            aria-hidden="true"
            width={1256}
            height={187}
            className="cover-stagger mb-2.5 h-auto w-[230px] max-w-[76%] object-contain select-none"
          />

          <p className="cover-stagger text-[11px] font-semibold tracking-[0.22em] uppercase text-[#785312]">
            {config.cover.javaneseHeading}
          </p>

          {/* Framed couple portrait photo (uses uploaded coverPhotoUrl or Javanese demo illustration) */}
          <div className="cover-portrait mt-3.5 rounded-[28px] border-2 border-[#FAF4E8] bg-[#FAF4E8]/92 p-1.5 shadow-[0_14px_34px_rgba(36,22,14,0.18)] ring-1 ring-[#C9B596]">
            <div className="relative h-[220px] w-[174px] overflow-hidden rounded-[22px] bg-[#F6EFE2]">
              <img
                src={config.cover.coverPhotoUrl || "/images/couple-demo.webp"}
                alt={`Foto pasangan ${firstPartner} dan ${secondPartner}`}
                width={768}
                height={1024}
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <h1 className="cover-stagger mt-4 font-script text-5xl leading-none text-[#1F130B]">
            {firstPartner} &amp; {secondPartner}
          </h1>

          <p className="cover-stagger mt-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#523B2B]">
            {config.cover.guestPrefix}
          </p>
          <p className="cover-stagger mt-0.5 font-display text-2xl font-semibold text-[#1F130B]">
            {guestName}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className="cover-stagger mt-5 inline-flex min-h-[46px] min-w-[216px] items-center justify-center rounded-full bg-[#785312] px-8 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF4E8] shadow-md transition-colors hover:bg-[#5E400D] active:bg-[#493109]"
          >
            {config.cover.buttonLabel}
          </button>

          {config.isDemo && (
            <p className="cover-stagger mt-3 max-w-[200px] text-[11px] leading-snug font-medium text-[#523B2B]">
              Ilustrasi demo adat Jawa (siap diganti foto mempelai asli)
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
