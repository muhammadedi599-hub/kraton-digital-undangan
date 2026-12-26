"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { InvitationConfig } from "@/types/invitation";

interface GiftSectionProps {
  gifts: InvitationConfig["gifts"];
}

export function GiftSection({ gifts }: GiftSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const hasMountedRef = useRef(false);

  // Recalculate downstream ScrollTrigger positions when the gift panel expands or collapses
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [expanded]);

  async function handleCopy(id: string, value: string) {
    setCopyError(null);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2600);
    } catch {
      setCopyError("Gagal menyalin otomatis. Silakan salin nomor secara manual.");
    }
  }

  return (
    <section
      id="kado"
      aria-labelledby="heading-kado"
      className="sogan-dark relative overflow-hidden bg-[#24160E] px-6 pt-14 pb-10 text-center text-[#FAF4E8]"
    >
      <div
        aria-hidden="true"
        className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.07]"
      />

      <div className="relative z-10">
        <h2
          id="heading-kado"
          data-anim="fade-up"
          className="font-display text-3xl font-semibold text-[#FAF4E8]"
        >
          Tanda Kasih
        </h2>
        <p
          data-anim="fade-up"
          className="mx-auto mt-3 max-w-[330px] text-xs leading-relaxed text-[#E8D9BE]"
        >
          {gifts.introText}
        </p>

        <div data-anim="scale-in">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="gift-cards-panel"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#FAF4E8] px-7 py-2.5 text-xs font-semibold text-[#1F130B] shadow transition-colors hover:bg-[#EFE5D3] active:bg-[#E4D5BC]"
          >
            {expanded ? "Tutup Rekening" : "Buka Amplop Digital"}
          </button>
        </div>

        {copyError && (
          <p
            role="alert"
            className="mt-4 rounded-md border border-[#D6B05C] bg-[#352115] px-3 py-2 text-xs text-[#FAF4E8]"
          >
            {copyError}
          </p>
        )}

        {expanded && (
          <div
            id="gift-cards-panel"
            className="mt-6 space-y-4 text-left"
          >
            {gifts.accounts.map((account) => {
              const isCopied = copiedId === account.id;
              return (
                <div
                  key={account.id}
                  className="relative overflow-hidden rounded-2xl border border-[#C9B596] bg-[#FAF4E8] p-5 text-[#1F130B] shadow-lg"
                >
                  <div
                    aria-hidden="true"
                    className="batik-tint-light pointer-events-none absolute inset-0 opacity-[0.05]"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      {/* Metallic ATM chip visual */}
                      <div
                        aria-hidden="true"
                        className="h-7 w-10 rounded-md border border-[#8A631A] bg-[#D6B05C]/70"
                      />
                      <span className="font-display text-lg font-bold tracking-wide text-[#785312]">
                        {account.bankName}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-lg font-semibold tracking-wider text-[#1F130B]">
                      {account.accountNumber}
                    </p>

                    <div className="mt-3 flex items-end justify-between gap-3">
                      <p className="text-xs font-medium uppercase tracking-wide text-[#523B2B]">
                        {account.accountHolder}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            account.id,
                            account.accountNumber.replace(/\s+/g, "")
                          )
                        }
                        className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-md bg-[#785312] px-4 py-1.5 text-xs font-semibold text-[#FAF4E8] transition-colors hover:bg-[#5E400D]"
                      >
                        {isCopied ? "Tersalin" : "Salin"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-[#C9B596] bg-[#FAF4E8] p-5 text-center text-[#1F130B] shadow-lg">
              <p className="font-display text-lg font-semibold text-[#785312]">
                Kirim Hadiah Fisik
              </p>
              <p className="mt-2 text-xs font-semibold text-[#1F130B]">
                {gifts.physicalAddress.recipientName}
              </p>
              <p className="mt-0.5 text-xs text-[#523B2B]">
                Telp: {gifts.physicalAddress.phone}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#523B2B]">
                {gifts.physicalAddress.address}
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    "physical-address",
                    `${gifts.physicalAddress.recipientName}, ${gifts.physicalAddress.address}`
                  )
                }
                className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#785312] px-5 py-1.5 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#EFE5D3]"
              >
                {copiedId === "physical-address"
                  ? "Alamat Tersalin"
                  : "Salin Alamat"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
