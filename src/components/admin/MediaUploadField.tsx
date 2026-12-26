"use client";

import { useId, useState } from "react";

interface MediaUploadFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  accept: string;
  kind: "image" | "audio";
  helperText?: string;
}

export function MediaUploadField({
  label,
  value,
  onChange,
  accept,
  kind,
  helperText,
}: MediaUploadFieldProps) {
  const inputId = useId();
  const fileId = useId();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Gagal mengunggah file.");
        return;
      }
      onChange(data.url);
    } catch {
      setError("Koneksi terganggu saat mengunggah file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-xs font-semibold text-[#1F130B]">
        {label}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            kind === "image"
              ? "/uploads/foto.jpg atau URL gambar"
              : "/uploads/gending.mp3 (kosongkan untuk Gending bawaan)"
          }
          className="min-h-[44px] flex-1 rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3 py-2 text-sm text-[#1F130B] placeholder:text-[#523B2B]/65"
        />

        <label
          htmlFor={fileId}
          className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-[#785312] bg-[#EFE5D3] px-4 py-2 text-xs font-semibold text-[#1F130B] transition-colors hover:bg-[#E4D5BC] ${
            uploading ? "opacity-60" : ""
          }`}
        >
          {uploading ? "Mengunggah..." : "Unggah File"}
        </label>
        <input
          id={fileId}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          disabled={uploading}
          className="sr-only"
        />
      </div>

      {helperText && <p className="text-xs text-[#523B2B]">{helperText}</p>}

      {error && (
        <p role="alert" className="text-xs font-medium text-[#785312]">
          {error}
        </p>
      )}

      {kind === "image" && value && (
        <div className="flex items-center gap-3 pt-1">
          <img
            src={value}
            alt={`Pratinjau ${label}`}
            width={64}
            height={64}
            className="h-14 w-14 rounded-md border border-[#C9B596] object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="min-h-[36px] text-xs font-medium text-[#785312] underline underline-offset-4 hover:text-[#1F130B]"
          >
            Hapus gambar
          </button>
        </div>
      )}

      {kind === "audio" && value && (
        <div className="flex items-center gap-3 pt-1">
          <audio controls src={value} className="h-9 max-w-[240px]" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="min-h-[36px] text-xs font-medium text-[#785312] underline underline-offset-4 hover:text-[#1F130B]"
          >
            Pakai Gending bawaan
          </button>
        </div>
      )}
    </div>
  );
}
