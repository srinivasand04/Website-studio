"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const badges = ["4K UHD", "3D Video", "Blu-ray", "HD DVD", "Photoshop", "Digital Print", "One ATA", "Xerox Pro"];

export default function TechBadges() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { t } = useLanguage();

  return (
    <section
      className="relative py-16"
      style={{
        background: "var(--bg-section)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex-shrink-0"
          >
            <p
              className="text-xs tracking-[0.3em] uppercase mb-2"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.tech.label}
            </p>
            <h3
              className="text-3xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              <span style={{ color: "var(--text)" }}>{t.tech.title}</span>
              <br />
              <span className="text-[#c9a84c]">{t.tech.titleAccent}</span>
            </h3>
          </motion.div>

          {/* Divider */}
          <div
            className="hidden lg:block h-16 w-px flex-shrink-0"
            style={{ background: "rgba(201,168,76,0.2)" }}
          />

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            {badges.map((badge, i) => (
              <motion.div
                key={badge}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(201,168,76,0.3)" }}
                className="tech-badge px-5 py-2 text-sm cursor-default"
              >
                {badge}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
