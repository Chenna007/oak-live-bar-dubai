"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const BACKGROUND_IMAGES = [
    "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=2070&auto=format&fit=crop", // Elegant Fine Dining
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2070&auto=format&fit=crop", // Sophisticated Bar
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop", // Atmospheric Lounge
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop"  // Dubai Skyline Vibe
];

export default function Hero() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Slideshow */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('${BACKGROUND_IMAGES[currentImage]}')`,
                    }}
                >
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>
                </motion.div>
            </AnimatePresence>

            {/* Content Container */}
            <div className="relative z-20 text-center px-6 max-w-5xl">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-accent font-medium tracking-[0.3em] uppercase mb-6 block text-xs md:text-sm"
                >
                    Dubai's Ultimate Live Music Venue
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-[4.5rem] md:text-9xl font-black text-white mb-6 md:mb-8 tracking-tighter leading-[0.9] md:leading-none"
                >
                    OAK LIVE <br />
                    <span className="gold-text">
                        BAR
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light"
                >
                    NU METAL. LIVE. LOUD. 🤘
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <a
                        href="https://www.google.com/maps/place/Oak+Live+Bar/@25.1144559,55.1971394,3a,75y,90t/data=!3m8!1e2!3m6!1sAF1QipPZc739S1lN6PqBHjZ0Lmoq5oTY8cKtXmuXQ3Fb!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fp%2FAF1QipPZc739S1lN6PqBHjZ0Lmoq5oTY8cKtXmuXQ3Fb%3Dw137-h195-k-no!7i1414!8i2000!4m16!1m8!3m7!1s0x3e5f6b146315bfa7:0x63f2f6932c5060a2!2sOak+Live+Bar!8m2!3d25.1144979!4d55.1971995!10e9!16s%2Fg%2F11spnqff3p!3m6!1s0x3e5f6b146315bfa7:0x63f2f6932c5060a2!8m2!3d25.1144979!4d55.1971995!10e9!16s%2Fg%2F11spnqff3p?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto bg-accent hover:bg-white text-black px-12 py-6 md:py-5 rounded-full font-black transition-all duration-500 hover:tracking-widest shadow-2xl shadow-accent/20 text-center uppercase text-[11px] tracking-[0.2em] min-h-[64px] flex items-center justify-center"
                    >
                        Explore Menu
                    </a>
                    <a
                        href="#contact"
                        className="w-full sm:w-auto glass-premium hover:bg-white/10 text-white px-12 py-6 md:py-5 rounded-full font-black transition-all duration-500 hover:border-accent text-center relative z-20 cursor-pointer border border-white/10 uppercase text-[11px] tracking-[0.2em] min-h-[64px] flex items-center justify-center"
                    >
                        Secure Table
                    </a>
                </motion.div>
            </div>

            {/* Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent z-10"></div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 z-10"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-accent to-transparent"></div>
            </motion.div>
        </section>
    );
}
