"use client";

import { useEffect, useId, useRef, useState } from "react";

interface PhilosophyPopoverProps {
  title: string;
  description: string;
  tone?: "light" | "dark";
}

export function PhilosophyPopover({
  title,
  description,
  tone = "light",
}: PhilosophyPopoverProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const isDark = tone === "dark";

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
          isDark
            ? "border-[#6C4D2C] bg-[#352115] text-[#E8D9BE] hover:border-[#D6B05C] hover:text-[#FAF4E8] active:bg-[#462C1C]"
            : "border-[#C9B596] bg-[#EFE5D3] text-[#523B2B] hover:border-[#785312] hover:text-[#1F130B] active:bg-[#E4D5BC]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[11px] font-semibold ${
            isDark
              ? "border-[#D6B05C] text-[#D6B05C]"
              : "border-[#785312] text-[#785312]"
          }`}
        >
          i
        </span>
        <span>Makna {title}</span>
      </button>

      {open && (
        <div
          id={panelId}
          role="region"
          aria-label={`Makna filosofi ${title}`}
          className={`mt-2 max-w-sm rounded-lg border p-4 text-left text-sm leading-relaxed shadow-md ${
            isDark
              ? "border-[#6C4D2C] bg-[#352115] text-[#FAF4E8]"
              : "border-[#C9B596] bg-[#FAF4E8] text-[#1F130B]"
          }`}
        >
          <div className="mb-1.5 flex items-start justify-between gap-3">
            <p
              className={`font-display text-base font-semibold ${
                isDark ? "text-[#D6B05C]" : "text-[#785312]"
              }`}
            >
              Filosofi {title}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={`Tutup penjelasan ${title}`}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-xs font-semibold transition-colors ${
                isDark
                  ? "text-[#E8D9BE] hover:bg-[#4A2F1F]"
                  : "text-[#523B2B] hover:bg-[#EFE5D3]"
              }`}
            >
              Tutup
            </button>
          </div>
          <p className={isDark ? "text-[#E8D9BE]" : "text-[#523B2B]"}>
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
