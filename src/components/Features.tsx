"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const features = [
  {
    number: "01",
    title: "Active Aerodynamics",
    description:
      "Porsche Active Aerodynamics (PAA) past de downforce continu aan op basis van alle voertuigdata. Het Drag Reduction System (DRS) vermindert de luchtweerstand op rechte stukken.",
    image:
      "https://a.storyblok.com/f/322327/1700x1300/3a95da4f94/911-gt3-rs-spoiler.jpg/m/990x673/smart/filters:format(webp)",
    stat: "860 kg",
    statLabel: "Downforce bij topsnelheid",
  },
  {
    number: "02",
    title: "Lightweight Construction",
    description:
      "Consistent gebruik van carbon fiber versterkt kunststof (CFRP) maakt een leeggewicht van slechts 1.450 kg mogelijk. Deuren, voorschermen, dak, motorkap — alles CFRP.",
    image:
      "https://a.storyblok.com/f/322327/1300x1300/206e09b093/cz23v20od0016-911-gt3-rs-door.jpg/m/760x668/smart/filters:format(webp)",
    stat: "1.450 kg",
    statLabel: "Leeggewicht",
  },
  {
    number: "03",
    title: "Flat-Six Engine",
    description:
      "De 4.0 liter zescilinder boxermotor met individueel gasklepinlaatsysteem levert 525 pk bij 8.500 tpm. Gecombineerd met het RVS sportuitlaatsysteem voor een ongefiltreerd geluid.",
    image:
      "https://a.storyblok.com/f/322327/1700x1300/1875d1c17e/cz23v20ox0007-911-gt3-rs-rear.jpg/m/990x673/smart/filters:format(webp)",
    stat: "9.000 rpm",
    statLabel: "Roodlijn",
  },
  {
    number: "04",
    title: "Race Chassis",
    description:
      "Geoptimaliseerd voor gebruik op het circuit: het chassis met brede spoorbreedte zorgt voor hoge laterale dynamiek en verbeterde anti-duik bij het remmen. Alle lagers zijn kogelgewrichten.",
    image:
      "https://a.storyblok.com/f/322327/1940x1320/2c42fb4bc5/cz23v20ox0009-911-gt3-rs-front.jpg/m/990x673/smart/filters:format(webp)",
    stat: "4-weg",
    statLabel: "Instelbare stabilisatoren",
  },
  {
    number: "05",
    title: "Weissach Package",
    description:
      "In de strijd om duizendsten telt elk gram. Het optionele Weissach-pakket vermindert het gewicht met bijna 15 kg. De rolbeugel in carbon-weave finish biedt extra bescherming op raceniveau.",
    image:
      "https://a.storyblok.com/f/322327/1812x776/f0fc6c2a0c/cz23v20ox0002-911-gt3-rs-weissach-package-top-view.jpg/m/1810x776/smart/filters:format(webp)",
    stat: "-15 kg",
    statLabel: "Gewichtsbesparing",
  },
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Horizontale scroll: de cards bewegen van rechts naar links
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section id="features" className="relative bg-[#0A0A0A]">
      {/* Dunne rode lijn bovenaan */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5001C] to-transparent z-10" />

      {/* Sticky titel boven de scrollende cards */}
      <div className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="text-[#D5001C] text-sm tracking-[0.5em] uppercase mb-4"
          >
            Engineering
          </p>
          <h2
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
            className="text-6xl md:text-8xl tracking-wide"
          >
            Gebouwd zonder compromis.
          </h2>
          <p
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="text-white/40 text-lg mt-4 max-w-xl"
          >
            Elke component is ontworpen met één doel: snelste rondetijden.
            Scroll om te ontdekken.
          </p>
        </motion.div>
      </div>

      {/* Horizontale scroll container */}
      <div ref={containerRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-20">
            {features.map((feature, index) => (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex-shrink-0 w-[85vw] md:w-[550px] group"
              >
                {/* Card */}
                <div className="relative h-[70vh] md:h-[75vh] bg-[#111] border border-white/5 overflow-hidden">
                  {/* Afbeelding bovenste helft */}
                  <div className="relative h-[55%] overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />

                    {/* Nummer overlay */}
                    <div className="absolute top-4 left-4">
                      <span
                        style={{
                          fontFamily: "var(--font-bebas), sans-serif",
                        }}
                        className="text-6xl text-white/10 group-hover:text-[#D5001C]/20 transition-colors duration-500"
                      >
                        {feature.number}
                      </span>
                    </div>
                  </div>

                  {/* Content onderste helft */}
                  <div className="p-6 md:p-8 flex flex-col justify-between h-[45%]">
                    <div>
                      <h3
                        style={{
                          fontFamily: "var(--font-bebas), sans-serif",
                        }}
                        className="text-3xl md:text-4xl tracking-wider mb-3 group-hover:text-[#D5001C] transition-colors duration-500"
                      >
                        {feature.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: "var(--font-outfit), sans-serif",
                        }}
                        className="text-white/50 text-sm leading-relaxed"
                      >
                        {feature.description}
                      </p>
                    </div>

                    {/* Stat onderaan */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-baseline gap-2">
                        <span
                          style={{
                            fontFamily: "var(--font-bebas), sans-serif",
                          }}
                          className="text-3xl text-[#C8A96E]"
                        >
                          {feature.stat}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "var(--font-outfit), sans-serif",
                        }}
                        className="text-white/30 text-xs tracking-widest uppercase mt-1"
                      >
                        {feature.statLabel}
                      </p>
                    </div>
                  </div>

                  {/* Rode accent lijn onderaan */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D5001C] origin-left"
                  />
                </div>
              </motion.div>
            ))}

            {/* Spacer aan het einde zodat de laatste card ook zichtbaar is */}
            <div className="flex-shrink-0 w-[20vw]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}