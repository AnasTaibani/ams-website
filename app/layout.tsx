import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Providers from "@/components/Providers";
import { SITE_URL, company } from "@/lib/site";

// Manrope variable (200–800), self-hosted and optimised by next/font:
// preloaded, font-display swap, and a size-adjusted fallback to avoid layout shift.
const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-manrope",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "kTvMDpcPBjLJJgN6KV2JqfSAWhOGmS-KbK3crnrzGJY" },
  title: {
    default: "Alphabets Marketing Solutions | The Brand Architect",
    template: "%s | Alphabets Marketing Solutions",
  },
  description:
    "Alphabets Marketing Solutions, The Brand Architect: Retail Branding, OOH Advertising, Activation, Events & Exhibitions, and Rural Marketing, executed PAN India from Mumbai.",
  openGraph: {
    siteName: company.name,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/work/exhibitions-06.webp", width: 1280, height: 853 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
          <Header />
          <main id="main" className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
