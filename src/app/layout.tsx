/** @format */

import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Hamdi Sholahudin | Hardware Engineer Portfolio",
    template: "%s | Hamdi Sholahudin - Hardware Engineer",
    template_reference:
      "%s | Danendra Clevero Ananda - Robotics Software Engineer",
  },
  description:
    "Portfolio of Hamdi Sholahudin, a hardware engineer specializing in embedded systems, PCB design, and IoT solutions.",
  keywords: [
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
    "robotics software",
    "Hamdi Sholahudin",
    "cleverrobotics.dev",
    "hardware projects",
    "hardware engineer portfolio",
  ],
  openGraph: {
    title: "Hamdi Sholahudin | Hardware Engineer Portfolio",
    description:
      "Explore the portfolio of Hamdi Sholahudin — building cutting-edge hardware solutions, embedded systems, and IoT devices.",
    url: "https://hamdisholahudin.my.id",
    siteName: "Hamdi Sholahudin | Hardware Portfolio",
    images: [
      {
        url: "/graphic.png",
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
    images: ["/graphic.png"],
    creator: "@progjoki",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  authors: [{ name: "Hamdi Sholahudin", url: "https://hamdisholahudin.my.id" }],
  generator: "Next.js",
  metadataBase: new URL("https://hamdisholahudin.my.id"),
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  alternates: {
    canonical: "https://hamdisholahudin.my.id",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
