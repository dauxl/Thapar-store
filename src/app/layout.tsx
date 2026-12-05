import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Thapar Institute Store — Official Merchandise",
  description:
    "The official merchandise store of Thapar Institute of Engineering & Technology — apparel, stationery, drinkware and gifts, designed in Patiala.",
  icons: { icon: [{ url: "/favicon.png", type: "image/png" }] },
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <div className="flex items-center justify-center gap-3 px-4 pt-6">
              <span className="hidden h-px w-10 bg-primary/40 sm:block" />
              <p className="text-center font-display text-[11px] font-bold uppercase tracking-[0.2em] text-primary sm:text-sm sm:tracking-[0.28em]">
                Official Merchandise &amp; Souvenir Store
              </p>
              <span className="hidden h-px w-10 bg-primary/40 sm:block" />
            </div>
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
