import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { invitationConfig } from "@/data/invitation";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: invitationConfig.seo.title,
  description: invitationConfig.seo.description,
  openGraph: {
    title: invitationConfig.seo.title,
    description: invitationConfig.seo.description,
    type: "website",
    images: [
      {
        url: invitationConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: invitationConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: invitationConfig.seo.title,
    description: invitationConfig.seo.description,
    images: [invitationConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${greatVibes.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-[#785312] selection:text-[#FAF4E8]">
        {children}
      </body>
    </html>
  );
}
