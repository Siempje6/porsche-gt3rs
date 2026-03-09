"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);    
    }, []);

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 
                        ${
                            scrolled
                                ? "bg-black/90 backdrop-blur-md py-4"
                                : "bg-transparent py-6"
                        }`}    
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                <a href="#hero"
                   style={{fontFamily: "var(--font-bebas), sans-serif" }}
                   className="text-2xl tracking-[0.3em] text-white hover:text-[#D5001C] transition-colors"
                >
                    PORSCHE
                </a>

                <div className="hidden md:flex items-center gap-8">
                    {["Overview", "Specs", "Gallery", "Features"].map((item) => (
                        <a href={`#${item.toLowerCase()}`}
                           key={item}
                           style={{ fontFamily: "var(--font-outfit), sans-serif"}}
                           className="text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-300"
                        >
                            {item}
                        </a>
                    ))}

                </div>

                <a href="#contact"
                   style={{ fontFamily: "var(--font-outfit), sans-serif"}}
                   className="hidden md:block text-sm tracking-widest uppercase px-6 py-2 border border-[#D5001C] text-[#D5001C] hover:bd-[#D5001C] hover:text-white transition-all duration-300"
                >
                    Configure
                </a>

            </div>
        </motion.nav>   
    );
}