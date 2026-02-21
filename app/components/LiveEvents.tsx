"use client";

import { motion } from "framer-motion";
import { Calendar, Music, ArrowRight, ExternalLink } from "lucide-react";

const EVENTS = [
    {
        title: "MIDNIGHT RIFFS",
        band: "The Thunder Jacks",
        date: "FRIDAY, FEB 28",
        time: "10:00 PM",
        description: "Pure hard rock energy to kick off the weekend. Expect heavy solos and classic anthems.",
        image: "https://images.unsplash.com/photo-1566808907623-51b8fc382454?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.com/photo-1514525253361-bee1455d0422?q=80&w=2064&auto=format&fit=crop"
    },
    {
        title: "METALLIC NIGHTS",
        band: "Iron Souls",
        date: "SATURDAY, MAR 01",
        time: "11:00 PM",
        description: "A tribute to the legends of metal. Loud, fast, and uncompromising live performance.",
        image: "https://images.unsplash.com/photo-1553819282-f334e59ec713?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fGxpdmUlMjBtdXNpY3xlbnwwfHwwfHx8MA%3D%3D-490322c27d5e?q=80&w=1953&auto=format&fit=crop"
    },
    {
        title: "ACOUSTIC REBELLION",
        band: "The Unplugged",
        date: "SUNDAY, MAR 02",
        time: "08:00 PM",
        description: "Raw acoustic versions of your favorite alternative rock tracks. Gritty but intimate.",
        image: "https://images.unsplash.com/photo-1525926477800-7a3b10316ac6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fGxpdmUlMjBtdXNpY3xlbnwwfHwwfHx8MA%3D%3D?q=80&w=2070&auto=format&fit=crop"
    }
];

export default function LiveEvents() {
    return (
        <section className="py-32 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div>
                        <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] mb-4 block opacity-80">
                            Don't Miss Out
                        </span>
                        <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
                            UPCOMING <br /> <span className="gold-text">LIVE MUSIC</span>
                        </h2>
                    </div>
                    <a
                        href="https://calendar.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-white/40 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.3em] mb-2"
                    >
                        View Full Calendar <ExternalLink className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                    {EVENTS.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group relative rounded-[1.5rem] md:rounded-[3rem] overflow-hidden glass-premium border-white/5 shadow-xl"
                        >
                            {/* Visual Header */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                                <div className="absolute top-6 left-6 px-4 py-2 bg-accent text-black rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                                    <Calendar className="w-3 h-3" />
                                    {event.date}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-4 md:p-10 space-y-4 md:space-y-6">
                                <div>
                                    <h3 className="text-base md:text-2xl font-black text-white mb-1 md:mb-2 tracking-tight group-hover:text-accent transition-colors leading-tight">
                                        {event.title}
                                    </h3>
                                    <div className="flex items-center gap-1 md:gap-2 text-accent/60 font-medium text-[8px] md:text-xs tracking-wider">
                                        <Music className="w-2 h-2 md:w-3 md:h-3" />
                                        {event.band}
                                    </div>
                                </div>

                                <p className="text-gray-400 text-[10px] md:text-sm font-light leading-relaxed line-clamp-2">
                                    {event.description}
                                </p>

                                <div className="pt-2 md:pt-4">
                                    <a
                                        href="#contact"
                                        className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-accent text-white hover:text-black py-4 md:py-5 rounded-xl md:rounded-2xl transition-all duration-500 font-black text-[8px] md:text-[10px] uppercase tracking-[0.1em] md:tracking-[0.2em] group/btn min-h-[48px] md:min-h-[64px]"
                                    >
                                        Book Now
                                        <ArrowRight className="w-3 h-3 md:w-4 md:h-4 transition-transform group-hover/btn:translate-x-1" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10"></div>
        </section>
    );
}
