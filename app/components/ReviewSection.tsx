"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
    {
        name: "Sarah Jenkins",
        role: "Event Organiser",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
        text: "The energy at Oak Live Bar is unmatched. Best metal venue in Dubai hands down! The sound system is crisp and the vibe is pure rock.",
        rating: 5
    },
    {
        name: "Marcello Rossi",
        role: "Lead Guitarist",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
        text: "Playing here was an experience. The crowd is electric and the staff really knows their music. The rock cocktails are a brilliant touch.",
        rating: 5
    },
    {
        name: "Elena Rodriguez",
        role: "Music Blogger",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
        text: "A hidden gem in Al Barsha. If you love live performances and a gritty yet premium atmosphere, this is your home. 🤘",
        rating: 5
    },
    {
        name: "David Chen",
        role: "Regular Guest",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
        text: "Finally a place that understands the spirit of live music. The Wings of Thunder are legendary and the service is top-notch.",
        rating: 5
    },
    {
        name: "Jessica Smith",
        role: "Vocalist",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",
        text: "The stage lighting and sound engineering at Oak Bar are world-class. It's the only place in Dubai that feels truly authentic to the rock scene.",
        rating: 5
    },
    {
        name: "Robert Miller",
        role: "Beer Enthusiast",
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1974&auto=format&fit=crop",
        text: "Incredible selection of drafts and the happy hour is the best value in the area. Great place to unwind with some heavy riffs.",
        rating: 5
    },
    {
        name: "Sophie Turner",
        role: "Local Resident",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
        text: "I come here every Sunday for the brunch. The music is live, the food is hot, and the atmosphere is always welcoming. Love the new rebranding!",
        rating: 5
    },
    {
        name: "Alex Wong",
        role: "Sound Engineer",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        text: "As someone who works in audio, I'm impressed by the acoustic treatment here. Clear highs and punchy bass without being deafening.",
        rating: 5
    },
    {
        name: "Linda M.",
        role: "Party Planner",
        image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1972&auto=format&fit=crop",
        text: "Booked a VIP table for a birthday and it was flawless. The staff kept the drinks flowing and the music kept us headbanging all night.",
        rating: 5
    },
    {
        name: "Chris Evans",
        role: "Rock Lover",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop",
        text: "The drum kit on stage is top-tier. You can tell this place was built for musicians by people who love music. A total rock sanctuary.",
        rating: 5
    },
    {
        name: "Monica Geller",
        role: "Foodie",
        image: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=1978&auto=format&fit=crop",
        text: "Don't sleep on the food! The Electric Sliders are juicy and the cajun fries are addictive. Perfect pairing with a cold pint.",
        rating: 5
    },
    {
        name: "Tom Hardy",
        role: "Night Owl",
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1780&auto=format&fit=crop",
        text: "Open till 3 AM and the music stays loud till the very end. The best spot in Dubai for late-night rock cravings.",
        rating: 5
    },
    {
        name: "Rihanna S.",
        role: "Singer",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
        text: "The microphone setup is professional. If you're a vocalist, you'll appreciate the monitor mix. Oak Bar is the real deal.",
        rating: 5
    },
    {
        name: "James Bond",
        role: "Connoisseur",
        image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=1974&auto=format&fit=crop",
        text: "The rock cocktails are expertly crafted. Try the 'Voodoo Child'—it's complex, bold, and perfectly balanced.",
        rating: 5
    },
    {
        name: "Kim K.",
        role: "Socialite",
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop",
        text: "Stunning decor and the lighting makes for great photos. But more importantly, the vibe is genuinely cool and authentic.",
        rating: 5
    }
];

export default function ReviewSection() {
    return (
        <section className="py-20 md:py-32 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-20">
                <div className="text-center">
                    <span className="text-accent font-medium uppercase tracking-[0.4em] text-xs mb-4 block">
                        The Word On The Street
                    </span>
                    <h2 className="text-3xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase">
                        VIBE <span className="gold-text">REVIEWS</span>
                    </h2>
                </div>
            </div>

            {/* Scrolling Reviews Container */}
            <div className="flex overflow-hidden relative group">
                <motion.div
                    animate={{
                        x: [0, "-50%"],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 200, // Very slow and seamless
                            ease: "linear",
                        },
                    }}
                    className="flex gap-8 whitespace-nowrap py-10"
                >
                    {/* Double the array for seamless loop */}
                    {[...REVIEWS, ...REVIEWS].map((review, index) => (
                        <div
                            key={index}
                            className="w-[280px] md:w-[400px] flex-shrink-0 glass-premium p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border-white/5 relative group/card transition-all duration-500 hover:border-accent/30"
                        >
                            <Quote className="absolute top-8 right-10 w-12 h-12 text-white/5 group-hover/card:text-accent/10 transition-colors" />

                            <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8 whitespace-normal">
                                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl overflow-hidden border-2 border-white/10 group-hover/card:border-accent transition-colors">
                                    <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="text-left">
                                    <h4 className="text-white font-bold tracking-tight text-base md:text-lg leading-tight">{review.name}</h4>
                                    <p className="text-accent text-[9px] md:text-[10px] font-black uppercase tracking-widest mt-1">{review.role}</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                                ))}
                            </div>

                            <p className="text-gray-400 text-sm leading-relaxed font-light whitespace-normal italic text-left">
                                "{review.text}"
                            </p>
                        </div>
                    ))}
                </motion.div>

                {/* Gradients to fade edges */}
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
            </div>
        </section>
    );
}
