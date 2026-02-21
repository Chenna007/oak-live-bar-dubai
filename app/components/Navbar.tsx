"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "HOME", href: "#" },
        { name: "ABOUT", href: "#about" },
        { name: "MENU", href: "#menu" },
        { name: "HOURS", href: "#hours" },
        { name: "CONTACT", href: "#contact" },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? "py-4" : "py-8"}`}>
            <div className="max-w-7xl mx-auto px-6">
                <div className={`transition-all duration-500 rounded-full px-8 py-3 flex items-center justify-between ${isScrolled ? "glass-premium shadow-2xl" : "bg-transparent"
                    }`}>
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-black tracking-tighter gold-text">
                        OAK BAR
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.slice(1).map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70 hover:text-accent transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-accent" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="md:hidden glass-premium absolute top-full left-6 right-6 mt-4 py-8 px-6 rounded-3xl border border-white/5 shadow-2xl"
                        >
                            <div className="flex flex-col space-y-6 text-center">
                                {["About", "Menu", "Hours", "Contact"].map((item) => (
                                    <Link
                                        key={item}
                                        href={`#${item.toLowerCase()}`}
                                        className="text-[10px] font-black tracking-[0.4em] text-white/70 hover:text-white"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.toUpperCase()}
                                    </Link>
                                ))}
                                <Link
                                    href="#contact"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-accent text-black px-6 py-5 rounded-full text-center font-black tracking-[0.2em] text-[10px] uppercase mt-4"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Reserve Now
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
