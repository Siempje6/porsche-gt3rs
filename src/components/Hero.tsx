"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0px", "-100px"]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Achtergrond afbeelding met parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
        <Image
          src="https://a.storyblok.com/f/322327/2616x1472/c2371fe336/cz23v20ox0038-911-gt3-rs-side.jpg/m/2616x1471/smart/filters:format(webp)"
          alt="Porsche 911 GT3 RS op circuit"
          fill
          priority
          className="object-cover"
        />
        {/* Donkere overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black" />
      </motion.div>

      {/* Hero tekst */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4"
      >
        {/* Subtitel boven */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-[#C8A96E] text-sm tracking-[0.5em] uppercase mb-6"
        >
          The new
        </motion.p>

        {/* Hoofdtitel */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          className="text-7xl md:text-[10rem] leading-none tracking-wider"
        >
          911 GT3 RS
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-white/70 text-lg md:text-xl mt-6 max-w-xl"
        >
          525 PS. Naturally aspirated. Born on the track.
        </motion.p>

        {/* Specs badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex gap-8 md:gap-16 mt-12"
        >
          {[
            { value: "3.2", unit: "sec", label: "0-100 km/h" },
            { value: "525", unit: "PS", label: "Vermogen" },
            { value: "296", unit: "km/h", label: "Topsnelheid" },
          ].map((spec) => (
            <div key={spec.label} className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span
                  style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                  className="text-4xl md:text-5xl text-white"
                >
                  {spec.value}
                </span>
                <span
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  className="text-sm text-[#D5001C]"
                >
                  {spec.unit}
                </span>
              </div>
              <p
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                className="text-xs text-white/50 mt-1 tracking-widest uppercase"
              >
                {spec.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              className="text-xs tracking-[0.3em] uppercase text-white/40"
            >
              Scroll
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}