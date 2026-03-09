"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function CallToAction() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax op de achtergrondafbeelding
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Achtergrond afbeelding met parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <Image
          src="https://a.storyblok.com/f/322327/1500x1320/e8c2b4cb54/cz23v20ox0006-911-gt3-rs-rear.jpg/m/760x668/smart/filters:format(webp)"
          alt="Porsche 911 GT3 RS achterkant"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Donkere overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Rode accent lijn bovenaan */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5001C] to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Subtitel */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-[#C8A96E] text-sm tracking-[0.5em] uppercase mb-6"
        >
          Maak hem van jou
        </motion.p>

        {/* Grote titel */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontFamily: "var(--font-bebas), sans-serif" }}
          className="text-6xl md:text-[8rem] leading-none tracking-wider mb-6"
        >
          Jouw GT3 RS
          <span className="text-[#D5001C]">.</span>
        </motion.h2>

        {/* Beschrijving */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Configureer je Porsche 911 GT3 RS helemaal naar jouw smaak.
          Van kleur tot velgen, van interieur tot circuitpakketten.
          Elk detail, jouw keuze.
        </motion.p>

        {/* Knoppen */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* Primaire knop */}
          <a
            href="https://www.porsche.com/international/models/911/911-gt3-rs/911-gt3-rs/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="group relative px-10 py-4 bg-[#D5001C] text-white text-sm tracking-[0.3em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(213,0,28,0.3)]"
          >
            <span className="relative z-10">Configureer nu</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>

          {/* Secundaire knop */}
          <a
            href="#hero"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="group px-10 py-4 border border-white/20 text-white/70 text-sm tracking-[0.3em] uppercase hover:border-white hover:text-white transition-all duration-500"
          >
            Terug naar boven
          </a>
        </motion.div>

        {/* Specs reminder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="flex justify-center gap-12 md:gap-20 mt-16"
        >
          {[
            { value: "525", unit: "PS" },
            { value: "3.2", unit: "sec" },
            { value: "296", unit: "km/h" },
          ].map((spec) => (
            <div key={spec.unit} className="text-center">
              <span
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                className="text-2xl md:text-3xl text-white/20"
              >
                {spec.value}
              </span>
              <span
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                className="text-xs text-white/10 ml-1"
              >
                {spec.unit}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}