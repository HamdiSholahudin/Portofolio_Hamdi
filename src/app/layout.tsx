import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"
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
    default: "Danendra Clevero Ananda",
    template: "%s | Danendra Clevero Ananda - Robotics Software Engineer",
  },
  description:
    "Portfolio of Danendra Clevero Ananda, a robotics software engineer specializing in ROS, autonomous systems, and real-time simulation using C++ and Gazebo.",
  keywords: [
    "robotics engineer",
    "ROS developer",
    "autonomous systems",
    "robotics portfolio",
    "real-time robotics",
    "C++ robotics",
    "gazebo simulation",
    "robotics software",
    "Danendra Clevero Ananda",
    "cleverrobotics.dev",
    "robotics projects",
    "localization-free autonomy",
    "computer vision robotics",
    "robotics engineer portfolio",
  ],
  openGraph: {
    title: "Danendra Clevero Ananda | Robotics Software Engineer Portfolio",
    description:
      "Explore the portfolio of Danendra Clevero Ananda — building cutting-edge robotics software, localization-free autonomous systems, and ROS-powered simulation environments.",
    url: "https://cleverrobotics.dev",
    siteName: "Danendra Clevero Ananda | Robotics Portfolio",
    images: [
      {
        url: "/graphic.png",
        width: 1200,
        height: 630,
        alt: "Danendra Clevero Ananda Robotics Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danendra Clevero Ananda | Robotics Engineer Portfolio",
    description:
      "ROS developer building autonomous robots, real-time simulations, and computer vision systems. Dive into the projects now.",
    images: ["/graphic.png"],
    creator: "@progjoki",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  authors: [{ name: "Danendra Clevero Ananda", url: "https://cleverrobotics.dev" }],
  generator: "Next.js",
  metadataBase: new URL("https://cleverrobotics.dev"),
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
    canonical: "https://cleverrobotics.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
