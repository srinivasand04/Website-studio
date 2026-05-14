"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const eventBgs = [
  "from-[#7a6228]/40 to-[#c9a84c]/10",
  "from-[#e53e3e]/20 to-[#fc8181]/5",
  "from-[#3182ce]/20 to-[#63b3ed]/5",
  "from-[#38a169]/20 to-[#68d391]/5",
  "from-[#805ad5]/20 to-[#b794f4]/5",
];

const eventSpans = [
  "lg:col-span-2 lg:row-span-2",
  "",
  "",
  "",
  "",
];

export default function Events() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  return (
    <section
      className="relative py-24"
      style={{ background: "var(--bg-card)" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#c9a84c]" />
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.events.eyebrow}
            </span>
          </div>
          <h2
            className="text-6xl md:text-7xl font-bold leading-none"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            <span style={{ color: "var(--text)" }}>{t.events.title} </span>
            <span
              className="text-[#c9a84c] italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.events.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Grid — on mobile stack as equal cards, masonry only on lg+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:auto-rows-[200px]">
          {t.events.items.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden transition-all duration-500 min-h-[180px] ${eventSpans[i]}`}
              style={{
                border: "1px solid rgba(201,168,76,0.1)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.1)")}
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${eventBgs[i]} transition-opacity duration-500`} />

              {/* Emoji watermark */}
              <div
                className="absolute inset-0 flex items-center justify-center text-[8rem] opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-500 select-none pointer-events-none"
                aria-hidden="true"
              >
                {event.emoji}
              </div>

              {/* Grid overlay */}
              <div className="absolute inset-0 grid-overlay opacity-20" />

              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, var(--overlay), transparent)" }}
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-7">
                <div className={`mb-3 ${i === 0 ? "text-4xl" : "text-2xl"}`}>
                  {event.emoji}
                </div>

                <h3
                  className={`font-bold group-hover:text-[#c9a84c] transition-colors duration-300 ${i === 0 ? "text-4xl" : "text-2xl"}`}
                  style={{ fontFamily: "var(--font-bebas)", color: "var(--text)" }}
                >
                  {event.title}
                </h3>
                <p
                  className={`mt-1 ${i === 0 ? "text-base" : "text-sm"}`}
                  style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                >
                  {event.subtitle}
                </p>

                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div className="h-px w-6 bg-[#c9a84c]" />
                  <span
                    className="text-[#c9a84c] text-xs tracking-widest uppercase"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {t.events.bookNow}
                  </span>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-4 right-4">
                <div
                  className="w-6 h-6 border-t border-r border-[#c9a84c]/30 group-hover:border-[#c9a84c] transition-colors duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
