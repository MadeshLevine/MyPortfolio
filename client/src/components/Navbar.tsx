/**
 * Navbar — Slate Meridian Design
 * Sticky header with glass-morphism on scroll.
 * Amber accent on hover underline, CTA button, and logo.
 */
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between py-4 lg:py-5">
        {/* Logo */}
        <button onClick={() => scrollTo("#")} className="flex items-center gap-2.5 group">
          <img
            src="/manus-storage/logo-dv_5fbbe733.png"
            alt="Logo"
            className="w-9 h-9"
          />
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="relative text-sm font-medium transition-colors duration-300 group"
              style={{ color: scrolled ? undefined : undefined }}
            >
              <span className={scrolled ? "text-slate-700 group-hover:text-slate-900" : "text-slate-300 group-hover:text-white"}>
                {item.label}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#d4a843] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => scrollTo("#contact")}
            className="px-5 py-2 text-sm font-medium bg-[#d4a843] text-slate-900 rounded-md hover:bg-[#c49a3a] transition-colors duration-200 active:scale-[0.97]"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X size={24} className={scrolled ? "text-slate-800" : "text-white"} />
          ) : (
            <Menu size={24} className={scrolled ? "text-slate-800" : "text-white"} />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-b border-border shadow-lg">
          <div className="container py-4 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-left text-sm font-medium text-slate-700 hover:text-slate-900 py-2 border-b border-slate-100 last:border-0"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
