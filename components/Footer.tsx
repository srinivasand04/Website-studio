"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function Footer() {
  const { t } = useLanguage();

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  const columns = [
    { title: t.footer.servicesTitle, links: t.footer.services, href: "#services" },
    { title: t.footer.giftsTitle, links: t.footer.gifts, href: "#print-gifts" },
    { title: t.footer.eventsTitle, links: t.footer.events, href: "#events" },
  ];

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-8 h-8">
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <defs>
                    <linearGradient id="footerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e53e3e" />
                      <stop offset="50%" stopColor="#c9a84c" />
                      <stop offset="100%" stopColor="#3182ce" />
                    </linearGradient>
                  </defs>
                  <polygon points="20,3 37,35 3,35" fill="url(#footerGrad)" opacity="0.9" />
                </svg>
              </div>
              <span
                className="text-lg"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--text)" }}
              >
                Arunthy Studio
              </span>
            </div>

            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              {t.footer.description}
            </p>

            <span
              className="text-sm italic text-[#c9a84c]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {t.footer.tagline}
            </span>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { href: "https://facebook.com/arunthy", icon: <FacebookIcon />, label: "Facebook" },
                { href: "https://youtube.com/arunthy", icon: <YouTubeIcon />, label: "YouTube" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:text-[#c9a84c] hover:border-[#c9a84c]"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="text-sm font-semibold tracking-widest uppercase mb-6 pb-3"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "var(--text)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollTo(col.href)}
                      className="text-sm text-left flex items-center gap-2 group hover:text-[#c9a84c] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                    >
                      <span
                        className="h-px bg-[#c9a84c]/30 group-hover:w-5 group-hover:bg-[#c9a84c] transition-all duration-300"
                        style={{ width: "12px" }}
                      />
                      {link}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Contact card on last column */}
              {col.title === t.footer.eventsTitle && (
                <div
                  className="mt-8 p-4"
                  style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
                >
                  <p
                    className="text-xs mb-2"
                    style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
                  >
                    {t.footer.bookLabel}
                  </p>
                  <a
                    href="tel:+33142055110"
                    className="text-sm font-medium text-[#c9a84c] hover:text-[#f0d080] transition-colors duration-300 block"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    +33 1 42 05 51 10
                  </a>
                  <a
                    href="mailto:arunthy@hotmail.com"
                    className="text-xs text-[#c9a84c] hover:text-[#f0d080] transition-colors duration-300 block mt-1"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    arunthy@hotmail.com
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
          >
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-2">
            <span
              className="text-xs"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              18 Rue Demarquay · 75010 Paris
            </span>
            <span className="text-[#c9a84c]/40 mx-1">·</span>
            <a
              href="https://www.arunthy.com"
              className="text-xs hover:text-[#c9a84c] transition-colors duration-300"
              style={{ fontFamily: "var(--font-dm-sans)", color: "var(--text-muted)" }}
            >
              www.arunthy.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
