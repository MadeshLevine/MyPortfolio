/**
 * Footer — Slate Meridian Design
 * Minimal footer with logo, copyright, and brand tag.
 * Amber accent on logo dot.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-[#151d2e] border-t border-white/5">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left — logo + copyright */}
          <div className="flex items-center gap-3">
            <img
              src="/manus-storage/logo-dv_5fbbe733.png"
              alt="Logo"
              className="w-5 h-5"
            />
            <span className="text-slate-500 text-sm">
              &copy; {currentYear} [Your Name]. All rights reserved.
            </span>
          </div>
          {/* Right — tech stack credit */}
          <p
            className="text-[11px] text-slate-600 tracking-wide"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            Built with React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
