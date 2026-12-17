import React, { useEffect, useState } from "react";
import { Command, Sparkles } from "lucide-react";

export const StatusDock: React.FC = () => {
  const [timeStr, setTimeStr] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Live IST clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setTimeStr(`${formatted.toUpperCase()} IST`);
      } catch {
        setTimeStr("IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Route-change toast feedback
  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace(/^#\/?/, "").toLowerCase();
      const label =
        h === "projects"
          ? "Viewing Projects (12 builds)"
          : h === "resume"
          ? "Viewing Interactive Resume"
          : h === "notes"
          ? "Viewing Engineering Notes"
          : "Back to 360° Home";
      setToast(label);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true, bubbles: true })
    );
  };

  return (
    <>
      {/* Bottom-center transient route toast */}
      {toast && (
        <div role="status" aria-live="polite" className="status-toast print:hidden">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Bottom-right live status + clock + ⌘K trigger dock */}
      <div className="status-dock print:hidden" aria-label="Availability and quick actions">
        <span className="status-dock-live">
          <span className="status-dot" aria-hidden="true" />
          <span className="hidden sm:inline">Open to Work</span>
        </span>

        <span className="status-dock-divider hidden md:inline" aria-hidden="true" />

        <span className="status-dock-time hidden md:inline font-mono-code">
          {timeStr}
        </span>

        <button
          type="button"
          onClick={openCommandPalette}
          title="Open Quick Command Palette (Cmd+K)"
          className="status-dock-cmd font-mono-code cursor-pointer"
        >
          <Command className="h-3 w-3" />
          <span>K</span>
        </button>
      </div>
    </>
  );
};
