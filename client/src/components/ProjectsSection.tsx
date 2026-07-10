/**
 * Projects Section — Slate Meridian Design
 * Asymmetric grid with elevated cards.
 * Amber accent on hover title, card border, and image overlay.
 * Monospace tech tags; serif card titles.
 */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "[Project Name]",
    description:
      "[Brief description — what it does, the problem it solves, and your specific contribution. Keep it focused on technical outcomes.]",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/manus-storage/abstract-lines_0dc59966.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "[Project Name]",
    description:
      "[Brief description — highlight the technical challenges overcome and the architecture decisions made.]",
    tech: ["Python", "FastAPI", "Docker", "Redis"],
    image: "/manus-storage/abstract-lines_0dc59966.png",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "[Project Name]",
    description:
      "[Brief description — mention scale, performance metrics, or unique features that differentiate this project.]",
    tech: ["Next.js", "Tailwind CSS", "MongoDB", "AWS"],
    image: "/manus-storage/abstract-lines_0dc59966.png",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 md:py-32 bg-[#fafaf8]">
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
              04
            </span>
            <span className="w-16 h-[2px] bg-[#d4a843]" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1e293b]"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Featured Projects
            </h2>
          </div>
          <p className="text-slate-500 mb-14 ml-0 md:ml-[calc(2ch+64px+16px)]">
            [Select projects that demonstrate your strongest technical capabilities.]
          </p>

          {/* Projects grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-lg overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#d4a843]/30 transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Image with amber overlay on hover */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b]/70 via-[#1e293b]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Amber accent bar at bottom of image */}
                  <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-[#d4a843] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-lg font-semibold text-[#1e293b] mb-2 group-hover:text-[#d4a843] transition-colors duration-300"
                    style={{ fontFamily: "'DM Serif Display', serif" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-[1.7] mb-5">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-[11px] font-medium bg-slate-50 text-slate-600 rounded border border-slate-200"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-5">
                    <a
                      href={project.liveUrl}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1e293b] hover:text-[#d4a843] transition-colors duration-200"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-[#1e293b] transition-colors duration-200"
                    >
                      <Github size={14} />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
