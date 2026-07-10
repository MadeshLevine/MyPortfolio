/**
 * Hero Section — Slate Meridian Design
 * Full-height dark hero with editorial left-alignment.
 * Stronger visual hierarchy: display title → subtitle → body → CTAs.
 * Amber accent on rule line, tag, and primary CTA.
 */
import { ArrowRight, Download } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#1e293b]">
        <img
          src="/manus-storage/hero-bg_9ed7eca3.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e293b] via-[#1e293b]/90 to-[#1e293b]/50" />
      </div>

      {/* Decorative amber accent lines */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#d4a843]/40 to-transparent" />

      <div className="container relative z-10 pt-28 pb-16">
        <div className="max-w-3xl lg:max-w-2xl">
          {/* Tagline with amber rule */}
          <div className="flex items-center gap-4 mb-10">
            <span className="w-12 h-[2px] bg-[#d4a843]" />
            <span
              className="text-[#d4a843] text-xs font-medium tracking-[0.2em] uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Software Developer
            </span>
          </div>

          {/* Name — display typography */}
          <h1
            className="text-[3.25rem] sm:text-[4rem] md:text-[5rem] lg:text-[5.5rem] font-bold text-white leading-[1.05] mb-5"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            [Your Name]
          </h1>

          {/* Subtitle — strong value statement */}
          <p className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed mb-4 max-w-2xl">
            Building resilient systems that handle scale. Specializing in full-stack development with React, Node.js, and cloud-native architecture.
          </p>

          {/* Body — secondary context */}
          <p className="text-base text-slate-400 leading-relaxed mb-10 max-w-xl">
            [X] years of experience shipping production-grade software. From startups to enterprise teams — focused on architecture, performance, and developer experience.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo("#projects")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#d4a843] text-slate-900 font-semibold rounded-md hover:bg-[#c49a3a] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] shadow-lg shadow-[#d4a843]/20"
            >
              View My Work
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-slate-600 text-slate-300 font-medium rounded-md hover:border-[#d4a843] hover:text-[#d4a843] transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="text-slate-600 text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#d4a843]/40 to-transparent" />
      </div>
    </section>
  );
}
