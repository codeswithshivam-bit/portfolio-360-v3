import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, Command, Copy, ExternalLink, Search, SunMoon, X } from "lucide-react";

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Theme & Links";
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery("");
      setStatusNote(null);
    }
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpToId = (id?: string) => {
    setOpen(false);
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleTheme = () => {
    const btn = document.querySelector<HTMLButtonElement>("header button");
    btn?.click();
    setStatusNote("Theme toggled");
    setTimeout(() => setOpen(false), 350);
  };

  const copyEmail = async () => {
    const mailLink = document.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    const email = mailLink
      ? mailLink.href.replace(/^mailto:/i, "").split("?")[0]
      : "shivam@portfolio.dev";
    try {
      await navigator.clipboard.writeText(email);
      setStatusNote(`Copied ${email}`);
    } catch {
      setStatusNote(email);
    }
    setTimeout(() => setOpen(false), 700);
  };

  const actions = useMemo<PaletteAction[]>(
    () => [
      { id: "top", label: "Top / 360° Showcase", hint: "Scroll to start", group: "Navigate", run: () => jumpToId() },
      { id: "about", label: "01 / About", hint: "#about", group: "Navigate", run: () => jumpToId("about") },
      { id: "work", label: "Selected Work", hint: "#work", group: "Navigate", run: () => jumpToId("work") },
      { id: "skills", label: "Skills & Stack", hint: "#skills", group: "Navigate", run: () => jumpToId("skills") },
      { id: "services", label: "Services", hint: "#services", group: "Navigate", run: () => jumpToId("services") },
      { id: "contact", label: "Contact", hint: "#contact", group: "Navigate", run: () => jumpToId("contact") },
      { id: "theme", label: "Toggle Light / Dark Theme", hint: "Appearance", group: "Theme & Links", run: toggleTheme },
      {
        id: "github",
        label: "Open GitHub Profile",
        hint: "codeswithshivam-bit",
        group: "Theme & Links",
        run: () => {
          window.open("https://github.com/codeswithshivam-bit", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      { id: "email", label: "Copy Email Address", hint: "Clipboard", group: "Theme & Links", run: copyEmail },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <>
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          title="Back to top"
          className="cmd-scroll-top inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.16em] transition cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="cmd-backdrop fixed inset-0 z-70 flex items-start justify-center px-4 pt-24 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="cmd-modal w-full max-w-lg rounded-3xl border overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-search-row flex items-center gap-2.5 px-4 py-3.5 border-b">
              <Search className="h-4 w-4 opacity-60 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, switch theme, or copy email..."
                className="cmd-input flex-1 bg-transparent text-sm outline-none"
              />
              {statusNote && (
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] text-emerald-400">
                  {statusNote}
                </span>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="cmd-close flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs opacity-65">No matching actions found.</p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="cmd-item flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-xs font-medium">
                      {item.id === "theme" ? (
                        <SunMoon className="h-3.5 w-3.5 opacity-75" />
                      ) : item.id === "github" ? (
                        <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                      ) : item.id === "email" ? (
                        <Copy className="h-3.5 w-3.5 opacity-75" />
                      ) : (
                        <Command className="h-3.5 w-3.5 opacity-60" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.12em] opacity-60">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
