/**
 * About Section — Slate Meridian Design
 * Editorial 2/3 + 1/3 asymmetric grid.
 * Left-weighted content with right-side image.
 * Amber rule accents and monospace metadata.
 */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const QUICK_FACTS = [
  { label: "Location", value: "[Your City]" },
  { label: "Experience", value: "[X+ Years]" },
  { label: "Focus", value: "[Full-Stack]" },
  { label: "Education", value: "[Degree]" },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section header — left-aligned with amber accents */}
          <div className="flex items-center gap-4 mb-14">
            <span
              className="text-[#d4a843] text-sm font-medium tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              01
            </span>
            <span className="w-16 h-[2px] bg-[#d4a843]" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1e293b]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              About Me
            </h2>
          </div>

          {/* 2/3 + 1/3 grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Left column — 3/5 */}
            <div className="lg:col-span-3">
              <p className="text-lg text-slate-600 leading-[1.75] mb-6">
                [Your bio paragraph — describe your background, what drives you as a developer, and the kind of problems you enjoy solving. Focus on measurable impact and technical philosophy.]
              </p>
              <p className="text-base text-slate-500 leading-[1.75] mb-10">
                [Second paragraph — your approach to software development: clean architecture, testing practices, team collaboration, or open-source contributions.]
              </p>

              {/* Quick facts with amber left border */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                {QUICK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-l-2 border-[#d4a843]/50 pl-4"
                  >
                    <p
                      className="text-[10px] text-slate-400 uppercase tracking-[0.15em] mb-0.5"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {fact.label}
                    </p>
                    <p className="text-sm font-semibold text-[#1e293b]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column — 2/5, image with accent frame */}
            <div className="lg:col-span-2 relative">
              <div className="rounded-lg overflow-hidden shadow-md">
                <img
                  src="/manus-storage/code-workspace_22f3eaf8.png"
                  alt="Developer workspace"
                  className="w-full h-56 md:h-72 lg:h-full object-cover"
                />
              </div>
              {/* Decorative amber frame */}
              <div className="absolute -bottom-3 -right-3 w-20 h-20 border-2 border-[#d4a843]/30 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
