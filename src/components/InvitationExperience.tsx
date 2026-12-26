"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CouplePerson, InvitationConfig } from "@/types/invitation";
import { GamelanAudioController } from "@/lib/gamelanAudio";
import { GununganCover } from "@/components/GununganCover";
import { WayangScrollProgress } from "@/components/WayangScrollProgress";
import { JavaneseArchFrame } from "@/components/JavaneseArchFrame";
import { PhilosophyPopover } from "@/components/PhilosophyPopover";
import { CountdownTimer } from "@/components/CountdownTimer";
import { GallerySection } from "@/components/GallerySection";
import { GiftSection } from "@/components/GiftSection";
import { RsvpWishesSection } from "@/components/RsvpWishesSection";

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== "undefined") {
  ScrollTrigger.config({ ignoreMobileResize: true });
}

interface InvitationExperienceProps {
  config: InvitationConfig;
  guestName: string;
}

const MELATI_PETALS = [
  { left: "14%", duration: "13s", delay: "0s", size: 7 },
  { left: "40%", duration: "15s", delay: "2.5s", size: 6 },
  { left: "68%", duration: "14s", delay: "1s", size: 7 },
  { left: "86%", duration: "16s", delay: "3.5s", size: 6 },
];

export function InvitationExperience({
  config,
  guestName,
}: InvitationExperienceProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [coverExited, setCoverExited] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ambientPaused, setAmbientPaused] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const audioRef = useRef<GamelanAudioController | null>(null);

  // Pause Hero ambient animations while scrolled off-screen to save mobile GPU/battery
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroEl.classList.toggle("hero-offscreen", !entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    audioRef.current = new GamelanAudioController(config.audio.src);
    return () => {
      audioRef.current?.destroy();
      audioRef.current = null;
    };
  }, [config.audio.src]);

  // Pre-position Hero 2.5D layers before Cover opens to prevent any initial flash
  useEffect(() => {
    if (!canvasRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.set(".scene-bg-scenery", { scale: 1.48, force3D: true });
        gsap.set(".scene-gapura", { scale: 1.45, opacity: 0.65, force3D: true });
        gsap.set(".scene-canopy-left", { x: -42, y: -32, opacity: 0, force3D: true });
        gsap.set(".scene-canopy-right", { x: 42, y: -32, opacity: 0, force3D: true });
        gsap.set(".scene-wayang-left", { x: -55, y: 34, opacity: 0, force3D: true });
        gsap.set(".scene-wayang-right", { x: 55, y: 34, opacity: 0, force3D: true });
        gsap.set(".scene-peacock-left", { x: -52, y: 68, scale: 0.88, opacity: 0, force3D: true });
        gsap.set(".scene-peacock-right", { x: 52, y: 68, scale: 0.88, opacity: 0, force3D: true });
        gsap.set(".scene-arch-card", { opacity: 0 });
        gsap.set(".arch-crest", { scale: 0.35, opacity: 0 });
        gsap.set([".arch-stroke-outer", ".arch-stroke-inner"], { strokeDashoffset: 1 });
        gsap.set(".arch-fill-clip-rect", { attr: { height: 0 } });
        gsap.set(".arch-card-fill", { opacity: 0 });
        gsap.set(".arch-content-item", { y: 16, opacity: 0 });
      }, canvasRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  // Pure GPU-composited 2.5D Opening Timeline (zero onUpdate DOM queries)
  // Below-the-fold ScrollTriggers are deferred until curtain split completes so mobile stays 60fps.
  useEffect(() => {
    if (!isOpened || !canvasRef.current) return;

    const mm = gsap.matchMedia();
    let deferTimer: number | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const openCtx = gsap.context(() => {
        // Start Gunungan curtain split at 0.45s as Cover glides past the lower half
        const openTl = gsap.timeline({ delay: 0.45 });

        // 1. Gunungan curtains + synced left/right golden rim-light lines (pure GPU tweens)
        openTl
          .to(
            [".scene-curtain-left", ".scene-edge-glow-left"],
            {
              xPercent: -112,
              rotation: -6,
              duration: 1.55,
              ease: "power2.inOut",
              force3D: true,
            },
            0
          )
          .to(
            [".scene-curtain-right", ".scene-edge-glow-right"],
            {
              xPercent: 112,
              rotation: 6,
              duration: 1.55,
              ease: "power2.inOut",
              force3D: true,
            },
            0
          )
          .to(
            [".scene-curtain-left", ".scene-curtain-right"],
            { opacity: 0, duration: 0.45, ease: "power1.out" },
            1.1
          )
          // Rim-light lines fade in as curtains crack open, then dissolve cleanly
          .fromTo(
            [".scene-edge-glow-left", ".scene-edge-glow-right"],
            { opacity: 0 },
            { opacity: 0.92, duration: 0.65, ease: "power2.out" },
            0.05
          )
          .to(
            [".scene-edge-glow-left", ".scene-edge-glow-right"],
            { opacity: 0, duration: 0.65, ease: "power2.in" },
            0.85
          )
          // Center golden light beam swells with opening width then dissolves
          .fromTo(
            ".scene-light-beam",
            { scaleX: 0.04, opacity: 0.15 },
            {
              scaleX: 1.15,
              opacity: 0.78,
              duration: 0.85,
              ease: "power2.out",
              force3D: true,
            },
            0.05
          )
          .to(
            ".scene-light-beam",
            { scaleX: 1.55, opacity: 0, duration: 0.75, ease: "power2.in", force3D: true },
            0.9
          )
          .fromTo(
            ".scene-light-halo",
            { scale: 0.4, opacity: 0.12 },
            {
              scale: 1.15,
              opacity: 0.72,
              duration: 0.85,
              ease: "power2.out",
              force3D: true,
            },
            0.05
          )
          .to(
            ".scene-light-halo",
            { scale: 1.5, opacity: 0, duration: 0.75, ease: "power2.in", force3D: true },
            0.9
          )
          // Release 6 full-screen opening overlay GPU textures once curtains and light dissolve
          .set(
            [
              ".scene-curtain-left",
              ".scene-curtain-right",
              ".scene-light-halo",
              ".scene-light-beam",
              ".scene-edge-glow-left",
              ".scene-edge-glow-right",
            ],
            { display: "none" },
            1.7
          )
          // 2. Smooth 2.5D zoom-out of Mount Merapi scenery & Gebyok Gapura (no bottom edge cut)
          .to(
            ".scene-bg-scenery",
            { scale: 1.0, duration: 2.0, ease: "power2.out", force3D: true },
            0.08
          )
          .to(
            ".scene-gapura",
            { scale: 1.0, opacity: 1, duration: 2.05, ease: "power2.out", force3D: true },
            0.1
          )
          // 3. Beringin canopy, Wayang & Peacocks glide cleanly into place
          .to(
            [".scene-canopy-left", ".scene-canopy-right"],
            { x: 0, y: 0, opacity: 0.96, duration: 1.1, ease: "power3.out", force3D: true },
            0.75
          )
          .to(
            [".scene-wayang-left", ".scene-wayang-right"],
            { x: 0, y: 0, opacity: 0.95, duration: 0.95, ease: "power3.out", force3D: true },
            1.15
          )
          .to(
            [".scene-peacock-left", ".scene-peacock-right"],
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              force3D: true,
            },
            1.28
          )
          // 4. Stepped Kraton gold arch draws from top to bottom after brief scenic view
          .to(".scene-arch-card", { opacity: 1, duration: 0.12 }, 2.15)
          .to(
            ".arch-crest",
            { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.6)" },
            2.18
          )
          .to(
            ".arch-stroke-outer",
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            2.28
          )
          .to(
            ".arch-stroke-inner",
            { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
            2.38
          )
          .to(
            ".arch-fill-clip-rect",
            { attr: { height: 460 }, duration: 0.8, ease: "power2.out" },
            2.62
          )
          .to(
            ".arch-card-fill",
            { opacity: 1, duration: 0.6, ease: "power1.out" },
            2.62
          )
          .to(
            ".arch-content-item",
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
              force3D: true,
            },
            2.9
          );
      }, canvasRef);

      let scrollCtx: gsap.Context | null = null;
      deferTimer = window.setTimeout(() => {
        if (!canvasRef.current) return;
        scrollCtx = gsap.context(() => {
          // Replay subtle zoom-out & gold list draw when user scrolls back to Hero
          ScrollTrigger.create({
            trigger: "#pembuka",
            start: "top 65%",
            end: "bottom 20%",
            onEnterBack: () => {
              const replayTl = gsap.timeline();
              replayTl
                .fromTo(
                  ".scene-bg-scenery",
                  { scale: 1.18 },
                  { scale: 1.0, duration: 0.95, ease: "power2.out", force3D: true, overwrite: "auto" },
                  0
                )
                .fromTo(
                  ".scene-gapura",
                  { scale: 1.2 },
                  { scale: 1.0, duration: 1.0, ease: "power2.out", force3D: true, overwrite: "auto" },
                  0
                )
                .fromTo(
                  ".arch-crest",
                  { scale: 0.4, opacity: 0 },
                  { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)", overwrite: "auto" },
                  0.05
                )
                .fromTo(
                  ".arch-stroke-outer",
                  { strokeDashoffset: 1 },
                  { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", overwrite: "auto" },
                  0.1
                )
                .fromTo(
                  ".arch-stroke-inner",
                  { strokeDashoffset: 1 },
                  { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut", overwrite: "auto" },
                  0.18
                )
                .fromTo(
                  ".arch-fill-clip-rect",
                  { attr: { height: 0 } },
                  { attr: { height: 460 }, duration: 0.7, ease: "power2.out", overwrite: "auto" },
                  0.38
                )
                .fromTo(
                  ".arch-content-item",
                  { y: 14, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out", force3D: true, overwrite: "auto" },
                  0.55
                );
            },
          });

          gsap.from(".quote-monogram", {
            y: 26,
            scale: 0.86,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: "#doa-pembuka",
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".quote-body", {
            y: 38,
            opacity: 0,
            duration: 0.9,
            delay: 0.14,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: "#doa-pembuka",
              start: "top 85%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".quote-source", {
            y: 22,
            opacity: 0,
            duration: 0.75,
            delay: 0.28,
            ease: "power2.out",
            force3D: true,
            scrollTrigger: {
              trigger: "#doa-pembuka",
              start: "top 85%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".salam-reveal", {
            y: 30,
            scale: 0.96,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".salam-reveal",
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".intro-reveal", {
            y: 34,
            opacity: 0,
            duration: 0.85,
            delay: 0.14,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".intro-reveal",
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".couple-scatter-first", {
            x: -44,
            y: 30,
            rotation: -3,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".couple-scatter-first",
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".couple-scatter-second", {
            x: 44,
            y: 30,
            rotation: 3,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".couple-scatter-second",
              start: "top 90%",
              end: "bottom 10%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".wayang-unite-left", {
            x: -70,
            rotation: -6,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".wayang-stage",
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.from(".wayang-unite-right", {
            x: 70,
            rotation: 6,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: ".wayang-stage",
              start: "top 92%",
              end: "bottom 8%",
              toggleActions: "play reverse play reverse",
            },
          });

          gsap.utils.toArray<HTMLElement>(".event-scatter-card").forEach((card, i) => {
            gsap.from(card, {
              x: i % 2 === 0 ? -36 : 36,
              y: 42,
              rotation: i % 2 === 0 ? -2.5 : 2.5,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          gsap.utils.toArray<HTMLElement>(".story-chapter").forEach((item, i) => {
            gsap.from(item, {
              y: 32,
              x: i % 2 === 0 ? -22 : 22,
              opacity: 0,
              duration: 0.75,
              ease: "power2.out",
              force3D: true,
              scrollTrigger: {
                trigger: item,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          const collageOffsets = [
            { x: -34, y: 28, rotation: -4 },
            { x: 34, y: 24, rotation: 4 },
            { x: -28, y: 34, rotation: 3 },
            { x: 28, y: 34, rotation: -3 },
            { x: 0, y: 38, rotation: 0 },
          ];
          gsap.utils.toArray<HTMLElement>(".gallery-scatter-item").forEach((el, i) => {
            const preset = collageOffsets[i % collageOffsets.length];
            gsap.from(el, {
              x: preset.x,
              y: preset.y,
              rotation: preset.rotation,
              scale: 0.92,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          gsap.from(".tancep-kayon-gunungan", {
            y: 72,
            scale: 0.88,
            opacity: 0,
            duration: 1.0,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: "#penutup",
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.utils.toArray<HTMLElement>("[data-anim='fade-up']").forEach((el) => {
            gsap.from(el, {
              y: 30,
              opacity: 0,
              duration: 0.78,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-anim='scale-in']").forEach((el) => {
            gsap.from(el, {
              scale: 0.86,
              y: 20,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-anim='stagger-group']").forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>("[data-anim-item]");
            if (items.length === 0) return;
            gsap.from(items, {
              y: 26,
              scale: 0.92,
              opacity: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: "power3.out",
              force3D: true,
              scrollTrigger: {
                trigger: group,
                start: "top 92%",
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
              },
            });
          });

          ScrollTrigger.refresh();
        }, canvasRef);
      }, 1750);

      return () => {
        if (deferTimer !== null) window.clearTimeout(deferTimer);
        openCtx.revert();
        scrollCtx?.revert();
      };
    });

    return () => mm.revert();
  }, [isOpened]);

  async function handleCoverOpened() {
    setIsOpened(true);
    if (config.audio.enabled && audioRef.current) {
      const started = await audioRef.current.start();
      setIsPlaying(started);
    }
  }

  async function handleToggleAudio() {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      const started = await audioRef.current.start();
      setIsPlaying(started);
    }
  }

  const orderedCouple: [CouplePerson, CouplePerson] = useMemo(() => {
    return config.couple.order === "bride-first"
      ? [config.couple.bride, config.couple.groom]
      : [config.couple.groom, config.couple.bride];
  }, [config.couple]);

  const primaryEvent =
    config.events.find((e) => e.isPrimaryCountdown) ?? config.events[0];

  const heroDateDots = useMemo(() => {
    if (!primaryEvent?.dateIso) return "14 . 11 . 2027";
    const d = new Date(primaryEvent.dateIso);
    if (Number.isNaN(d.getTime())) return primaryEvent.displayDate;
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd} . ${mm} . ${yyyy}`;
  }, [primaryEvent]);

  const coupleTitle = `${orderedCouple[0].nickname} & ${orderedCouple[1].nickname}`;
  const monogramFirst = orderedCouple[0].nickname.charAt(0).toUpperCase();
  const monogramSecond = orderedCouple[1].nickname.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#1A0F09] text-[#1F130B]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#24160E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF4E8]"
      >
        Lompat ke isi undangan
      </a>

      <GununganCover
        config={config}
        guestName={guestName}
        onOpened={handleCoverOpened}
        onCoverExited={() => setCoverExited(true)}
      />

      {coverExited && <WayangScrollProgress />}

      <div className="mx-auto flex min-h-screen w-full justify-center lg:justify-between">
        {/* Desktop Left Sticky Showcase Panel */}
        <aside
          aria-label="Ringkasan undangan"
          className="sogan-dark relative hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-1 lg:flex-col lg:items-center lg:justify-center lg:overflow-hidden lg:border-r lg:border-[#6C4D2C]/50 lg:bg-[#24160E] lg:p-12 lg:text-center lg:text-[#FAF4E8]"
        >
          <div
            aria-hidden="true"
            className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.07]"
          />
          <div
            aria-hidden="true"
            className="blencong-glow pointer-events-none absolute inset-0 opacity-80"
          />

          <div className="relative z-10 flex max-w-md flex-col items-center">
            <img
              src="/images/gunungan-cutout.webp"
              alt=""
              aria-hidden="true"
              width={900}
              height={1200}
              className="h-56 w-auto object-contain drop-shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
            />
            <p className="mt-6 text-xs font-semibold tracking-[0.22em] uppercase text-[#D6B05C]">
              {config.cover.javaneseHeading}
            </p>
            <p className="mt-3 font-script text-6xl text-[#FAF4E8]">
              {coupleTitle}
            </p>
            <p className="mt-2 text-sm text-[#E8D9BE]">
              {config.cover.dateSummary}
            </p>

            <nav
              aria-label="Navigasi babak undangan"
              className="mt-8 flex flex-wrap justify-center gap-2"
            >
              {config.sections.couple && (
                <a
                  href="#mempelai"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#6C4D2C] bg-[#352115]/80 px-4 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
                >
                  Mempelai
                </a>
              )}
              {config.sections.events && (
                <a
                  href="#acara"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#6C4D2C] bg-[#352115]/80 px-4 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
                >
                  Acara
                </a>
              )}
              {config.sections.gallery && (
                <a
                  href="#galeri"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#6C4D2C] bg-[#352115]/80 px-4 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
                >
                  Galeri
                </a>
              )}
              {config.sections.gift && (
                <a
                  href="#kado"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#6C4D2C] bg-[#352115]/80 px-4 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
                >
                  Tanda Kasih
                </a>
              )}
              {config.sections.rsvp && (
                <a
                  href="#rsvp"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-[#6C4D2C] bg-[#352115]/80 px-4 text-xs font-medium text-[#E8D9BE] transition-colors hover:border-[#D6B05C] hover:text-[#FAF4E8]"
                >
                  RSVP
                </a>
              )}
            </nav>
          </div>
        </aside>

        {/* Main 430px Portrait Storybook Invitation Canvas */}
        <div
          ref={canvasRef}
          className="relative w-full max-w-[430px] overflow-x-clip bg-[#F6EFE2] shadow-[0_0_60px_rgba(0,0,0,0.45)]"
        >
          {/* Ambient melati petals mounted only after Cover exits (keeps Cover slide 60fps) */}
          {coverExited && config.theme.enableMelatiParticles && !ambientPaused && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-y-0 right-0 z-20 w-full max-w-[430px] overflow-hidden sm:left-1/2 sm:-translate-x-1/2 lg:left-auto lg:translate-x-0"
            >
              {MELATI_PETALS.map((petal, idx) => (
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

          <main id="konten-utama" className="relative">
            {/* Babak 1: 6-Layer 2.5D Theatrical Stage (stable 100svh prevents mobile address-bar jump) */}
            {config.sections.hero && (
              <header
                id="pembuka"
                ref={heroRef}
                className="relative flex h-[100svh] min-h-[640px] max-h-[860px] flex-col items-center justify-center overflow-hidden bg-[#F6EFE2] px-5 pt-10 pb-20 text-center"
              >
                {/* Layer 1 (z-0): Oversized Misty Kraton & Mount Merapi Backdrop (prevents bottom cut-off) */}
                <img
                  src="/images/kraton-scenery.webp"
                  alt="Pemandangan cat air Gunung Merapi dan Pendopo Kraton Jawa"
                  width={640}
                  height={1138}
                  className="scene-bg-scenery pointer-events-none absolute -top-[6%] left-0 z-0 h-[118%] w-full object-cover object-bottom will-change-transform select-none"
                />

                {/* Layer 2 (z-10): Transparent Carved Gebyok Archway */}
                <img
                  src="/images/gapura-gebyok.webp"
                  alt=""
                  aria-hidden="true"
                  width={640}
                  height={1138}
                  className="scene-gapura pointer-events-none absolute -top-[2%] left-0 z-10 h-[104%] w-full object-cover object-top will-change-transform select-none"
                />

                {/* Top Canopy (z-15): Overhanging Beringin & Hanging Ronce Melati swaying softly */}
                <div
                  aria-hidden="true"
                  className="scene-canopy-left pointer-events-none absolute -top-2 -left-2 z-[15] w-[210px]"
                >
                  <img
                    src="/images/canopy-beringin.webp"
                    alt=""
                    width={1024}
                    height={1024}
                    className={`canopy-breeze-left h-auto w-full object-contain select-none ${
                      ambientPaused ? "motion-paused" : ""
                    }`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="scene-canopy-right pointer-events-none absolute -top-2 -right-2 z-[15] w-[210px]"
                >
                  <div className="-scale-x-100">
                    <img
                      src="/images/canopy-beringin.webp"
                      alt=""
                      width={1024}
                      height={1024}
                      className={`canopy-breeze-right h-auto w-full object-contain select-none ${
                        ambientPaused ? "motion-paused" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Layer 4 (z-20): Center Ornate Javanese Gold Arch Frame nested cleanly inside Gapura */}
                <div className="scene-arch-card relative z-20 mt-14 w-full">
                  <JavaneseArchFrame glintPaused={ambientPaused || !isOpened}>
                    <p className="arch-content-item text-[10px] font-semibold tracking-[0.22em] uppercase text-[#785312]">
                      Pawiwahan
                    </p>
                    <h2 className="arch-content-item mt-3 font-script text-[44px] leading-tight text-[#1F130B]">
                      {orderedCouple[0].nickname}
                      <span className="block text-2xl text-[#785312]">&amp;</span>
                      {orderedCouple[1].nickname}
                    </h2>
                    <p className="arch-content-item mt-3 text-xs font-semibold tracking-[0.22em] text-[#523B2B]">
                      {heroDateDots}
                    </p>
                    <a
                      href="#acara"
                      className="arch-content-item mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#785312] px-6 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase text-[#FAF4E8] shadow-sm transition-colors hover:bg-[#5E400D]"
                    >
                      Save The Date
                    </a>
                  </JavaneseArchFrame>
                </div>

                {/* Layer 6 (z-25): Transparent Wayang Kamajaya (left) & Kamaratih (right) flanking lower sides */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-14 z-[25] flex items-end justify-between px-1"
                >
                  <div className="scene-wayang-left w-[155px] overflow-hidden">
                    <img
                      src="/images/wayang-couple.webp"
                      alt=""
                      width={1280}
                      height={720}
                      className="h-auto w-[310px] max-w-none object-contain select-none"
                    />
                  </div>
                  <div className="scene-wayang-right flex w-[155px] justify-end overflow-hidden">
                    <img
                      src="/images/wayang-couple.webp"
                      alt=""
                      width={1280}
                      height={720}
                      className="h-auto w-[310px] max-w-none object-contain select-none"
                    />
                  </div>
                </div>

                {/* Layer 5 (z-30): Swaying Royal Peacocks & Ronce Melati framing front bottom-left & bottom-right */}
                <div
                  aria-hidden="true"
                  className="scene-peacock-left pointer-events-none absolute -bottom-5 -left-6 z-30 w-[225px]"
                >
                  <img
                    src="/images/peacock-melati.webp"
                    alt=""
                    width={1024}
                    height={1024}
                    className={`sway-left h-auto w-full object-contain select-none ${
                      ambientPaused ? "motion-paused" : ""
                    }`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="scene-peacock-right pointer-events-none absolute -right-6 -bottom-5 z-30 w-[225px]"
                >
                  <div className="-scale-x-100">
                    <img
                      src="/images/peacock-melati.webp"
                      alt=""
                      width={1024}
                      height={1024}
                      className={`sway-right h-auto w-full object-contain select-none ${
                        ambientPaused ? "motion-paused" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Dynamic Golden Light emerging from behind the splitting Gunungan (GPU-safe, no blend/blur lag) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[32] flex items-center justify-center overflow-hidden"
                >
                  <div
                    className="scene-light-halo absolute h-[88%] w-[420px] rounded-full opacity-0 will-change-transform"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 50%, rgba(255, 250, 228, 0.88) 0%, rgba(235, 196, 108, 0.45) 38%, rgba(214, 176, 92, 0.1) 64%, rgba(214, 176, 92, 0) 78%)",
                    }}
                  />
                  <div
                    className="scene-light-beam absolute h-full w-[72%] opacity-0 will-change-transform"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,244,210,0) 0%, rgba(255,248,224,0.75) 50%, rgba(255,244,210,0) 100%)",
                    }}
                  />

                  {/* Two golden rim-light lines locked to the left & right Gunungan cut edges */}
                  <div className="scene-edge-glow-left absolute inset-0 flex items-center justify-center opacity-0 will-change-transform">
                    <div
                      className="h-[92%] w-7 -translate-x-1"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(235,196,108,0) 0%, rgba(235,196,108,0.8) 55%, rgba(255,252,238,0.95) 80%, rgba(255,252,238,0) 100%)",
                      }}
                    />
                  </div>
                  <div className="scene-edge-glow-right absolute inset-0 flex items-center justify-center opacity-0 will-change-transform">
                    <div
                      className="h-[92%] w-7 translate-x-1"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(255,252,238,0) 0%, rgba(255,252,238,0.95) 20%, rgba(235,196,108,0.8) 45%, rgba(235,196,108,0) 100%)",
                      }}
                    />
                  </div>
                </div>

                {/* Layer 3 (z-35): Two Transparent Gunungan Curtains (GPU-composited, no drop-shadow lag) */}
                <div
                  aria-hidden="true"
                  className="scene-curtain-left pointer-events-none absolute inset-0 z-[35] flex items-center justify-center will-change-transform"
                  style={{ clipPath: "inset(0 50% 0 0)" }}
                >
                  <img
                    src="/images/gunungan-cutout.webp"
                    alt=""
                    width={680}
                    height={907}
                    className="h-[92%] w-auto max-w-none object-contain select-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="scene-curtain-right pointer-events-none absolute inset-0 z-[35] flex items-center justify-center will-change-transform"
                  style={{ clipPath: "inset(0 0 0 50%)" }}
                >
                  <img
                    src="/images/gunungan-cutout.webp"
                    alt=""
                    width={680}
                    height={907}
                    className="h-[92%] w-auto max-w-none object-contain select-none"
                  />
                </div>
              </header>
            )}

            {/* Babak 2: Interlocking Monogram & Quote Band (00:15-00:18) */}
            {config.sections.hero && (
              <section
                id="doa-pembuka"
                aria-label="Doa dan ayat pembuka"
                className="sogan-dark relative z-30 overflow-hidden bg-[#24160E] px-7 py-14 text-center text-[#FAF4E8]"
              >
                <div
                  aria-hidden="true"
                  className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.07]"
                />
                <div className="relative z-10">
                  <div className="quote-monogram mx-auto inline-flex items-center gap-2 border-y border-[#D6B05C]/60 px-5 py-1.5 font-display text-3xl font-semibold tracking-[0.18em] text-[#D6B05C]">
                    <span>{monogramFirst}</span>
                    <span className="text-lg text-[#FAF4E8]">|</span>
                    <span>{monogramSecond}</span>
                  </div>

                  <blockquote className="quote-body mt-6 text-xs leading-relaxed text-[#E8D9BE]">
                    &ldquo;{config.opening.quote}&rdquo;
                  </blockquote>
                  <p className="quote-source mt-4 text-xs font-semibold tracking-wider text-[#D6B05C]">
                    ({config.opening.quoteSource})
                  </p>
                </div>
              </section>
            )}

            {/* Babak 3: Profil Mempelai Vertical Portrait Flow (00:18-00:24) */}
            {config.sections.couple && (
              <section
                id="mempelai"
                aria-labelledby="heading-mempelai"
                className="relative overflow-hidden bg-[#F6EFE2] px-6 pt-14 pb-10 text-center"
              >
                <div
                  aria-hidden="true"
                  className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.05]"
                />

                <div className="relative z-10">
                  <p className="salam-reveal font-display text-lg font-semibold text-[#785312]">
                    {config.opening.salam}
                  </p>
                  <p className="intro-reveal mx-auto mt-3 max-w-[320px] text-xs leading-relaxed text-[#523B2B]">
                    {config.opening.introText}
                  </p>

                  <h2 id="heading-mempelai" className="sr-only">
                    Profil Kedua Mempelai
                  </h2>

                  {/* Mempelai 1 */}
                  <article className="couple-scatter-first mt-9 flex flex-col items-center">
                    <div className="rounded-[26px] border border-[#C9B596] bg-[#FAF4E8] p-2 shadow-md">
                      <div className="relative flex h-[230px] w-[186px] items-center justify-center overflow-hidden rounded-[20px] bg-[#24160E]">
                        {orderedCouple[0].photoUrl ? (
                          <img
                            src={orderedCouple[0].photoUrl}
                            alt={`Foto ${orderedCouple[0].fullName}`}
                            width={372}
                            height={460}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="relative flex h-full w-full flex-col items-center justify-center p-4">
                            <div
                              aria-hidden="true"
                              className="batik-tint-light absolute inset-0 opacity-20"
                            />
                            <span className="relative z-10 font-script text-5xl text-[#D6B05C]">
                              {orderedCouple[0].nickname.charAt(0)}
                            </span>
                            <span className="relative z-10 mt-2 text-[11px] text-[#FAF4E8]">
                              {orderedCouple[0].photoPlaceholderLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#785312]">
                      {orderedCouple[0].fullName}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#523B2B]">
                      {orderedCouple[0].childOrder}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1F130B]">
                      {orderedCouple[0].fatherName} &amp;{" "}
                      {orderedCouple[0].motherName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#523B2B]">
                      {orderedCouple[0].originCity}
                    </p>
                  </article>

                  <p
                    aria-hidden="true"
                    data-anim="scale-in"
                    className="my-7 font-script text-4xl text-[#785312]"
                  >
                    &amp;
                  </p>

                  {/* Mempelai 2 */}
                  <article className="couple-scatter-second flex flex-col items-center">
                    <div className="rounded-[26px] border border-[#C9B596] bg-[#FAF4E8] p-2 shadow-md">
                      <div className="relative flex h-[230px] w-[186px] items-center justify-center overflow-hidden rounded-[20px] bg-[#24160E]">
                        {orderedCouple[1].photoUrl ? (
                          <img
                            src={orderedCouple[1].photoUrl}
                            alt={`Foto ${orderedCouple[1].fullName}`}
                            width={372}
                            height={460}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="relative flex h-full w-full flex-col items-center justify-center p-4">
                            <div
                              aria-hidden="true"
                              className="batik-tint-light absolute inset-0 opacity-20"
                            />
                            <span className="relative z-10 font-script text-5xl text-[#D6B05C]">
                              {orderedCouple[1].nickname.charAt(0)}
                            </span>
                            <span className="relative z-10 mt-2 text-[11px] text-[#FAF4E8]">
                              {orderedCouple[1].photoPlaceholderLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#785312]">
                      {orderedCouple[1].fullName}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#523B2B]">
                      {orderedCouple[1].childOrder}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1F130B]">
                      {orderedCouple[1].fatherName} &amp;{" "}
                      {orderedCouple[1].motherName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#523B2B]">
                      {orderedCouple[1].originCity}
                    </p>
                  </article>

                  {/* Symmetrical Wayang Kamajaya-Kamaratih uniting at bottom */}
                  <div className="wayang-stage relative mx-auto mt-10 aspect-[16/9] w-full overflow-hidden">
                    <img
                      src="/images/wayang-couple.webp"
                      alt="Ilustrasi Wayang Kamajaya dan Kamaratih"
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="wayang-unite-left absolute inset-0 h-full w-full object-contain"
                      style={{ clipPath: "inset(0 50% 0 0)" }}
                    />
                    <img
                      src="/images/wayang-couple.webp"
                      alt=""
                      aria-hidden="true"
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="wayang-unite-right absolute inset-0 h-full w-full object-contain"
                      style={{ clipPath: "inset(0 0 0 50%)" }}
                    />
                  </div>

                  {config.sections.philosophyTooltips && (
                    <div data-anim="fade-up" className="mt-3 flex justify-center">
                      <PhilosophyPopover
                        title="Kamajaya & Kamaratih"
                        description="Dalam pewayangan Jawa, Batara Kamajaya dan Dewi Kamaratih adalah simbol kesetiaan, keharmonisan, dan cinta kasih sejati dalam rumah tangga."
                      />
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Babak 4: Save The Date & Portrait Event Cards (00:25-00:31) */}
            {(config.sections.countdown || config.sections.events) && (
              <section
                id="acara"
                aria-labelledby="heading-acara"
                className="sogan-dark relative overflow-hidden bg-[#24160E] px-5 py-14 text-[#FAF4E8]"
              >
                <div
                  aria-hidden="true"
                  className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.07]"
                />

                <div className="relative z-10">
                  {config.sections.countdown && primaryEvent && (
                    <CountdownTimer
                      event={primaryEvent}
                      coupleTitle={coupleTitle}
                    />
                  )}

                  {config.sections.events && (
                    <div className="mt-10 space-y-5">
                      <h2 id="heading-acara" className="sr-only">
                        Rangkaian Prosesi dan Jadwal Acara
                      </h2>

                      {config.events.map((event) => (
                        <article
                          key={event.id}
                          className="event-scatter-card relative overflow-hidden rounded-2xl border border-[#C9B596] bg-[#FAF4E8] p-2.5 text-center text-[#1F130B] shadow-xl"
                        >
                          <div
                            aria-hidden="true"
                            className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.05]"
                          />

                          <div className="relative z-10 rounded-xl border border-[#C59B42]/70 px-5 py-7">
                            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#785312]">
                              {event.javaneseTitle}
                            </p>
                            <h3 className="mt-2 font-display text-3xl font-semibold text-[#1F130B]">
                              {event.name}
                            </h3>

                            <img
                              src="/images/gebyok-ornament.webp"
                              alt=""
                              aria-hidden="true"
                              width={1200}
                              height={220}
                              loading="lazy"
                              decoding="async"
                              className="mx-auto my-3 h-auto w-[210px] max-w-[80%] object-contain"
                            />

                            <p className="text-xs font-semibold tracking-wider uppercase text-[#785312]">
                              {event.displayDate}
                            </p>
                            <p className="mt-1.5 text-xs text-[#523B2B]">
                              Pukul {event.startTime} s.d. {event.endTime}{" "}
                              {event.timezone}
                            </p>

                            <p className="mt-4 text-xs font-semibold text-[#1F130B]">
                              {event.venueName}
                            </p>
                            <p className="mx-auto mt-1 max-w-[270px] text-xs leading-relaxed text-[#523B2B]">
                              {event.address}
                            </p>

                            {event.dresscode && (
                              <p className="mt-2 text-[11px] font-medium text-[#785312]">
                                Busana: {event.dresscode}
                              </p>
                            )}

                            <div className="mt-5 flex flex-col items-center gap-2.5">
                              <a
                                href={event.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#785312] px-6 py-2 text-xs font-semibold text-[#FAF4E8] transition-colors hover:bg-[#5E400D]"
                              >
                                Lihat Lokasi
                              </a>

                              {config.sections.philosophyTooltips && (
                                <PhilosophyPopover
                                  title={event.name}
                                  description={event.philosophyNote}
                                />
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Babak 5: Love Story Clean Editorial Flow (00:32-00:35) */}
            {config.sections.loveStory && config.loveStory.length > 0 && (
              <section
                id="kisah"
                aria-labelledby="heading-kisah"
                className="relative overflow-hidden bg-[#F6EFE2] px-7 py-14 text-center"
              >
                <div
                  aria-hidden="true"
                  className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.05]"
                />
                <div className="relative z-10">
                  <p
                    data-anim="fade-up"
                    className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#785312]"
                  >
                    Lakon Tresna
                  </p>
                  <h2
                    id="heading-kisah"
                    data-anim="fade-up"
                    className="mt-1 font-display text-3xl font-semibold text-[#1F130B]"
                  >
                    Kisah Cinta
                  </h2>

                  <ol className="mt-8 space-y-7">
                    {config.loveStory.map((chapter) => (
                      <li key={chapter.id} className="story-chapter">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#785312]">
                          {chapter.year}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold text-[#1F130B]">
                          {chapter.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#523B2B]">
                          {chapter.narrative}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            )}

            {/* Babak 6: Galeri Foto (00:36-00:41) */}
            {config.sections.gallery && config.gallery.length > 0 && (
              <GallerySection items={config.gallery} />
            )}

            {/* Babak 7: Tanda Kasih / Wedding Gift (00:42-00:49) */}
            {config.sections.gift && <GiftSection gifts={config.gifts} />}

            {/* Babak 8: Ucapkan Sesuatu / RSVP (00:50-00:52) */}
            {config.sections.rsvp && (
              <RsvpWishesSection
                slug={config.slug}
                defaultGuestName={guestName}
                rsvpConfig={config.rsvp}
                showWishes={config.sections.wishes}
              />
            )}

            {/* Babak 9: Turut Mengundang */}
            {config.sections.turutMengundang && (
              <section
                aria-labelledby="heading-turut"
                className="bg-[#EFE5D3] px-6 py-10 text-center"
              >
                <h2
                  id="heading-turut"
                  data-anim="fade-up"
                  className="font-display text-2xl font-semibold text-[#785312]"
                >
                  Turut Mengundang
                </h2>
                <div
                  data-anim="stagger-group"
                  className="mt-4 space-y-4 text-xs text-[#1F130B]"
                >
                  <div data-anim-item>
                    <p className="font-semibold text-[#785312]">
                      Keluarga Mempelai Wanita
                    </p>
                    <ul className="mt-1 space-y-1 text-[#523B2B]">
                      {config.turutMengundang.brideFamily.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </div>
                  <div data-anim-item>
                    <p className="font-semibold text-[#785312]">
                      Keluarga Mempelai Pria
                    </p>
                    <ul className="mt-1 space-y-1 text-[#523B2B]">
                      {config.turutMengundang.groomFamily.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {/* Babak Penutup: Tancep Kayon & Couple Closing (00:54-00:57) */}
            {config.sections.closing && (
              <footer
                id="penutup"
                className="relative overflow-hidden bg-[#F6EFE2] px-6 pt-14 pb-24 text-center"
              >
                <img
                  src="/images/kraton-scenery.webp"
                  alt=""
                  aria-hidden="true"
                  width={756}
                  height={1344}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 select-none"
                />

                {/* Bottom Peacock & Melati transparent framing */}
                <img
                  src="/images/peacock-melati.webp"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute -bottom-5 -left-6 z-10 w-[195px] object-contain select-none"
                />
                <img
                  src="/images/peacock-melati.webp"
                  alt=""
                  aria-hidden="true"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute -right-6 -bottom-5 z-10 w-[195px] -scale-x-100 object-contain select-none"
                />

                <div className="relative z-20 flex flex-col items-center">
                  <div className="tancep-kayon-gunungan">
                    <img
                      src="/images/gunungan-cutout.webp"
                      alt="Gunungan Tancep Kayon penutup undangan adat Jawa"
                      width={900}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      className="h-44 w-auto object-contain"
                    />
                  </div>

                  <p
                    data-anim="fade-up"
                    className="mt-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#785312]"
                  >
                    Tancep Kayon
                  </p>

                  <p
                    data-anim="fade-up"
                    className="mt-3 font-display text-lg leading-relaxed text-[#1F130B] italic"
                  >
                    {config.closing.javaneseClosing}
                  </p>

                  <p
                    data-anim="fade-up"
                    className="mt-3 text-xs leading-relaxed text-[#523B2B]"
                  >
                    {config.closing.indonesianClosing}
                  </p>

                  <p
                    data-anim="scale-in"
                    className="mt-5 font-script text-4xl text-[#785312]"
                  >
                    {coupleTitle}
                  </p>
                  <p
                    data-anim="fade-up"
                    className="mt-1 text-[11px] text-[#523B2B]"
                  >
                    {config.closing.familySignature}
                  </p>

                  {config.sections.philosophyTooltips && (
                    <div data-anim="fade-up" className="mt-5">
                      <PhilosophyPopover
                        title="Tancep Kayon"
                        description="Dalam pagelaran wayang kulit, Tancep Kayon adalah penancapan Gunungan di tengah kelir sebagai tanda lakon selesai dengan damai, selamat, dan penuh berkah."
                      />
                    </div>
                  )}

                  {config.showVendorWatermark && (
                    <p className="mt-6 text-[11px] font-medium text-[#523B2B]">
                      Undangan digital adat Jawa oleh {config.vendorName}
                    </p>
                  )}

                  {/* Discreet footer accessibility & audio controls so the stage stays unobstructed */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#523B2B]">
                    {config.audio.enabled && (
                      <button
                        type="button"
                        onClick={handleToggleAudio}
                        aria-pressed={isPlaying}
                        className="min-h-[36px] underline decoration-[#C9B596] underline-offset-4 transition-colors hover:text-[#1F130B]"
                      >
                        {isPlaying ? "Jeda Gending" : "Putar Gending"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setAmbientPaused((prev) => !prev)}
                      aria-pressed={ambientPaused}
                      className="min-h-[36px] underline decoration-[#C9B596] underline-offset-4 transition-colors hover:text-[#1F130B]"
                    >
                      {ambientPaused ? "Aktifkan Gerak Ornamen" : "Mode Tenang"}
                    </button>
                  </div>
                </div>
              </footer>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
