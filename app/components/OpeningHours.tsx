"use client";

import { motion } from "framer-motion";
import { Zap, Beer, Coffee, Music, Mic2, Disc, Drum, Clock, Sun, Star } from "lucide-react";

const HOURS = [
    { day: "SATURDAY", time: "1:30 PM - 03:00 AM", icon: Music },
    { day: "SUNDAY", time: "1:30 PM - 03:00 AM", icon: Disc },
    { day: "MONDAY", time: "1:30 PM - 03:00 AM", icon: Mic2 },
    { day: "TUESDAY", time: "1:30 PM - 03:00 AM", icon: Drum },
    { day: "WEDNESDAY", time: "1:30 PM - 03:00 AM", icon: Music },
    { day: "THURSDAY", time: "1:30 PM - 03:00 AM", icon: Zap },
    { day: "FRIDAY", time: "1:30 PM - 03:00 AM", icon: Beer }
];

const SPECIALS = [
    {
        title: "HAPPY HOURS",
        time: "Daily 1:30 PM - 8:00 PM",
        description: "Premium sips at rock-bottom prices. The ultimate pre-show vibe.",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
        icon: Beer
    },
    {
        title: "POWER LUNCH",
        time: "Mon - Fri",
        description: "Fuel your day with our high-octane 3-course business lunch.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
        icon: Zap
    },
    {
        title: "SUNDAY BRUNCH",
        time: "1:30 PM - 5:30 PM",
        description: "Live music, unlimited bites, and an electric Sunday community.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
        icon: Star
    }
];

export default function OpeningHours() {
    return (
        <section id="hours" className="py-32 bg-black relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="text-accent font-medium uppercase tracking-[0.4em] text-xs mb-4 block">
                        Availability & Offers
                    </span>
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase">
                        TIME TO <span className="gold-text">ROCK</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-12 mb-32">
                    {SPECIALS.map((special, index) => (
                        <motion.div
                            key={special.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group relative min-h-[280px] md:min-h-[480px] lg:h-[500px] rounded-[1.5rem] md:rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl"
                        >
                            {/* Background Image */}
                            <img
                                src={special.image}
                                alt={special.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-4 md:p-10 flex flex-col justify-end">
                                <div className="mb-3 md:mb-6 w-8 h-8 md:w-14 md:h-14 rounded-lg md:rounded-2xl bg-accent flex items-center justify-center text-black shadow-2xl shadow-accent/50 group-hover:scale-110 transition-transform duration-500">
                                    <special.icon className="w-4 h-4 md:w-6 md:h-6" />
                                </div>
                                <h3 className="text-sm md:text-3xl font-black text-white mb-1 md:mb-2 tracking-tighter uppercase">{special.title}</h3>
                                <p className="text-accent text-[8px] md:text-sm font-black tracking-widest mb-1 md:mb-4">{special.time}</p>
                                <p className="text-gray-400 text-[10px] md:text-sm font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2 md:line-clamp-none">
                                    {special.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    {/* Schedule */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-12 tracking-tighter">
                            STANDARD <span className="gold-text">SCHEDULE</span>
                        </h2>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="glass-premium p-6 md:p-16 rounded-[2rem] md:rounded-[4rem] border-white/5 shadow-2xl relative overflow-hidden"
                        >
                            <div className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-2 relative z-10">
                                {HOURS.map((item, index) => (
                                    <div
                                        key={item.day}
                                        className="flex flex-col justify-center py-4 border-b border-white/5 last:border-0 md:last:border-b md:flex-row md:justify-between md:items-center md:py-5 group transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-2 md:gap-4 mb-1 md:mb-0">
                                            <item.icon className="w-3 h-3 md:w-4 md:h-4 text-accent/40 group-hover:text-accent transition-colors" />
                                            <span className="text-white/40 text-[8px] md:text-[10px] font-black tracking-[0.2em] md:tracking-[0.4em] uppercase group-hover:text-accent transition-colors">
                                                {item.day}
                                            </span>
                                        </div>
                                        <span className="text-white text-[10px] md:text-sm font-bold tracking-tight md:tracking-widest group-hover:gold-text">
                                            {item.time}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10"></div>
                        </motion.div>
                    </motion.div>

                    {/* Vibe Images */}
                    <div className="grid grid-cols-2 gap-6 relative">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            <div className="rounded-3xl overflow-hidden aspect-square">
                                <img
                                    src="https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=1974&auto=format&fit=crop"
                                    alt="Daytime Vibe"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="rounded-3xl overflow-hidden aspect-[3/4]">
                                <img
                                    src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1935&auto=format&fit=crop"
                                    alt="Interior"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-6 pt-12"
                        >
                            <div className="rounded-3xl overflow-hidden aspect-[3/4]">
                                <img
                                    src="https://images.unsplash.com/photo-1569924995012-c4c706bfcd51?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                    alt="Evening Vibe"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="rounded-3xl overflow-hidden aspect-square">
                                <img
                                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
                                    alt="Lounge"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
