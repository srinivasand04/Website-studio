"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, Globe, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { t } = useLanguage();

  const contactItems = [
    {
      icon: <MapPin size={18} />,
      label: t.contact.address,
      value: "18 Rue Demarquay, 75010 Paris",
      sub: t.contact.addressSub,
      href: "https://maps.google.com/?q=18+Rue+Demarquay+75010+Paris",
    },
    {
      icon: <Phone size={18} />,
      label: t.contact.phone,
      value: "+33 1 42 05 51 10",
      sub: t.contact.phoneSub,
      href: "tel:+33142055110",
    },
    {
      icon: <Phone size={18} />,
      label: t.contact.mobile,
      value: "+33 6 14 55 03 10",
      sub: t.contact.mobileSub,
      href: "tel:+33614550310",
    },
    {
      icon: <Mail size={18} />,
      label: t.contact.email,
      value: "arunthy@hotmail.com",
      sub: t.contact.emailSub,
      href: "mailto:arunthy@hotmail.com",
    },
    {
      icon: <Globe size={18} />,
      label: t.contact.website,
      value: "www.arunthy.com",
      sub: t.contact.websiteSub,
      href: "https://www.arunthy.com",
    },
  ];

  return (
    <section
      className="relative py-24"
      style={{ background: "var(--bg)" }}
      ref={ref}
    >
      <div
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "var(--glow)" }}
      />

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
              {t.contact.eyebrow}
            </span>
          </div>
          <h2
            className="text-6xl md:text-7xl font-bold leading-none"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            <span style={{ color: "var(--text)" }}>{t.contact.title} </span>
            <span
              className="text-[#c9a84c] italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.contact.titleItalic}
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              {contactItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group flex items-start gap-4 p-4 transition-all duration-300"
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                    e.currentTarget.style.background = "var(--bg-section)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "var(--bg-card)";
                  }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-[#c9a84c] transition-all duration-300 group-hover:bg-[#c9a84c]/10"
                    style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="text-[10px] tracking-widest uppercase mb-0.5"
                      style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-sm font-medium group-hover:text-[#c9a84c] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text)" }}
                    >
                      {item.value}
                    </p>
                    {item.sub && (
                      <p
                        className="text-xs mt-0.5"
                        style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                      >
                        {item.sub}
                      </p>
                    )}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="p-6"
              style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <Clock size={16} className="text-[#c9a84c]" />
                <h4
                  className="text-sm font-semibold tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text)" }}
                >
                  {t.contact.hoursTitle}
                </h4>
              </div>
              <div className="flex flex-col gap-3">
                {t.contact.hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <span
                      className="text-sm"
                      style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                    >
                      {h.day}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm"
                        style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text)" }}
                      >
                        {h.time}
                      </span>
                      {h.open && (
                        <span className="w-2 h-2 rounded-full bg-[#68d391] shadow-[0_0_6px_rgba(104,211,145,0.6)]" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative w-full min-h-[420px] overflow-hidden"
              style={{ border: "1px solid rgba(201,168,76,0.2)", background: "var(--map-bg)" }}
            >
              <div className="absolute inset-0 grid-overlay opacity-40" />

              {/* Streets */}
              <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 400">
                <line x1="0" y1="100" x2="400" y2="100" stroke="#c9a84c" strokeWidth="1" />
                <line x1="0" y1="180" x2="400" y2="165" stroke="#c9a84c" strokeWidth="2" />
                <line x1="0" y1="240" x2="400" y2="250" stroke="#c9a84c" strokeWidth="1" />
                <line x1="0" y1="310" x2="400" y2="320" stroke="#c9a84c" strokeWidth="1" />
                <line x1="80" y1="0" x2="70" y2="400" stroke="#c9a84c" strokeWidth="1" />
                <line x1="180" y1="0" x2="185" y2="400" stroke="#c9a84c" strokeWidth="2" />
                <line x1="280" y1="0" x2="290" y2="400" stroke="#c9a84c" strokeWidth="1" />
                <line x1="360" y1="0" x2="355" y2="400" stroke="#c9a84c" strokeWidth="1" />
                <line x1="0" y1="300" x2="200" y2="80" stroke="#c9a84c" strokeWidth="1.5" />
                <rect x="90" y="110" width="80" height="55" fill="#c9a84c" opacity="0.04" />
                <rect x="90" y="185" width="80" height="45" fill="#c9a84c" opacity="0.06" />
                <rect x="195" y="110" width="80" height="55" fill="#c9a84c" opacity="0.04" />
                <rect x="195" y="185" width="80" height="45" fill="#c9a84c" opacity="0.06" />
              </svg>

              {/* Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a84c]"
                      style={{
                        width: n * 30, height: n * 30,
                        animation: `mapPulse ${1.5 + n * 0.5}s ease-out infinite`,
                        animationDelay: `${n * 0.3}s`,
                        opacity: 0,
                      }}
                    />
                  ))}
                  <div className="relative z-10 w-5 h-5 rounded-full bg-[#c9a84c] border-2 border-[#f0d080] shadow-[0_0_20px_rgba(201,168,76,0.6)]" />
                </div>

                <div
                  className="mt-6 px-4 py-2 text-center whitespace-nowrap"
                  style={{ background: "var(--bg)", border: "1px solid rgba(201,168,76,0.3)" }}
                >
                  <p
                    className="text-[#c9a84c] text-xs font-semibold tracking-wider"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    Arunthy Studio
                  </p>
                  <p
                    className="text-[10px]"
                    style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                  >
                    18 Rue Demarquay, 75010
                  </p>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#c9a84c]/40" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#c9a84c]/40" />
              <div className="absolute bottom-16 left-4 w-8 h-8 border-b border-l border-[#c9a84c]/40" />
              <div className="absolute bottom-16 right-4 w-8 h-8 border-b border-r border-[#c9a84c]/40" />

              {/* Bottom bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-14 flex items-center justify-center"
                style={{ background: "var(--bg-card)", borderTop: "1px solid rgba(201,168,76,0.2)" }}
              >
                <a
                  href="https://maps.google.com/?q=18+Rue+Demarquay+75010+Paris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-[#c9a84c] hover:text-[#f0d080] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  <MapPin size={14} />
                  <span className="tracking-wide">{t.contact.mapsBtn}</span>
                  <svg viewBox="0 0 12 12" className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M2 6h8M6 2l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
