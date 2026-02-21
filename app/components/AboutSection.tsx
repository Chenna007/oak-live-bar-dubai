"use client";

import { motion } from "framer-motion";
import { Utensils, GlassWater, Music, Car, Users, ShieldCheck, Calendar, ExternalLink } from "lucide-react";

const FACILITIES = [
    { icon: Car, name: "Valet Parking", description: "Complimentary premium valet service at the hotel entrance." },
    { icon: ShieldCheck, name: "Security", description: "Professional 24/7 security for a safe live music environment." },
    { icon: Users, name: "Event Lounge", description: "Spacious areas perfect for rock celebrations and group events." }
];

export default function AboutSection() {
    return (
        <section id="about" className="py-32 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
                {/* Image Composition */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative"
                >
                    <div className="relative aspect-[4/5] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop"
                            alt="Luxury Atmosphere"
                            className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                        />
                    </div>
                    <div className="absolute -bottom-12 -right-12 w-64 aspect-square rounded-[2rem] overflow-hidden border-8 border-background hidden md:block">
                        <img
                            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
                            alt="Signature Drink"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="space-y-10"
                >
                    <div>
                        <span className="text-accent font-medium uppercase tracking-[0.4em] text-xs mb-4 block">
                            Who We Are
                        </span>
                        <h2 className="text-[3.5rem] md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.95] md:leading-none">
                            LIVE. LOUD. <br /> <span className="gold-text">OAK BAR</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed font-light mb-8">
                            Oak Live Bar delivers high-energy live performances, powerful sound systems, and an electrifying rock atmosphere. A must-visit for metal and live music lovers in Dubai, located inside Courtyard by Marriott, Al Barsha.
                        </p>
                        <div className="flex flex-wrap gap-8 items-center mb-10">
                            <div className="flex items-center gap-2">
                                <span className="text-accent text-3xl font-black">4.4</span>
                                <div className="text-accent flex gap-0.5">
                                    {"★".repeat(4)}<span className="opacity-40 text-2xl">★</span>
                                </div>
                                <span className="text-gray-500 text-xs font-medium tracking-tighter">(207 REVIEWS)</span>
                            </div>
                            <div className="h-8 w-[1px] bg-white/10"></div>
                            <div className="text-accent text-[10px] tracking-[0.3em] font-black uppercase">
                                Dine-in • Delivery
                            </div>
                        </div>

                        <a
                            href="https://calendar.google.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 px-8 py-5 rounded-full text-[10px] font-black tracking-[0.3em] transition-all duration-500 group"
                        >
                            <Calendar className="w-4 h-4 text-accent group-hover:text-black" />
                            PREVIEW MONTHLY EVENTS
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                        </a>
                    </div>

                    <div className="space-y-8">
                        <div className="flex gap-6">
                            <div className="text-accent mt-1"><Utensils className="w-6 h-6" /></div>
                            <div>
                                <h4 className="text-white font-bold tracking-widest text-xs uppercase mb-2">The Sound</h4>
                                <p className="text-gray-500 text-sm font-light">Feel the raw power of Dubai’s most happening live music venue. High energy bands and an unmatched rock atmosphere.</p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="text-accent mt-1"><GlassWater className="w-6 h-6" /></div>
                            <div>
                                <h4 className="text-white font-bold tracking-widest text-xs uppercase mb-2">The Energy</h4>
                                <p className="text-gray-500 text-sm font-light">Rock Cocktails and high-energy drinks curated for those who live life loud.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Facilities Section */}
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-accent font-medium uppercase tracking-[0.4em] text-xs mb-4 block">Elevated Services</span>
                    <h3 className="text-4xl font-black text-white tracking-tighter">OUR <span className="gold-text">FACILITIES</span></h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-12">
                    {FACILITIES.map((facility, index) => (
                        <motion.div
                            key={facility.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="glass-premium p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] text-center group hover:border-accent/30 transition-all duration-500 shadow-xl"
                        >
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-8 text-accent group-hover:bg-accent group-hover:text-black transition-all duration-500">
                                <facility.icon className="w-6 h-6 md:w-8 md:h-8" />
                            </div>
                            <h4 className="text-white font-black tracking-widest text-[9px] md:text-xs uppercase mb-2 md:mb-4">{facility.name}</h4>
                            <p className="text-gray-500 text-[11px] md:text-sm font-light leading-relaxed line-clamp-2 md:line-clamp-none">{facility.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/2 rounded-full blur-[100px] -z-10"></div>
        </section>
    );
}
