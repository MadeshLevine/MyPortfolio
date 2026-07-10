/**
 * Contact Section — Slate Meridian Design
 * Dark slate background with amber accents.
 * Contact info with icon boxes + form with glass-morphism.
 * Amber border on focus, amber CTA button.
 */
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Mail, MapPin, Linkedin, Github, Phone, ArrowRight } from "lucide-react";

const CONTACT_ITEMS = [
  { icon: Mail, label: "Email", value: "[your.email@example.com]", href: "mailto:[your.email@example.com]" },
  { icon: Phone, label: "Phone", value: "[+1 XXX XXX XXXX]", href: "tel:[+1 XXX XXX XXXX]" },
  { icon: MapPin, label: "Location", value: "[Your City, Country]", href: undefined },
  { icon: Linkedin, label: "LinkedIn", value: "[linkedin.com/in/yourprofile]", href: "https://linkedin.com" },
  { icon: Github, label: "GitHub", value: "[github.com/yourusername]", href: "https://github.com" },
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1e293b] relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-15">
        <img
          src="/manus-storage/contact-bg_0d1c479b.png"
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
            <span
              className="text-[#d4a843] text-sm font-medium tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              05
            </span>
            <span className="w-16 h-[2px] bg-[#d4a843]" />
            <h2
              className="text-3xl md:text-4xl font-bold text-white"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Get in Touch
            </h2>
          </div>
          <p className="text-slate-400 mb-14 ml-0 md:ml-[calc(2ch+64px+16px)]">
            Open to new opportunities. Let's discuss how I can contribute to your team.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact info — 2/5 */}
            <div className="lg:col-span-2 space-y-6">
              {CONTACT_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 group"
                >
                  {/* Icon box */}
                  <div className="w-10 h-10 rounded-md bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#d4a843]/50 transition-colors duration-300">
                    <item.icon size={18} className="text-[#d4a843]" />
                  </div>
                  {/* Text */}
                  <div>
                    <p
                      className="text-[10px] text-slate-500 uppercase tracking-[0.15em] mb-0.5"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-200 hover:text-[#d4a843] transition-colors duration-200"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-200">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact form — 3/5 */}
            <div className="lg:col-span-3">
              <form
                className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="text-[10px] text-slate-400 uppercase tracking-[0.15em] mb-2 block"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="[Your Name]"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d4a843] transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label
                      className="text-[10px] text-slate-400 uppercase tracking-[0.15em] mb-2 block"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="[your@email.com]"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d4a843] transition-colors duration-200"
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <label
                    className="text-[10px] text-slate-400 uppercase tracking-[0.15em] mb-2 block"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="[Interview / Collaboration / Opportunity]"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d4a843] transition-colors duration-200"
                  />
                </div>
                <div className="mt-5">
                  <label
                    className="text-[10px] text-slate-400 uppercase tracking-[0.15em] mb-2 block"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="[Your message...]"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#d4a843] transition-colors duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full py-3.5 bg-[#d4a843] text-slate-900 font-semibold rounded-md hover:bg-[#c49a3a] transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
