"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/types/invitation";

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="galeri"
      aria-labelledby="heading-galeri"
      className="relative bg-[#F6EFE2] px-5 py-14 text-center"
    >
      <h2
        id="heading-galeri"
        data-anim="fade-up"
        className="font-display text-3xl font-semibold text-[#785312]"
      >
        Galeri Foto
      </h2>

      {/* Tight 2-column + full-width featured portrait grid matching 00:36-00:41 */}
      <div className="gallery-collage mt-7 grid grid-cols-2 gap-3">
        {items.map((item, idx) => {
          const isFeaturedLast =
            items.length >= 3 && idx === items.length - 1 && items.length % 2 === 1;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              className={`gallery-scatter-item group relative overflow-hidden rounded-2xl border border-[#C9B596] bg-[#24160E] text-center shadow-sm transition-transform hover:scale-[1.01] ${
                isFeaturedLast ? "col-span-2 aspect-[4/3]" : "aspect-[3/4]"
              }`}
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  width={600}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-4">
                  <div
                    aria-hidden="true"
                    className="batik-tint-light absolute inset-0 opacity-15"
                  />
                  <span className="relative z-10 font-display text-base font-semibold text-[#D6B05C]">
                    {item.placeholderLabel}
                  </span>
                  <span className="relative z-10 mt-1 text-[11px] text-[#E8D9BE]">
                    Ketuk untuk pratinjau
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${activeItem.caption}`}
          className="sogan-dark fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F09]/92 p-4"
        >
          <div className="w-full max-w-[390px] rounded-2xl border border-[#6C4D2C] bg-[#24160E] p-4 text-[#FAF4E8]">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-xs text-[#E8D9BE]">
                {activeIndex + 1} / {items.length}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] px-3.5 text-xs font-semibold text-[#FAF4E8] hover:border-[#D6B05C]"
              >
                Tutup
              </button>
            </div>

            <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-[#1A0F09]">
              {activeItem.imageUrl ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.caption}
                  width={900}
                  height={1200}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div
                    aria-hidden="true"
                    className="batik-tint-light absolute inset-0 opacity-15"
                  />
                  <p className="relative z-10 font-display text-xl font-semibold text-[#D6B05C]">
                    {activeItem.placeholderLabel}
                  </p>
                  <p className="relative z-10 mt-2 text-xs text-[#E8D9BE]">
                    {activeItem.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + items.length) % items.length)
                }
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] px-4 text-xs font-semibold text-[#FAF4E8] hover:border-[#D6B05C]"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#6C4D2C] px-4 text-xs font-semibold text-[#FAF4E8] hover:border-[#D6B05C]"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
