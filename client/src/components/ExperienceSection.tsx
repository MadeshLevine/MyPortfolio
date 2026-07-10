/**
 * Experience Section — Slate Meridian Design
 * Timeline with amber accent dots and gradient line.
 * Cards with hover elevation and amber border reveal.
 * Monospace for dates and tags; serif for card titles.
 */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Briefcase, GraduationCap } from "lucide-react";

const EXPERIENCE = [
  {
    type: "work",
    title: "[Job Title]",
    company: "[Company Name]",
    period: "[Month Year] — Present",
    description:
      "[Describe your responsibilities, achievements, and technologies used. Focus on measurable impact — e.g., 'Reduced API response times by 40% through query optimization and caching strategy'.]",
    tags: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    type: "work",
    title: "[Previous Job Title]",
    company: "[Previous Company]",
    period: "[Month Year] — [Month Year]",
    description:
      "[Describe your responsibilities and achievements in this role. Highlight specific deliverables and technologies.]",
    tags: ["Python", "Django", "PostgreSQL"],
  },
  {
    type: "education",
    title: "[Degree Name]",
    company: "[University Name]",
    period: "[Year] — [Year]",
    description:
      "[Brief description of your studies, relevant coursework, thesis, or academic achievements.]",
    tags: ["Computer Science", "Software Engineering"],
  },
];

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-4">
            <span
              className="text-[#d4a843] text-sm font-medium tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              03
            </span>
            <span className="w-16 h-[2px] bg-[#d4a843]" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1e293b]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Experience & Education
            </h2>
          </div>
          <p className="text-slate-500 mb-14 ml-0 md:ml-[calc(2ch+64px+16px)]">
            [Your career timeline and educational background.]
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical gradient line */}
            <div className="absolute left-0 md:left-[156px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#d4a843]/70 via-[#d4a843]/25 to-transparent" />

            <div className="space-y-10">
              {EXPERIENCE.map((item, idx) => (
                <div key={idx} className="relative pl-8 md:pl-[196px]">
                  {/* Amber dot */}
                  <div className="absolute left-0 md:left-[150px] top-[18px] w-3 h-3 rounded-full bg-[#d4a843] border-[3px] border-white shadow-md z-10" />

                  {/* Card */}
                  <div className="group bg-white rounded-lg p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:border-[#d4a843]/40 transition-all duration-300 hover:-translate-y-0.5">
                    {/* Header row */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {item.type === "work" ? (
                            <Briefcase size={14} className="text-[#d4a843] shrink-0" />
                          ) : (
                            <GraduationCap size={14} className="text-[#d4a843] shrink-0" />
                          )}
                          <h3
                            className="text-lg font-semibold text-[#1e293b] group-hover:text-[#1e293b]/90"
                            style={{ fontFamily: "'DM Serif Display', serif" }}
                          >
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-500 font-medium">
                          {item.company}
                        </p>
                      </div>
                      <span
                        className="text-xs text-slate-400 whitespace-nowrap shrink-0"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {item.period}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-[11px] font-medium bg-slate-50 text-slate-600 rounded-md border border-slate-200"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
