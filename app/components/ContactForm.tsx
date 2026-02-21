"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageSquare, Calendar as CalendarIcon, Clock, ExternalLink, CheckCircle } from "lucide-react";

export default function ContactForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        guests: "2",
        date: "",
        time: "20:00",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Prepare Web3Forms data
        const formDataToSubmit = {
            access_key: "603aaeb0-2e12-4775-a188-3b47e3be1577", // User needs to replace this
            subject: `Private Booking Request: ${formData.name}`,
            from_name: "Oak Live Bar Concierge",
            to_email: "markchanna007@gmail.com",
            ...formData
        };

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(formDataToSubmit),
            });

            if (response.ok) {
                setIsSubmitted(true);
            } else {
                alert("Something went wrong. Please try again or contact us via WhatsApp.");
            }
        } catch (error) {
            console.error(error);
            alert("Error sending request. Please check your connection.");
        }
    };

    if (isSubmitted) {
        return (
            <section id="contact" className="py-20 md:py-32 bg-background relative overflow-hidden">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-premium p-16 rounded-[4rem] border-white/10 shadow-2xl"
                    >
                        <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8">
                            <CheckCircle className="w-10 h-10 text-accent" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
                            Received Your <br /> <span className="gold-text">Reservation</span>
                        </h2>
                        <p className="text-gray-400 text-lg font-light leading-relaxed mb-10">
                            Thank you, {formData.name.split(' ')[0]}! Your request has been sent to our concierge. We will contact you shortly to confirm your table.
                        </p>
                        <button
                            onClick={() => setIsSubmitted(false)}
                            className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all"
                        >
                            Make Another Booking
                        </button>
                    </motion.div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10"></div>
            </section>
        );
    }

    return (
        <section id="contact" className="py-32 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-16"
                >
                    <div>
                        <span className="text-accent font-black uppercase tracking-[0.5em] text-[10px] mb-6 block opacity-80">
                            Concierge & Reservations
                        </span>
                        <h2 className="text-4xl md:text-8xl font-black text-white mb-6 md:mb-10 tracking-tighter leading-none">
                            SECURE YOUR <br /> <span className="gold-text">EXPERIENCE</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed max-w-md font-light">
                            Join us for an evening of high-octane live music and an electrifying atmosphere. For VIP tables or private events over 10, please contact our concierge.
                        </p>
                    </div>

                    <div className="space-y-10">
                        <div className="flex items-center gap-8 group">
                            <div className="glass-premium p-5 rounded-3xl group-hover:bg-accent group-hover:text-black transition-all duration-500 text-white">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-black tracking-widest text-[10px] uppercase mb-1 opacity-60">Located At</h4>
                                <p className="text-white text-lg font-bold">Courtyard by Marriott, Al Barsha, Dubai</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-8 group">
                            <div className="glass-premium p-5 rounded-3xl group-hover:bg-accent group-hover:text-black transition-all duration-500 text-white">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-black tracking-widest text-[10px] uppercase mb-1 opacity-60">Contact Number</h4>
                                <p className="text-white text-lg font-bold">050 886 1827</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Reservation Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="glass-premium p-8 md:p-20 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl relative border-white/5"
                >
                    <form onSubmit={handleSubmit} className="space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Guest Identity</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 md:py-6 text-white focus:border-accent outline-none transition-all placeholder:text-white/10 text-lg md:text-xl font-light tracking-tight"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    required
                                    className="w-full bg-transparent border-b border-white/20 py-4 md:py-6 text-white focus:border-accent outline-none transition-all placeholder:text-white/10 text-lg md:text-xl font-light tracking-tight"
                                    placeholder="+971..."
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Atmosphere Size</label>
                                <select
                                    className="w-full bg-transparent border-b border-white/20 py-5 text-white outline-none focus:border-accent transition-all appearance-none cursor-pointer text-lg font-light"
                                    value={formData.guests}
                                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                                >
                                    <option className="bg-zinc-950">2 PERSONS</option>
                                    <option className="bg-zinc-950">4 PERSONS</option>
                                    <option className="bg-zinc-950">6 PERSONS</option>
                                    <option className="bg-zinc-950">EXCLUSIVE SUITE (10+)</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3 relative">
                                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Date</label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            required
                                            className="w-full bg-transparent border-b border-white/20 py-5 text-white outline-none focus:border-accent transition-all uppercase text-xs tracking-[0.2em] relative z-10 [color-scheme:dark]"
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                        <CalendarIcon className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none opacity-50 z-20" />
                                    </div>
                                </div>
                                <div className="space-y-3 relative">
                                    <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Time</label>
                                    <div className="relative">
                                        <input
                                            type="time"
                                            required
                                            className="w-full bg-transparent border-b border-white/20 py-5 text-white outline-none focus:border-accent transition-all uppercase text-xs tracking-[0.2em] relative z-10 [color-scheme:dark]"
                                            value={formData.time}
                                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                        />
                                        <Clock className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none opacity-50 z-20" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] ml-1">Special Message</label>
                            <textarea
                                className="w-full bg-transparent border-b border-white/20 py-5 text-white focus:border-accent outline-none transition-all placeholder:text-white/10 text-lg font-light tracking-tight resize-none"
                                placeholder="Any special requests or group details?"
                                rows={2}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>

                        <div className="pt-6 space-y-6">
                            <button
                                type="submit"
                                className="w-full bg-accent hover:bg-white text-black font-black py-8 md:py-7 rounded-[2rem] transition-all duration-500 shadow-2xl shadow-accent/20 tracking-[0.4em] active:scale-[0.98] text-[11px] uppercase group flex items-center justify-center gap-3 min-h-[72px]"
                            >
                                Confirm Private Booking
                                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <a
                                    href="https://wa.me/971508861827"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366] text-white hover:text-black border border-[#25D366]/30 py-6 rounded-[2rem] transition-all duration-500 font-black text-[10px] uppercase tracking-widest group"
                                >
                                    <MessageSquare className="w-5 h-5" />
                                    WhatsApp Concierge
                                </a>
                                <a
                                    href="https://calendar.google.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 py-6 rounded-[2rem] transition-all duration-500 font-black text-[10px] uppercase tracking-widest group"
                                >
                                    <CalendarIcon className="w-5 h-5" />
                                    Season Calendar
                                </a>
                            </div>
                        </div>
                    </form>
                </motion.div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-accent/5 rounded-full blur-[180px] -z-10"></div>
        </section>
    );
}
