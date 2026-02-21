import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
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
  title: "Oak Live Bar Dubai | Best Live Music, Rock & Metal Venue",
  description: "Dine-in at the ultimate live music destination in Al Barsha, Dubai. High-octane rock performances, curated menu, and electrified interior. Located in Courtyard by Marriott.",
  keywords: [
    "live music dubai",
    "rock bar dubai",
    "metal music dubai",
    "oak live bar al barsha",
    "live bands dubai",
    "nightlife al barsha",
    "best cocktails dubai",
    "courtyard by marriott bar"
  ],
  authors: [{ name: "Oak Live Bar" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Oak Live Bar Dubai | Live Rock & Metal Venue",
    description: "Join us at Oak Live Bar for the most electric live music experience in Al Barsha. Pure rock energy, every night.",
    url: "https://oaklivebar.com", // Replace with actual domain later
    siteName: "Oak Live Bar",
    images: [
      {
        url: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Oak Live Bar Luxury Interior",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oak Live Bar Dubai | Home of Rock & Metal",
    description: "Experience Dubai's most authentic live music venue in the heart of Al Barsha.",
    images: ["https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=1200"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
        suppressHydrationWarning
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
