"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const dark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.printGifts, href: "#print-gifts" },
    { label: t.nav.events, href: "#events" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "var(--nav-blur)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-9 h-9">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e53e3e" />
                    <stop offset="50%" stopColor="#c9a84c" />
                    <stop offset="100%" stopColor="#3182ce" />
                  </linearGradient>
                </defs>
                <polygon points="20,3 37,35 3,35" fill="url(#logoGrad)" opacity="0.9" />
                <polygon
                  points="20,10 31,30 9,30"
                  fill="transparent"
                  stroke="rgba(245,240,232,0.3)"
                  strokeWidth="0.8"
                />
              </svg>
            </div>
            <span
              className="text-xl font-semibold tracking-wide transition-colors duration-300 group-hover:text-[#c9a84c]"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--text)" }}
            >
              Arunthy Studio
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="nav-link-underline text-sm tracking-widest uppercase transition-colors duration-300 hover:text-[#c9a84c]"
                style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-3 py-1.5 border text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c]"
              style={{
                fontFamily: "var(--font-bebas)",
                borderColor: "var(--border)",
                color: "var(--text-muted)",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
              }}
              aria-label="Toggle language"
            >
              <span style={{ color: lang === "en" ? "#c9a84c" : "var(--text-muted)" }}>EN</span>
              <span style={{ color: "var(--text-muted)" }}>|</span>
              <span style={{ color: lang === "fr" ? "#c9a84c" : "var(--text-muted)" }}>FR</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 border flex items-center justify-center transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c]"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Book Now */}
            <button
              onClick={() => handleNavClick("#contact")}
              className="relative px-6 py-2 text-sm tracking-widest uppercase overflow-hidden group transition-all duration-300 hover:text-[#080808]"
              style={{
                fontFamily: "var(--font-dm-sans)",
                border: "1px solid #c9a84c",
                color: "#c9a84c",
              }}
            >
              <span className="absolute inset-0 bg-[#c9a84c] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">{t.nav.bookNow}</span>
            </button>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-2">
            {/* Language toggle mobile */}
            <button
              onClick={toggleLang}
              className="text-xs font-bold px-2 py-1"
              style={{ fontFamily: "var(--font-bebas)", color: "#c9a84c", fontSize: "0.85rem" }}
            >
              {lang === "en" ? "FR" : "EN"}
            </button>
            {/* Theme toggle mobile */}
            <button
              onClick={toggleTheme}
              style={{ color: "var(--text-muted)" }}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {/* Hamburger */}
            <button
              className="p-2"
              style={{ color: "var(--text)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: "var(--nav-blur)", backdropFilter: "blur(20px)" }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleNavClick(link.href)}
                className="text-4xl font-light transition-colors duration-300 hover:text-[#c9a84c]"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text)" }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              onClick={() => handleNavClick("#contact")}
              className="mt-4 px-10 py-3 border border-[#c9a84c] text-[#c9a84c] text-sm tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#080808] transition-all duration-300"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {t.nav.bookSession}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
