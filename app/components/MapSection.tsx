"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function MapSection() {
    return (
        <section id="map" className="py-32 bg-black relative">
            <div className="max-w-7xl mx-auto px-6 text-center mb-16">
                <span className="text-accent font-medium uppercase tracking-[0.4em] text-xs mb-4 block">
                    Find Us
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter uppercase">
                    Our <span className="gold-text">Location</span>
                </h2>
                <div className="flex flex-col items-center gap-2 text-gray-400">
                    <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" />
                        Courtyard by Marriott Hotel, Al Barsha, Dubai
                    </p>
                    <p className="text-sm opacity-60">Plus Code: 457W+QV Dubai</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="aspect-video w-full rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl relative"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.923164917409!2d55.195010675379!3d25.11449787776101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b146315bfa7%3A0x63f2f6932c5060a2!2sOak%20Live%20Bar!5e0!3m2!1sen!2sae!4v1740134400000!5m2!1sen!2sae"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(1) contrast(1.1) invert(0.9) opacity(0.8)' }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </motion.div>
            </div>
        </section>
    );
}
