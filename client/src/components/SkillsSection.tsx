import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SKILL_CATEGORIES = [
  {
    name: "Frontend",
    skills: [
      { name: "React / React Native", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python", level: 80 },
      { name: "PostgreSQL", level: 82 },
      { name: "REST / GraphQL", level: 88 },
      { name: "Docker", level: 75 },
    ],
  },
  {
    name: "Tools & Platforms",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "AWS / Cloud", level: 78 },
      { name: "CI/CD", level: 80 },
      { name: "Linux", level: 82 },
      { name: "Agile / Scrum", level: 88 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, isVisible } = useScrollAnimation(0.3);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-[#1e293b]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {name}
        </span>
        <span className="text-xs text-slate-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {level}%
        </span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#d4a843] rounded-full transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            width: isVisible ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 md:py-32 bg-[#1e293b] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/manus-storage/abstract-lines_0dc59966.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[#d4a843] text-sm font-medium tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              02
            </span>
            <span className="w-16 h-[2px] bg-[#d4a843]" />
            <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
              Technical Skills
            </h2>
          </div>
          <p className="text-slate-400 max-w-xl mb-12 ml-0 md:ml-[calc(2ch+64px+16px)]">
            [Update skill levels and categories to reflect your actual proficiency.]
          </p>

          {/* Skills grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SKILL_CATEGORIES.map((cat, catIdx) => (
              <div key={cat.name} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                <h3 className="text-[#d4a843] text-lg font-semibold mb-5" style={{ fontFamily: "'DM Serif Display', serif" }}>
                  {cat.name}
                </h3>
                {cat.skills.map((skill, idx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIdx * 200 + idx * 80}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
