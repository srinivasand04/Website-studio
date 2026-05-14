"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Merchandise() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "var(--bg-section)" }}
      ref={ref}
    >
      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[20vw] font-bold leading-none"
          style={{
            fontFamily: "var(--font-bebas)",
            color: "#c9a84c",
            opacity: 0.025,
          }}
        >
          PRINT
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-[#c9a84c]" />
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
              >
                {t.merchandise.eyebrow}
              </span>
            </div>
            <h2
              className="text-6xl md:text-7xl font-bold leading-none"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              <span style={{ color: "var(--text)" }}>{t.merchandise.title} </span>
              <span
                className="text-[#c9a84c] italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {t.merchandise.titleItalic}
              </span>
            </h2>
          </div>
          <p
            className="text-sm max-w-sm leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
          >
            {t.merchandise.description}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.merchandise.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col gap-4 p-7 overflow-hidden transition-all duration-300"
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(201,168,76,0.1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                e.currentTarget.style.boxShadow = "0 8px 40px rgba(201,168,76,0.12), 0 0 60px rgba(201,168,76,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Radial glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)" }}
              />

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 opacity-20 group-hover:opacity-60 transition-opacity duration-300">
                <div className="absolute top-0 right-0 w-full h-0.5 bg-[#c9a84c]" />
                <div className="absolute top-0 right-0 w-0.5 h-full bg-[#c9a84c]" />
              </div>

              <div className="text-5xl">{item.emoji}</div>

              <h3
                className="text-xl font-semibold group-hover:text-[#c9a84c] transition-colors duration-300"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text)" }}
              >
                {item.name}
              </h3>

              <p
                className="text-sm leading-relaxed flex-grow"
                style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
              >
                {item.description}
              </p>

              <div
                className="flex items-center justify-between pt-3"
                style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
              >
                <span
                  className="text-sm font-semibold text-[#c9a84c]"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {item.highlight}
                </span>
                <div
                  className="w-6 h-6 flex items-center justify-center border group-hover:bg-[#c9a84c]/10 transition-all duration-300"
                  style={{ borderColor: "rgba(201,168,76,0.3)" }}
                >
                  <svg viewBox="0 0 12 12" className="w-3 h-3 text-[#c9a84c]" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 6h8M6 2l4 4-4 4" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
