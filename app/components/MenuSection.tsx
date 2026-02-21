"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Utensils, Zap, Heart } from "lucide-react";

const MENU_CATEGORIES = [
    "Our Customers Top Pics",
    "Main Course",
    "Appetizer",
    "Salads",
    "Slider & Pasta",
    "Desserts"
];

const MENU_ITEMS = [
    // Top Pics
    { name: "Chilli Chicken", description: "Wok-tossed spicy chicken with peppers and green chillies.", category: "Our Customers Top Pics", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1974&auto=format&fit=crop" },
    { name: "Chicken Lollipop", description: "Crispy chicken drummettes in our signature rock glaze.", category: "Our Customers Top Pics", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop" },
    { name: "Lamb Seekh Kebab", description: "Skewered minced lamb with traditional spices and mint chutney.", category: "Our Customers Top Pics", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=2070&auto=format&fit=crop" },
    { name: "Tandoori Mushroom & Pineapple", description: "Earthy mushrooms and sweet pineapple charred to perfection.", category: "Our Customers Top Pics", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop" },

    // Main Course
    { name: "Fish 'n' Chips", description: "Golden battered cod served with chunky fries and tartar sauce.", category: "Main Course", image: "https://images.unsplash.com/photo-1524339100596-01855e7d97e7?q=80&w=2070&auto=format&fit=crop" },
    { name: "Grilled Tiger Prawns", description: "Jumbo prawns marinated in garlic butter and herbs.", category: "Main Course", image: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?q=80&w=2070&auto=format&fit=crop" },
    { name: "Grilled Chicken Breast", description: "Succulent chicken breast with seasonal vegetables and mash.", category: "Main Course", image: "https://images.unsplash.com/photo-1532550907401-aefe2d095ed2?q=80&w=2070&auto=format&fit=crop" },
    { name: "Grilled Rib Eye Steak", description: "Premium aged rib eye chargrilled to your liking.", category: "Main Course", image: "https://images.unsplash.com/photo-1546241072-48010ad28c2c?q=80&w=2070&auto=format&fit=crop" },

    // Appetizer
    { name: "Fried Panko Shrimps", description: "Crunchy panko-crusted shrimps with spicy sriracha mayo.", category: "Appetizer", image: "https://images.unsplash.com/photo-1623653193655-7ca5439a28ee?q=80&w=2070&auto=format&fit=crop" },
    { name: "French Fries", description: "Classic golden cut potato fries.", category: "Appetizer", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=1925&auto=format&fit=crop" },
    { name: "Cajun Fries", description: "Fries tossed in our signature smoky cajun blend.", category: "Appetizer", image: "https://images.unsplash.com/photo-1573016608921-140733d9c72f?q=80&w=1964&auto=format&fit=crop" },
    { name: "Cheesy Fries", description: "Golden fries smothered in melted artisan cheddar.", category: "Appetizer", image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=2070&auto=format&fit=crop" },

    // Salads
    { name: "Rustic Caesar Salad", description: "Romaine lettuce, parmesan, croutons with creamy dressing.", category: "Salads", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=2070&auto=format&fit=crop" },
    { name: "Cajun Spice Chicken & Corn Salad", description: "Bold spices, sweet corn, and grilled chicken strips.", category: "Salads", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop" },
    { name: "Greek Salad", description: "Fresh cucumbers, tomatoes, feta and kalamata olives.", category: "Salads", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1974&auto=format&fit=crop" },

    // Slider & Pasta
    { name: "Chicken & Mozzarella Wrap", description: "Grilled chicken with melted mozzarella in a soft tortilla.", category: "Slider & Pasta", image: "https://images.unsplash.com/photo-1626700051175-656a433b914a?q=80&w=2070&auto=format&fit=crop" },
    { name: "Chicken Quesadilla", description: "Toasted tortilla with chicken, peppers and blended cheeses.", category: "Slider & Pasta", image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?q=80&w=2070&auto=format&fit=crop" },
    { name: "Angus Sliders", description: "Mini beef patties with caramelized onions and cheddar.", category: "Slider & Pasta", image: "https://images.unsplash.com/photo-1550317138-10000687ad32?q=80&w=2070&auto=format&fit=crop" },

    // Desserts
    { name: "Blueberry Cheese Cake", description: "Creamy cheesecake topped with fresh blueberry compote.", category: "Desserts", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop" },
    { name: "Chocolate Cake", description: "Decadent dark chocolate layers with silk ganache.", category: "Desserts", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1980&auto=format&fit=crop" },
    { name: "Mango Cheese Cake", description: "Tropical mango infusion in a velvety cheesecake base.", category: "Desserts", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2070&auto=format&fit=crop" },
    { name: "Tiramisu", description: "Classic Italian coffee-soaked sponge with mascarpone.", category: "Desserts", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1974&auto=format&fit=crop" },
    { name: "Carrot Cake", description: "Spiced carrot cake with smooth cream cheese frosting.", category: "Desserts", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop" }
];

export default function MenuSection() {
    const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0]);

    const filteredItems = MENU_ITEMS.filter(item => item.category === activeTab);

    return (
        <section id="menu" className="py-32 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="text-accent font-black uppercase tracking-[0.5em] text-[10px] mb-6 block opacity-80">
                        The Collection
                    </span>
                    <h2 className="text-4xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-none uppercase">
                        CURATED <br /> <span className="gold-text">MENU</span>
                    </h2>

                    {/* Tabs */}
                    <div className="flex flex-wrap justify-center gap-4 mb-20">
                        {MENU_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-500 border ${activeTab === cat
                                    ? "bg-accent border-accent text-black scale-105"
                                    : "bg-transparent border-white/10 text-white/40 hover:text-white hover:border-white/30"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Menu Grid */}
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8">
                    <AnimatePresence mode="wait">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass-premium p-3 sm:p-6 rounded-[1.5rem] sm:rounded-[2.5rem] border-white/5 group hover:border-accent/30 transition-all duration-700 flex flex-col gap-3 sm:gap-6 items-center"
                            >
                                <div className="w-full sm:w-32 h-32 sm:h-32 rounded-xl sm:rounded-3xl overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
                                    />
                                </div>
                                <div className="flex-grow text-center sm:text-left">
                                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start mb-1 sm:mb-2">
                                        <h4 className="text-white font-black tracking-tight text-[11px] sm:text-xl uppercase group-hover:gold-text transition-colors leading-tight">
                                            {item.name}
                                        </h4>
                                    </div>
                                    <p className="text-gray-500 text-[9px] sm:text-sm font-light leading-relaxed line-clamp-2 sm:line-clamp-none">
                                        {item.description}
                                    </p>
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:block">
                                    <Heart className="w-5 h-5 text-accent cursor-pointer hover:fill-accent" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Background Textures */}
            <div className="absolute -top-64 -left-64 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10 animate-pulse"></div>
            <div className="absolute -bottom-64 -right-64 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10 animate-pulse"></div>
        </section>
    );
}
