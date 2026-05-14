"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

const filmFrames = [
  { label: "WEDDING",    icon: "💍", color: "#c9a84c" },
  { label: "PORTRAIT",   icon: "📷", color: "#f0d080" },
  { label: "CEREMONY",   icon: "🕯️", color: "#c9a84c" },
  { label: "4K VIDEO",   icon: "🎬", color: "#e53e3e" },
  { label: "BIRTHDAY",   icon: "🎂", color: "#f0d080" },
  { label: "GRADUATION", icon: "🎓", color: "#c9a84c" },
  { label: "PRINTING",   icon: "🖨️", color: "#3182ce" },
  { label: "GIFTS",      icon: "🎁", color: "#f0d080" },
  { label: "WEDDING",    icon: "💍", color: "#c9a84c" },
  { label: "PORTRAIT",   icon: "📷", color: "#f0d080" },
  { label: "CEREMONY",   icon: "🕯️", color: "#c9a84c" },
  { label: "4K VIDEO",   icon: "🎬", color: "#e53e3e" },
  { label: "BIRTHDAY",   icon: "🎂", color: "#f0d080" },
  { label: "GRADUATION", icon: "🎓", color: "#c9a84c" },
  { label: "PRINTING",   icon: "🖨️", color: "#3182ce" },
  { label: "GIFTS",      icon: "🎁", color: "#f0d080" },
];

export default function Hero() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const dark = theme === "dark";

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Radial glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: dark ? "rgba(201,168,76,0.05)" : "rgba(79,120,220,0.12)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: dark ? "rgba(229,62,62,0.04)" : "rgba(201,168,76,0.10)" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px]"
          style={{ background: dark ? "rgba(49,130,206,0.04)" : "rgba(49,130,206,0.10)" }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        {/* Left: Content */}
        <div className="flex-1 flex flex-col items-start">

          {/* Eyebrow */}
          <motion.div
            custom={0} initial="hidden" animate="visible" variants={fadeUp}
            className="flex items-center gap-3 mb-5 sm:mb-6"
          >
            <div className="h-px w-10 sm:w-12 bg-[#c9a84c]" />
            <span
              className="text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.hero.eyebrow}
            </span>
          </motion.div>

          {/* Main Title — clamp for mobile */}
          <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp}>
            <h1
              className="leading-none font-bold tracking-tighter"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(4.5rem, 18vw, 9rem)",
              }}
            >
              <span className="block" style={{ color: "var(--text)" }}>ARUNTHY</span>
              <span
                className="block"
                style={{
                  WebkitTextStroke: dark ? "1px #c9a84c" : "2px #c9a84c",
                  color: "transparent",
                }}
              >
                STUDIO
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            custom={2} initial="hidden" animate="visible" variants={fadeUp}
            className="mt-2 text-xl sm:text-2xl italic"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--text-muted)" }}
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Tagline */}
          <motion.div
            custom={3} initial="hidden" animate="visible" variants={fadeUp}
            className="mt-5 sm:mt-6 gold-border-left"
          >
            <p
              className="text-base sm:text-lg font-medium tracking-wide text-[#c9a84c]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.hero.tagline}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            custom={4} initial="hidden" animate="visible" variants={fadeUp}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-[#c9a84c] text-[#080808] text-xs sm:text-sm tracking-widest uppercase font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.4)] text-center"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <span className="absolute inset-0 bg-[#f0d080] transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">{t.hero.bookBtn}</span>
            </a>
            <a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c] text-center"
              style={{
                fontFamily: "var(--font-dm-sans)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              {t.hero.exploreBtn}
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            custom={5} initial="hidden" animate="visible" variants={fadeUp}
            className="mt-12 sm:mt-16 flex items-center gap-3"
          >
            <div className="scroll-indicator flex flex-col items-center gap-1">
              <div className="w-px h-10 bg-gradient-to-b from-[#c9a84c] to-transparent" />
              <ChevronDown size={14} className="text-[#c9a84c]" />
            </div>
            <span
              className="text-[10px] sm:text-xs tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.hero.scrollText}
            </span>
          </motion.div>
        </div>

        {/* Right: Film Strip — hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-col items-center relative w-52 h-[520px] overflow-hidden"
        >
          {/* Holes - left */}
          <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-around pointer-events-none z-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="w-3 h-3 rounded-full" style={{ background: "var(--bg)", border: "1px solid rgba(201,168,76,0.25)" }} />
            ))}
          </div>
          {/* Holes - right */}
          <div className="absolute right-2 top-0 bottom-0 flex flex-col justify-around pointer-events-none z-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="w-3 h-3 rounded-full" style={{ background: "var(--bg)", border: "1px solid rgba(201,168,76,0.25)" }} />
            ))}
          </div>

          {/* Frames */}
          <div className="film-strip-scroll flex flex-col gap-3 px-7">
            {filmFrames.map((frame, i) => (
              <div
                key={i}
                className="film-frame w-full h-24 flex flex-col items-center justify-center gap-2 rounded-sm relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-5" style={{ background: frame.color }} />
                <span className="text-3xl">{frame.icon}</span>
                <span
                  className="text-xs tracking-[0.2em]"
                  style={{ fontFamily: "var(--font-bebas)", color: frame.color }}
                >
                  {frame.label}
                </span>
              </div>
            ))}
          </div>

          {/* Fades */}
          <div className="absolute top-0 left-0 right-0 h-20 z-20 pointer-events-none" style={{ background: `linear-gradient(to bottom, var(--bg), transparent)` }} />
          <div className="absolute bottom-0 left-0 right-0 h-20 z-20 pointer-events-none" style={{ background: `linear-gradient(to top, var(--bg), transparent)` }} />
          <div className="absolute inset-0 border border-[#c9a84c]/20 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
