"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const galleryImages = [
  {
    src: "https://a.storyblok.com/f/322327/1497x1053/915892625a/911-gt3-rs-front.png/m/1497x1053/smart/filters:format(png)",
    alt: "Porsche 911 GT3 RS voorkant",
    title: "Front Profile",
    subtitle: "Aggressive. Aerodynamic. Iconic.",
    span: "col-span-2 row-span-2",
    height: "h-[500px] md:h-[600px]",
  },
  {
    src: "https://a.storyblok.com/f/322327/1700x1300/1875d1c17e/cz23v20ox0007-911-gt3-rs-rear.jpg/m/990x673/smart/filters:format(webp)",
    alt: "Porsche 911 GT3 RS achterkant",
    title: "Rear Power",
    subtitle: "4.0L Flat-Six. 525 PS.",
    span: "col-span-1",
    height: "h-[280px] md:h-[290px]",
  },
  {
    src: "https://a.storyblok.com/f/322327/3840x2160/9066d073e1/cz23v20od0006-911-gt3-rs-steering-wheel-desktop.jpg/m/2560x1440/smart/filters:format(webp)",
    alt: "Porsche 911 GT3 RS stuurwiel",
    title: "Cockpit",
    subtitle: "Track-focused interior.",
    span: "col-span-1",
    height: "h-[280px] md:h-[290px]",
  },
  {
    src: "https://a.storyblok.com/f/322327/1700x1300/e265c21d57/cz23v20ox0001-911-gt3-rs-side.jpg/m/990x673/smart/filters:format(webp)",
    alt: "Porsche 911 GT3 RS zijkant op circuit",
    title: "On Track",
    subtitle: "Born to race.",
    span: "col-span-1",
    height: "h-[300px]",
  },
  {
    src: "https://a.storyblok.com/f/322327/1272x954/af8d8594ec/cz23v20od0010-911-gt3-rs-brakes.jpg/m/1272x954/smart/filters:format(webp)",
    alt: "Porsche 911 GT3 RS remmen",
    title: "Braking Force",
    subtitle: "PCCB ceramic brakes.",
    span: "col-span-1",
    height: "h-[300px]",
  },
  {
    src: "https://a.storyblok.com/f/322327/1812x776/f0fc6c2a0c/cz23v20ox0002-911-gt3-rs-weissach-package-top-view.jpg/m/1810x776/smart/filters:format(webp)",
    alt: "Porsche 911 GT3 RS bovenaanzicht",
    title: "Weissach Package",
    subtitle: "Every gram counts.",
    span: "col-span-1",
    height: "h-[300px]",
  },
];

export default function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-32 bg-black">
      {/* Dunne rode lijn bovenaan */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5001C] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Sectie titel */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="text-[#D5001C] text-sm tracking-[0.5em] uppercase mb-4"
          >
            Gallery
          </p>
          <h2
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
            className="text-6xl md:text-8xl tracking-wide"
          >
            Elke hoek een meesterwerk.
          </h2>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className={`relative overflow-hidden cursor-pointer ${image.span} ${image.height}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Afbeelding */}
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.08 : 1,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Hover overlay */}
              <motion.div
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"
              />

              {/* Altijd zichtbare lichte gradient onderaan */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />

              {/* Tekst overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <motion.div
                  animate={{
                    y: hoveredIndex === index ? 0 : 10,
                    opacity: hoveredIndex === index ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <h3
                    style={{ fontFamily: "var(--font-bebas), sans-serif" }}
                    className="text-2xl md:text-3xl tracking-wider"
                  >
                    {image.title}
                  </h3>
                  <motion.p
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      y: hoveredIndex === index ? 0 : 10,
                    }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    className="text-white/60 text-sm mt-1"
                  >
                    {image.subtitle}
                  </motion.p>
                </motion.div>
              </div>

              {/* Rode accent lijn onderaan bij hover */}
              <motion.div
                animate={{
                  scaleX: hoveredIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D5001C] z-20 origin-left"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}