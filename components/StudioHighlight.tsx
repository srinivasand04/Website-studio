"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function StudioHighlight() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "var(--bg)" }}
      ref={ref}
    >
      {/* Glow */}
      <div
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "var(--glow)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Camera Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="relative w-full aspect-square max-w-[420px] mx-auto flex items-center justify-center overflow-hidden"
              style={{
                border: "1px solid rgba(201,168,76,0.2)",
                background: "var(--bg-card)",
              }}
            >
              <div className="absolute inset-0 grid-overlay opacity-30" />

              {/* Concentric circles */}
              <div className="relative flex items-center justify-center w-full h-full">
                {[120, 160, 200, 240].map((size, i) => (
                  <motion.div
                    key={size}
                    animate={{ scale: [1, 1.03, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                    className="absolute rounded-full border border-[#c9a84c]/20"
                    style={{ width: size, height: size }}
                  />
                ))}

                {/* Camera Lens */}
                <div className="relative z-10">
                  <svg viewBox="0 0 120 120" className="w-32 h-32">
                    <circle cx="60" cy="60" r="54" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.4" />
                    <circle cx="60" cy="60" r="44" fill="var(--bg-section2)" stroke="#c9a84c" strokeWidth="1" opacity="0.8" />
                    <circle cx="60" cy="60" r="36" fill="var(--bg-section)" stroke="#c9a84c" strokeWidth="0.5" opacity="0.6" />
                    <circle cx="60" cy="60" r="26" fill="var(--bg-card)" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
                    <circle cx="60" cy="60" r="18" fill="var(--bg)" stroke="#c9a84c" strokeWidth="0.5" opacity="0.8" />
                    <circle cx="60" cy="60" r="10" fill="#c9a84c" opacity="0.1" />
                    <ellipse cx="54" cy="54" rx="4" ry="2.5" fill="white" opacity="0.08" transform="rotate(-35 54 54)" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                      <line key={angle} x1="60" y1="14" x2="60" y2="18" stroke="#c9a84c" strokeWidth="1" opacity="0.5" transform={`rotate(${angle} 60 60)`} />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#c9a84c]/50" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#c9a84c]/50" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#c9a84c]/50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#c9a84c]/50" />
            </div>

            {/* Badge */}
            <div className="absolute bottom-6 left-6 bg-[#c9a84c] text-[#080808] px-4 py-2">
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                {t.highlight.badge}
              </span>
            </div>
          </motion.div>

          {/* Right: USPs */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-12 bg-[#c9a84c]" />
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
              >
                {t.highlight.eyebrow}
              </span>
            </div>

            <h2
              className="text-5xl md:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              <span style={{ color: "var(--text)" }}>{t.highlight.title} </span>
              <span
                className="text-[#c9a84c] italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {t.highlight.titleName}
              </span>
              <br />
              <span style={{ color: "var(--text)" }}>{t.highlight.titleEnd}</span>
            </h2>

            <p
              className="text-base leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.highlight.description}
            </p>

            {/* USP list */}
            <div className="flex flex-col gap-4">
              {t.highlight.usps.map((usp, i) => (
                <motion.div
                  key={usp}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:bg-[#c9a84c]/10"
                    style={{ borderColor: "rgba(201,168,76,0.3)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#c9a84c")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)")}
                  >
                    <CheckCircle2 size={16} className="text-[#c9a84c]" />
                  </div>
                  <span
                    className="text-sm group-hover:text-[#c9a84c] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text)" }}
                  >
                    {usp}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Location */}
            <div
              className="mt-10 flex items-start gap-3 p-4"
              style={{ border: "1px solid rgba(201,168,76,0.15)", background: "rgba(201,168,76,0.05)" }}
            >
              <div className="mt-1">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#c9a84c]" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text)" }}
                >
                  {t.highlight.address}
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                >
                  {t.highlight.addressSub}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
