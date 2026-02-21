"use client";

import { useEffect } from "react";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import LiveEvents from "./components/LiveEvents";
import MenuSection from "./components/MenuSection";
import OpeningHours from "./components/OpeningHours";
import ReviewSection from "./components/ReviewSection";
import ContactForm from "./components/ContactForm";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  useEffect(() => {
    // Reset scroll to top on mount (refresh)
    window.scrollTo(0, 0);

    // Optional: Force it if the browser tries to restore scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <main className="bg-black text-white min-h-screen">
      <Hero />
      <AboutSection />
      <LiveEvents />
      <MenuSection />
      <OpeningHours />
      <ReviewSection />
      <ContactForm />
      <MapSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}