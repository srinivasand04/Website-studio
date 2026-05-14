"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

function CountUp({
  target, suffix, duration = 2000, start,
}: {
  target: number | string; suffix: string; duration?: number; start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || typeof target !== "number") return;
    const startTime = performance.now();
    const update = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [start, target, duration]);

  if (typeof target === "string") return <>{target}</>;
  return <>{count}{suffix}</>;
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { t } = useLanguage();

  return (
    <div
      ref={ref}
      className="relative py-8"
      style={{
        background: "var(--stats-bg)",
        borderTop: "1px solid rgba(201,168,76,0.25)",
        borderBottom: "1px solid rgba(201,168,76,0.25)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-around gap-8">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex items-center gap-6 md:gap-10 group"
            >
              {i > 0 && (
                <div className="hidden md:block h-12 w-px bg-[#c9a84c]/20" />
              )}
              <div className="flex flex-col items-center">
                <span
                  className="text-5xl md:text-6xl text-[#c9a84c] leading-none group-hover:text-[#f0d080] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-bebas)" }}
                >
                  <CountUp target={stat.value} suffix={stat.suffix} start={inView} />
                </span>
                <span
                  className="text-[10px] tracking-[0.25em] uppercase mt-1"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                >
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
