/** @format */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ================== Rekomendasi aset publik ==================
   letakkan di /public:
   - /og-cover.jpg   -> 1200x630 (1.91:1) untuk social preview
   - /favicon.ico
   - /apple-touch-icon.png (512x512 atau 180x180 square)
   - /hamdi.jpg      -> foto profil (rasio 1:1) untuk JSON-LD
============================================================== */

const site = "https://hamdisholahudin.my.id";
const name = "Hamdi Sholahudin";
const ogImage = "/Person.png"; // saran ganti dari /Person.png ke rasio 1200x630

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Hamdi Sholahudin | Hardware Engineer Portfolio",
    template: "%s | Hamdi Sholahudin - Hardware Engineer",
  },
  description:
    "Portfolio of Hamdi Sholahudin, a hardware engineer specializing in embedded systems, PCB design, and IoT solutions.",
  keywords: [
    "Hamdi Sholahudin",
    "hardware engineer",
    "embedded systems",
    "PCB design",
    "IoT solutions",
    "hardware portfolio",
    "IoT Enthusiast",
    "C++ hardware",
    "Python hardware",
    "IoT developer",
    "embedded hardware",
    "Microcontroller programming",
    "hardware projects",
    "hardware engineer portfolio",
  ],
  openGraph: {
    title: "Hamdi Sholahudin | Hardware Engineer Portfolio",
    description:
      "Explore the portfolio of Hamdi Sholahudin — building cutting-edge hardware solutions, embedded systems, and IoT devices.",
    url: site,
    siteName: "Hamdi Sholahudin | Hardware Portfolio",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Hamdi Sholahudin Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamdi Sholahudin | Hardware Engineer Portfolio",
    description:
      "Hardware engineer specializing in embedded systems, PCB design, and IoT solutions. Explore the projects now.",
    images: [ogImage],
    creator: "@progjoki",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png", // standar iOS
  },
  authors: [{ name, url: site }],
  generator: "Next.js",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: { index: true, follow: true, noimageindex: false },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    alternateName: ["Hamdi S", "Hamdi Sholahudin"],
    url: site,
    image: `${site}/Hamdi_picture.png`,
    jobTitle: "Hardware Engineer",
    sameAs: [
      "https://github.com/HamdiSholahudin",
      "https://www.linkedin.com/in/hamdi-sholahudin",
      "https://www.instagram.com/hamdi_sholahudin",
      "https://gitlab.com/HamdiSholahudin",
    ],
  };

  // JSON-LD: WebSite (brand signal + optional sitelinks searchbox)
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Hamdi Sholahudin Portfolio",
    url: site,
    // potentialAction: {
    //   "@type": "SearchAction",
    //   target: `${site}/search?q={search_term_string}`,
    //   "query-input": "required name=search_term_string"
    // }
  };

  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />

        {/* Structured Data */}
        <Script
          id='ld-person'
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script
          id='ld-website'
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
