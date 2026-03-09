"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";

const specs = [
    {
        value: 525,
        suffix: "",
        unit: "PS",
        label: "Vermogen",
        decimals: 0,
        description: "4.0L zescilinder boxer",
    },
    {
        value: 3.2,
        suffix: "",
        unit: "sec",
        label: "0–100 km/h",
        decimals: 1,
        description: "Launch Control inbegrepen",
    },
    {
        value: 296,
        suffix: "",
        unit: "km/h",
        label: "Topsnelheid",
        decimals: 0,
        description: "Elektronisch begrensd",
    },
    {
        value: 1450,
        suffix: "",
        unit: "kg",
        label: "Gewicht",
        decimals: 0,
        description: "Uitgebreid lichtgewicht",
    },
    {
        value: 9000,
        suffix: "",
        unit: "rpm",
        label: "Toerentalbereik",
        decimals: 0,
        description: "Atmosferische motor",
    },
    {
        value: 7,
        suffix: "",
        unit: "PDK",
        label: "Versnellingen",
        decimals: 0,
        description: "Doppelkupplung",
    },
];

export default function Specs() {
    const titleRef = useRef(null);
    const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

    return (
        <section id="specs" className="relative py-32 bg-[#0A0A0A]">
            {/* Dunne rode lijn bovenaan */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5001C] to-transparent" />

            <div className="max-w-7xl mx-auto px-6">
                {/* Sectie titel */}
                <div ref={titleRef} className="mb-20">
                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        animate={titleInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                        className="text-[#D5001C] text-sm tracking-[0.5em] uppercase mb-4"
                    >
                        Technische specificaties
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        animate={titleInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                        className="text-6xl md:text-8xl tracking-wide"
                    >
                        Pure cijfers.
                    </motion.h2>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16">
                    {specs.map((spec, index) => (
                        <motion.div
                            key={spec.label}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative group"
                        >
                            {/* Getal */}
                            <div className="flex items-baseline gap-2">
                                <span
                                    style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                                    className="text-5xl md:text-7xl text-white group-hover:text-[#D5001C] transition-colors duration-500"
                                >
                                    <AnimatedCounter
                                        target={spec.value}
                                        decimals={spec.decimals}
                                        duration={2}
                                    />
                                </span>
                                <span
                                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                                    className="text-lg text-[#C8A96E]"
                                >
                                    {spec.unit}
                                </span>
                            </div>

                            {/* Label */}
                            <p
                                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                                className="text-white/60 text-sm tracking-widest uppercase mt-2"
                            >
                                {spec.label}
                            </p>

                            {/* Beschrijving */}
                            <p
                                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                                className="text-white/30 text-xs mt-1"
                            >
                                {spec.description}
                            </p>

                            {/* Onderlijn accent */}
                            <div className="absolute bottom-[-8px] left-0 w-full h-px bg-white/10 group-hover:bg-[#D5001C]/50 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>

                {/* Afbeelding eronder */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="mt-24 relative w-full h-[300px] md:h-[500px] overflow-hidden"
                >
                    <Image
                        src="https://a.storyblok.com/f/322327/3840x1266/17176a3f9c/cz23v20ox0001-911-gt3-rs-rear-desktop.jpg/m/2560x822/smart/filters:format(webp)"
                        alt="Porsche 911 GT3 RS achterkant"
                        fill
                        className="object-cover"
                    />
                    {/* Gradient overlay zodat het in het donkere thema past */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50" />

                    {/* Tekst over de afbeelding */}
                    <div className="absolute bottom-8 left-8">
                        <p
                            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                            className="text-3xl md:text-5xl tracking-wide"
                        >
                            4.0L Flat-Six
                        </p>
                        <p
                            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                            className="text-white/50 text-sm mt-1"
                        >
                            Naturally aspirated. 9.000 rpm. Geen turbo, puur geluid.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}