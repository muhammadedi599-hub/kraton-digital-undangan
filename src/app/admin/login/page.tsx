"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa email dan password Anda.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Koneksi terganggu. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="sogan-dark flex min-h-screen items-center justify-center bg-[#24160E] px-5 py-10 text-[#FAF4E8]">
      <div className="w-full max-w-sm rounded-2xl border border-[#6C4D2C] bg-[#352115] p-7 shadow-2xl">
        <div className="text-center">
          <img
            src="/images/gunungan-cutout.webp"
            alt=""
            aria-hidden="true"
            width={900}
            height={1200}
            className="mx-auto h-20 w-auto object-contain"
          />
          <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D6B05C]">
            Kraton Digital Studio
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#FAF4E8]">
            Masuk Panel Vendor
          </h1>
          <p className="mt-1.5 text-xs text-[#E8D9BE]">
            Gunakan akun admin yang terdaftar di Supabase Authentication.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold text-[#E8D9BE]"
            >
              Email Admin
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@domain.com"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3.5 py-2 text-sm text-[#1F130B] placeholder:text-[#523B2B]/70"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-[#E8D9BE]"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C9B596] bg-[#FAF4E8] px-3.5 py-2 text-sm text-[#1F130B] placeholder:text-[#523B2B]/70"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-md border border-[#D6B05C] bg-[#24160E] px-3.5 py-2.5 text-xs text-[#FAF4E8]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#D6B05C] px-5 py-2.5 text-sm font-semibold text-[#1F130B] transition-colors hover:bg-[#E4C274] disabled:opacity-60"
          >
            {isLoading ? "Memeriksa Akun..." : "Masuk ke Studio"}
          </button>
        </form>
      </div>
    </div>
  );
}
