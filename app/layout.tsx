import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://otzaria-digital.co.uk"),
  title: {
    default: "Otzaria Digital | Technology, Marketing & Growth",
    template: "%s | Otzaria Digital",
  },
  description:
    "Technology, branding, digital marketing and content production built for measurable commercial growth.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Otzaria Digital",
    title: "Otzaria Digital | Intelligence, commercialised.",
    description:
      "Technology, branding, digital marketing and content production built for measurable commercial growth.",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Otzaria Digital — Intelligence, commercialised.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Otzaria Digital | Intelligence, commercialised.",
    description:
      "Technology, branding, digital marketing and content production built for measurable commercial growth.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
