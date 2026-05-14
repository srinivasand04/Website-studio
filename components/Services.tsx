"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const accents = ["#c9a84c", "#ecc94b", "#4299e1", "#fc8181", "#68d391", "#f6ad55"];

const serviceIcons = [
  // Photography
  <svg key="1" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <rect x="4" y="12" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
    <circle cx="24" cy="26" r="8" stroke="currentColor" strokeWidth="2" />
    <circle cx="24" cy="26" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M16 12 L20 6 H28 L32 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="38" cy="18" r="2" fill="currentColor" />
  </svg>,
  // Videography
  <svg key="2" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <rect x="2" y="12" width="30" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M32 19 L46 13 V35 L32 29 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="17" cy="24" r="5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17" cy="24" r="2" fill="currentColor" />
  </svg>,
  // Digital Imaging
  <svg key="3" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <rect x="4" y="4" width="40" height="32" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M4 28 L14 18 L22 26 L30 18 L44 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4 40 H44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 40 L18 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M30 40 L30 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  // Digital Printing
  <svg key="4" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <rect x="8" y="14" width="32" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M12 14 V8 H36 V14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M12 34 V42 H36 V34" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 38 H32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="36" cy="22" r="2" fill="currentColor" />
  </svg>,
  // Xerox
  <svg key="5" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <rect x="6" y="16" width="36" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M12 16 V8 H36 V16" stroke="currentColor" strokeWidth="2" />
    <rect x="14" y="24" width="20" height="3" rx="1" fill="currentColor" opacity="0.5" />
    <rect x="14" y="30" width="14" height="3" rx="1" fill="currentColor" opacity="0.3" />
    <circle cx="36" cy="26" r="3" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  // Photo Gifts
  <svg key="6" viewBox="0 0 48 48" fill="none" className="w-10 h-10">
    <path d="M8 20 H40 V42 H8 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M4 14 H44 V20 H4 Z" stroke="currentColor" strokeWidth="2" />
    <path d="M24 14 V42" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M20 14 C20 14 16 10 16 7 C16 5 18 4 20 5 C22 6 24 10 24 14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M28 14 C28 14 32 10 32 7 C32 5 30 4 28 5 C26 6 24 10 24 14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>,
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  return (
    <section className="relative py-24" style={{ background: "var(--bg-card)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
          ref={ref}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-16 bg-[#c9a84c]" />
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.services.eyebrow}
            </span>
          </div>
          <h2
            className="text-6xl md:text-7xl font-bold leading-none"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            <span style={{ color: "var(--text)" }}>{t.services.title} </span>
            <span
              className="text-[#c9a84c] italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.services.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ borderTop: "1.5px solid rgba(201,168,76,0.2)" }}
        >
          {t.services.items.map((service, i) => (
            <motion.div
              key={service.num}
              variants={cardVariants}
              className="group relative p-8 overflow-hidden transition-colors duration-300"
              style={{
                background: "var(--bg-card)",
                borderRight: "1.5px solid rgba(201,168,76,0.15)",
                borderBottom: "1.5px solid rgba(201,168,76,0.15)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--bg-section)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--bg-card)")
              }
            >
              {/* Number watermark */}
              <div
                className="absolute top-4 right-4 text-8xl font-bold opacity-5 select-none pointer-events-none"
                style={{ fontFamily: "var(--font-bebas)", color: accents[i] }}
              >
                {service.num}
              </div>

              {/* Top accent border */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: accents[i] }}
              />

              {/* Icon */}
              <div
                className="mb-5 transition-colors duration-300"
                style={{ color: accents[i] }}
              >
                {serviceIcons[i]}
              </div>

              {/* Name */}
              <h3
                className="text-xl font-semibold mb-3 group-hover:text-[#c9a84c] transition-colors duration-300"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text)" }}
              >
                {service.name}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
              >
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 tracking-widest uppercase border"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      borderColor: `${accents[i]}40`,
                      color: accents[i],
                      backgroundColor: `${accents[i]}08`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
