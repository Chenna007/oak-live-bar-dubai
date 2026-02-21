"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-center md:text-left">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-3xl font-black tracking-tighter gold-text mb-6 block">
                            OAK BAR
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed font-light">
                            Dubai's ultimate live music destination. Where metal meets luxury in the heart of Al Barsha.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-white font-black tracking-[0.3em] text-[10px] uppercase mb-8">Navigation</h4>
                        <ul className="space-y-4">
                            {["About", "Menu", "Hours", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase()}`} className="text-gray-500 text-xs hover:text-accent transition-colors tracking-widest uppercase">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-black tracking-[0.3em] text-[10px] uppercase mb-8">Quick Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center justify-center md:justify-start gap-4 text-gray-500 text-xs">
                                <Phone className="w-4 h-4 text-accent" />
                                050 886 1827
                            </li>
                            <li className="flex items-center justify-center md:justify-start gap-4 text-gray-500 text-xs">
                                <Mail className="w-4 h-4 text-accent" />
                                hello@oaklivebar.com
                            </li>
                            <li className="flex items-center justify-center md:justify-start gap-4 text-gray-500 text-xs">
                                <MapPin className="w-4 h-4 text-accent" />
                                CourtYard by Marriott, Al Barsha
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="text-white font-black tracking-[0.3em] text-[10px] uppercase mb-8">Follow The Beat</h4>
                        <div className="flex justify-center md:justify-start gap-6">
                            <a href="https://www.instagram.com/oaklivebar_official/?hl=en" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-premium flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all duration-500">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="https://www.facebook.com/oaklivebar/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-premium flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all duration-500">
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[9px] md:text-[10px] font-black text-gray-600 uppercase tracking-[0.4em] text-center md:text-left">
                        © {currentYear} OAK LIVE BAR. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                        <a href="#" className="text-[9px] md:text-[10px] font-black text-gray-600 hover:text-white transition-colors uppercase tracking-[0.4em]">Privacy</a>
                        <a href="#" className="text-[9px] md:text-[10px] font-black text-gray-600 hover:text-white transition-colors uppercase tracking-[0.4em]">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
