"use client";

import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Modellen",
    links: ["911 GT3", "911 GT3 RS", "911 Turbo S", "911 Carrera"],
  },
  {
    title: "Ontdek",
    links: ["Configurator", "Vergelijken", "Dealer zoeken", "Proefrit"],
  },
  {
    title: "Porsche",
    links: ["Motorsport", "Porsche Museum", "Geschiedenis", "Innovatie"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] pt-20 pb-8">
      {/* Rode lijn bovenaan */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D5001C] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Bovenste deel: Logo + Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo kolom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              className="text-3xl tracking-[0.3em] mb-4"
            >
              PORSCHE
            </h3>
            <p
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              className="text-white/30 text-sm leading-relaxed"
            >
              There is no substitute.
            </p>
            <div className="w-12 h-[2px] bg-[#D5001C] mt-4" />
          </motion.div>

          {/* Link kolommen */}
          {footerLinks.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
            >
              <h4
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                className="text-white text-sm tracking-[0.3em] uppercase mb-6"
              >
                {column.title}
              </h4>
              <div className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    className="text-white/30 text-sm hover:text-[#D5001C] transition-colors duration-300"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grote tekst */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="border-t border-white/5 pt-12 mb-12"
        >
          <h2
            style={{ fontFamily: "var(--font-bebas), sans-serif" }}
            className="text-[4rem] md:text-[8rem] leading-none tracking-wider text-white/[0.03] text-center select-none"
          >
            911 GT3 RS
          </h2>
        </motion.div>

        {/* Onderste balk */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            className="text-white/20 text-xs tracking-wider"
          >
            © 2026 Porsche AG. Dit is een educatief project, geen officiële Porsche website.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Cookies", "Disclaimer"].map((item) => (
              <a
                key={item}
                href="#"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                className="text-white/20 text-xs tracking-wider hover:text-white/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}