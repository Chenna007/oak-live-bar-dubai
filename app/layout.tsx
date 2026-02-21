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
  title: "Oak Live Bar | Live Music Venue in Dubai",
  description: "Experience live metal and rock music at Oak Live Bar in Al Barsha, Dubai. Open till 3 AM. Call now to reserve.",
  keywords: ["live music", "dubai", "metal bar", "rock music", "oak live bar", "al barsha", "live music venue"],
  authors: [{ name: "Oak Live Bar" }],
  openGraph: {
    title: "Oak Live Bar | Live Music Venue in Dubai",
    description: "Experience live metal and rock music at Oak Live Bar.",
    type: "website",
    locale: "en_AE",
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
