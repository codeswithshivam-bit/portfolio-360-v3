import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon, ChevronDown, Briefcase, FileText, BookOpen } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const PAGE_LINKS = [
  { label: "Projects", desc: "Full case studies", href: "#/projects", icon: Briefcase },
  { label: "Resume", desc: "CV & PDF export", href: "#/resume", icon: FileText },
  { label: "Notes", desc: "Dev journal", href: "#/notes", icon: BookOpen },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ["about", "work", "skills", "services", "contact"];
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            current = "#" + id;
            break;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPagesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPagesOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setPagesOpen(false);

    if (href.startsWith("#/")) {
      window.location.hash = href.slice(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (href === "#") {
      window.location.hash = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const currentHash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
    if (currentHash === "projects" || currentHash === "resume" || currentHash === "notes") {
      window.location.hash = "/";
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isLight = theme === "light";

  return (
    <>
      <header
        className={"fixed top-0 left-0 right-0 z-40 transition-all duration-500 " + (
          scrolled
            ? isLight
              ? "bg-[#f6f6f8]/85 backdrop-blur-md border-b border-black/10 py-3.5"
              : "bg-[#070708]/80 backdrop-blur-md border-b border-white/10 py-3.5"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 md:px-12">
          <a
            href="#/"
            onClick={(e) => handleNavClick(e, "#")}
            className="font-display text-lg font-bold tracking-[0.2em] uppercase text-white shrink-0"
          >
            SHIVAM
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`nav-spy-link text-xs uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${activeSection === item.href ? "is-active text-white" : "text-white/65 hover:text-white"}`}
              >
                {item.label}
              </a>
            ))}

            {/* Pages dropdown beside Contact */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setPagesOpen((prev) => !prev)}
                aria-expanded={pagesOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/85 hover:text-white hover:border-white/45 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Pages</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${pagesOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {pagesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    role="menu"
                    className={`absolute right-0 mt-3 w-56 rounded-2xl border p-2 backdrop-blur-xl shadow-2xl ${
                      isLight
                        ? "bg-white/95 border-indigo-500/20 text-slate-900"
                        : "bg-[#0e0e14]/95 border-white/15 text-white"
                    }`}
                  >
                    {PAGE_LINKS.map((page) => {
                      const Icon = page.icon;
                      return (
                        <a
                          key={page.label}
                          href={page.href}
                          role="menuitem"
                          onClick={(e) => handleNavClick(e, page.href)}
                          className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            isLight ? "hover:bg-indigo-50" : "hover:bg-white/10"
                          }`}
                        >
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isLight ? "text-indigo-600" : "text-sky-400"
                            }`}
                          />
                          <div className="flex flex-col">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1">
                              {page.label}
                              <ArrowUpRight className="h-3 w-3 opacity-60" />
                            </span>
                            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-white/55"}`}>
                              {page.desc}
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-mono-code uppercase tracking-[0.14em] text-white hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              <span>{isLight ? "Dark" : "Light"}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              Let&apos;s Work Together <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-mono-code uppercase text-white"
            >
              {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
              <span>{isLight ? "Dark" : "Light"}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2 text-white/80 hover:text-white"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070708] p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold tracking-[0.2em] text-white">SHIVAM</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.14em] text-white"
                >
                  {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                  <span>{isLight ? "Dark" : "Light"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Navigation Menu"
                  className="p-2 text-white/80"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <nav className="flex flex-col gap-4">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx }}
                    className="font-display text-3xl font-semibold tracking-tight text-white/90 hover:text-white"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <div className="border-t border-white/15 pt-5 space-y-2">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.24em] text-white/50">Pages</p>
                <div className="flex flex-wrap gap-2">
                  {PAGE_LINKS.map((page) => (
                    <a
                      key={page.label}
                      href={page.href}
                      onClick={(e) => handleNavClick(e, page.href)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-white"
                    >
                      {page.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="flex items-center justify-center gap-2 rounded-full bg-white py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black"
            >
              Let&apos;s Work Together <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
