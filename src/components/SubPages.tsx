import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Bookmark, BookOpen, Briefcase, Check, Code2, Copy, Download, Eye, FileText, GitCompare, Printer, Search, Shuffle, Sparkles, X } from "lucide-react";

export type PageRoute = "home" | "projects" | "resume" | "notes";

interface SubPageProps {
  onNavigate: (route: PageRoute) => void;
}

const ALL_PROJECTS = [
  {
    title: "Portfolio 360° (v3)",
    category: "Frontend",
    year: "2026",
    role: "Creator & Frontend Engineer",
    status: "Production Ready",
    summary:
      "Scroll-scrubbed 126-frame 360° canvas showcase with dual Dark/Light themes, GSAP motion, and a built-in Cmd+K command palette.",
    highlights: [
      "Preloaded 126-frame 360° canvas sequence synced to GSAP ScrollTrigger.",
      "Isolated Dark & Light theme tokens with edge-faded canvas blending.",
      "Keyboard-accessible Cmd+K command palette and multi-page hash routes.",
    ],
    stack: ["React", "TypeScript", "GSAP", "Tailwind CSS", "Vite"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Momo AI Assistant",
    category: "AI & Builds",
    year: "2026",
    role: "AI & Workflow Builder",
    status: "Active Iteration",
    summary:
      "Emotion-aware assistant workflow combining conversational prompts, voice/realtime pipelines, and task automation concepts with Team M2.",
    highlights: [
      "Hinglish, Hindi, English, and multilingual conversational persona design.",
      "Session memory and structured prompt orchestration for responsive replies.",
      "Designed around calm, context-aware interaction and clear tool boundaries.",
    ],
    stack: ["Python", "LiveKit", "Realtime API", "JSON Memory"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Team M2 Multi-Project Suite",
    category: "Full-Stack",
    year: "2026",
    role: "Full-Stack Collaborator",
    status: "Shipped",
    summary:
      "Collaborative engineering builds focused on modular web interfaces, clean API design, and fast deployment workflows.",
    highlights: [
      "Reusable UI components with consistent spacing and responsive layouts.",
      "Streamlined Git branching, reviews, and rapid Vercel/Vite previews.",
      "Structured full-stack architecture separating presentation and data logic.",
    ],
    stack: ["Node.js", "Next.js", "React", "Git & GitHub"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Java OOP Foundations",
    category: "Full-Stack",
    year: "2025–2026",
    role: "Core Systems & OOP",
    status: "Foundational",
    summary:
      "Core object-oriented architecture exercises, data structures, and problem-solving modules written in clean, maintainable Java.",
    highlights: [
      "Strong emphasis on encapsulation, interfaces, inheritance, and clean state.",
      "Builds algorithmic problem-solving speed transferable across TypeScript & Node.",
      "Focused on readable, modular code structure and predictable behavior.",
    ],
    stack: ["Java", "OOP", "DSA", "Git"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Next.js App Router Starter",
    category: "Full-Stack",
    year: "2026",
    role: "Full-Stack Developer",
    status: "Template Ready",
    summary:
      "Editable full-stack web template with server/client boundaries, structured routing, and responsive UI sections.",
    highlights: [
      "Clean page layout and reusable navigation patterns.",
      "Ready to connect to REST or database endpoints for your next build.",
      "Replace this summary and highlights with your own project details.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Motion UI Component Lab",
    category: "Frontend",
    year: "2026",
    role: "UI & Motion Engineer",
    status: "In Progress",
    summary:
      "Experimental playground for magnetic buttons, glassmorphic cards, scroll reveals, and theme-aware micro-interactions.",
    highlights: [
      "Smooth easing curves tuned for desktop and mobile viewports.",
      "Respects prefers-reduced-motion accessibility preferences.",
      "Swap in custom demos, screenshots, or live links anytime.",
    ],
    stack: ["React", "GSAP", "Framer Motion", "CSS"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Prompt & Memory Engine",
    category: "AI & Builds",
    year: "2026",
    role: "AI Builder",
    status: "Prototype",
    summary:
      "Structured prompt templates, persona rules, and lightweight JSON session history for consistent assistant behavior.",
    highlights: [
      "Modular instructions for tone, language switching, and fallbacks.",
      "Safe separation between client UI and server/local credentials.",
      "Edit this block to document your custom AI experiments.",
    ],
    stack: ["Python", "JSON", "Prompt Engineering", "APIs"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "REST API & Auth Service",
    category: "Full-Stack",
    year: "2026",
    role: "Backend & API Builder",
    status: "Draft / Editable",
    summary:
      "Starter service block for CRUD endpoints, request validation, environment configuration, and structured error handling.",
    highlights: [
      "Organized route handlers and reusable service helpers.",
      "Environment-driven config ready for local or cloud hosting.",
      "Customize endpoint details and architecture notes as you build.",
    ],
    stack: ["Node.js", "Express", "REST API", "Git"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Market Watchlist Dashboard",
    category: "Frontend",
    year: "2026",
    role: "Frontend & Data UI",
    status: "Concept / Editable",
    summary:
      "Clean interface concept for tracking watchlists, notes, and quick tags with crisp typography and dark/light support.",
    highlights: [
      "Scannable card grid with fast filtering and status badges.",
      "Designed for clarity and low visual clutter.",
      "Update with your own stock/market tracker or analytics build.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Smart Study & Notes Hub",
    category: "AI & Builds",
    year: "2026",
    role: "Product & AI Builder",
    status: "Concept / Editable",
    summary:
      "Workspace concept for organizing lecture summaries, flashcards, and quick Q&A workflows for college coursework.",
    highlights: [
      "Structured topic cards and quick-review summaries.",
      "Built for fast scanning during exam prep and project sprints.",
      "Edit this card with your own study or productivity tool.",
    ],
    stack: ["React", "TypeScript", "AI Workflows", "Tailwind CSS"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Design System & Theme Tokens",
    category: "Frontend",
    year: "2026",
    role: "Design Systems",
    status: "Active",
    summary:
      "Shared color tokens, badge styles, button treatments, and layout spacing rules keeping multi-view apps cohesive.",
    highlights: [
      "Consistent dark and light surface contrast across views.",
      "Reusable pill, card, and modal primitives.",
      "Add your own Figma-to-code or UI kit notes here.",
    ],
    stack: ["CSS", "Tailwind CSS", "TypeScript", "React"],
    link: "https://github.com/codeswithshivam-bit",
  },
  {
    title: "Project Slot #12 (Custom)",
    category: "Full-Stack",
    year: "2026",
    role: "Your Role Here",
    status: "Ready to Edit",
    summary:
      "Reserved 12th project slot—replace this title, category, stack, and bullet points with your next upcoming build.",
    highlights: [
      "Highlight #1 — add key feature or outcome.",
      "Highlight #2 — add architecture or performance note.",
      "Highlight #3 — add live demo or repo link.",
    ],
    stack: ["React", "Node.js", "TypeScript", "Vercel"],
    link: "https://github.com/codeswithshivam-bit",
  },
];

type ProjectItem = (typeof ALL_PROJECTS)[number];

const NOTES_ARTICLES = [
  {
    id: "canvas-360",
    date: "Dec 2026",
    readTime: "2 min read",
    topic: "360° & Canvas",
    title: "Building Smooth 360° Scroll-Scrubbed Canvas Heroes",
    summary:
      "How preloading image sequences and pairing GSAP ScrollTrigger with DPR-scaled canvas rendering keeps scroll buttery.",
    takeaway: "Preloaded frames + DPR scaling eliminate video keyframe seek stutter.",
    body:
      "Instead of scrubbing a compressed MP4 directly (which often stutters on keyframe seeks), preloading lightweight frame sequences into memory lets you draw exact frames at device pixel ratio on a 2D canvas. Pairing that with soft radial/linear edge fades helps the portrait blend seamlessly into both dark and light backgrounds.",
  },
  {
    id: "dual-theme",
    date: "Dec 2026",
    readTime: "2 min read",
    topic: "UI & Themes",
    title: "Designing Isolated Dark & Light Themes Without Breaking Layouts",
    summary:
      "Scoping light-theme styles under html.light-theme so your original dark theme stays untouched during rapid iteration.",
    takeaway: "Scoping theme overrides cleanly prevents accidental visual regressions.",
    body:
      "When retrofitting a light theme onto a dark-first portfolio, scoping overrides under html.light-theme prevents accidental regressions. Combining subtle surface elevation, high-contrast ink tokens, and restrained accent gradients keeps both modes feeling intentional.",
  },
  {
    id: "java-oop",
    date: "Nov 2026",
    readTime: "2 min read",
    topic: "Java & Systems",
    title: "Why Strong Java & OOP Fundamentals Still Speed Up Full-Stack Work",
    summary:
      "Translating clean class boundaries, encapsulation, and predictable state models into TypeScript and React.",
    takeaway: "Clear boundaries and single responsibility make UI and API code easier to scale.",
    body:
      "Thinking in clear contracts and single-responsibility modules transfers directly from Java into React components and Node.js APIs. Less coupled code means faster UI polish and far fewer bugs when shipping updates.",
  },
  {
    id: "ai-workflows",
    date: "Dec 2026",
    readTime: "2 min read",
    topic: "AI & Workflows",
    title: "Structuring Persona Prompts, Memory & Safe Tool Boundaries",
    summary:
      "Keeping assistant instructions modular, storing lightweight session context cleanly, and separating client UI from secrets.",
    takeaway: "Never expose private keys or desktop-only privileges inside browser bundles.",
    body:
      "When experimenting with AI assistants and workflows, clear persona rules and concise response constraints keep interactions consistent. Equally important is separating web UI code from local system tools or private credentials so deployments stay safe and reliable.",
  },
  {
    id: "perf-a11y",
    date: "Dec 2026",
    readTime: "1 min read",
    topic: "UI & Themes",
    title: "Keyboard Shortcuts, Focus Rings & Reduced Motion Polish",
    summary:
      "Small details like Cmd+K navigation, visible focus outlines, sitemap/robots files, and prefers-reduced-motion support.",
    takeaway: "Accessibility and keyboard ergonomics elevate everyday usability across devices.",
    body:
      "A portfolio feels finished when keyboard users, screen readers, and motion-sensitive visitors are all accounted for. Visible focus-visible rings, reduced-motion fallbacks, clean metadata, and quick command navigation turn visual polish into real usability.",
  },
  {
    id: "note-draft-slot",
    date: "Dec 2026",
    readTime: "1 min read",
    topic: "Java & Systems",
    title: "Editable Note Slot #06 — Your Next Engineering Takeaway",
    summary:
      "Replace this entry with lessons from your next VIT build, algorithm session, or full-stack deployment.",
    takeaway: "Write down one lesson right after fixing a tricky bug while the context is fresh.",
    body:
      "Short notes captured right after solving a tough layout, animation, or build issue become a personal playbook over time. Edit this object inside NOTES_ARTICLES in src/components/SubPages.tsx whenever you want to publish a new note.",
  },
];

export const PageSwitcherBar: React.FC<{
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}> = ({ route, onNavigate }) => {
  const items: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: "Home", icon: <Code2 className="h-3.5 w-3.5" /> },
    { id: "projects", label: "Projects", icon: <Briefcase className="h-3.5 w-3.5" /> },
    { id: "resume", label: "Resume", icon: <FileText className="h-3.5 w-3.5" /> },
    { id: "notes", label: "Notes", icon: <BookOpen className="h-3.5 w-3.5" /> },
  ];

  return (
    <nav aria-label="Site pages" className="subpage-switcher">
      {items.map((item) => {
        const active = route === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`subpage-switch-btn ${active ? "is-active" : ""}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export const ProjectsPage: React.FC<SubPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"featured" | "newest">("featured");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedStack, setCopiedStack] = useState<string | null>(null);
  const [tilts, setTilts] = useState<Record<string, { rx: number; ry: number; mx: number; my: number }>>({});
  const [savedTitles, setSavedTitles] = useState<string[]>(["Portfolio 360° (v3)"]);
  const [onlySaved, setOnlySaved] = useState<boolean>(false);
  const [compareTitles, setCompareTitles] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);

  const categories = ["All", "Frontend", "AI & Builds", "Full-Stack"];
  const quickStacks = ["React", "TypeScript", "Next.js", "Java", "GSAP", "Node.js", "Python"];

  const toggleSaved = (title: string) => {
    setSavedTitles((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const toggleCompare = (title: string) => {
    setCompareTitles((prev) => {
      if (prev.includes(title)) return prev.filter((t) => t !== title);
      if (prev.length >= 3) return [...prev.slice(1), title];
      return [...prev, title];
    });
  };

  const comparedProjects = useMemo(
    () => ALL_PROJECTS.filter((p) => compareTitles.includes(p.title)),
    [compareTitles]
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_PROJECTS.filter((p) => {
      const matchesCat = filter === "All" || p.category === filter;
      const matchesSaved = !onlySaved || savedTitles.includes(p.title);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesSaved && matchesQuery;
    });
    if (sortOrder === "newest") {
      return [...list].sort((a, b) => b.year.localeCompare(a.year));
    }
    return list;
  }, [filter, search, sortOrder, onlySaved, savedTitles]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>, title: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    setTilts((prev) => ({
      ...prev,
      [title]: {
        rx: Number((-py * 8).toFixed(2)),
        ry: Number((px * 8).toFixed(2)),
        mx: Math.round(x),
        my: Math.round(y),
      },
    }));
  };

  const handleCardLeave = (title: string) => {
    setTilts((prev) => {
      const next = { ...prev };
      delete next[title];
      return next;
    });
  };

  const handleRandomBuild = () => {
    if (visible.length === 0) return;
    const randomItem = visible[Math.floor(Math.random() * visible.length)];
    setSelectedProject(randomItem);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: visible.length,
      projects: visible,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shivam-projects-2026.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyStack = async (project: ProjectItem) => {
    const text = `${project.title} (${project.year}) — ${project.stack.join(", ")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStack(project.title);
      setTimeout(() => setCopiedStack(null), 1800);
    } catch {
      setCopiedStack(null);
    }
  };

  return (
    <main className="subpage-shell proj-page">
      <div className="proj-ambient-orb proj-orb-a" aria-hidden="true" />
      <div className="proj-ambient-orb proj-orb-b" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-36 pb-32 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="subpage-back-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.16em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

                    <div className="flex flex-wrap items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.16em]">
            <span className="proj-stat-pill rounded-full px-3 py-1.5 opacity-80">
              Showing {visible.length} / {ALL_PROJECTS.length} Builds
            </span>
            <button
              type="button"
              onClick={handleRandomBuild}
              className="subpage-back-btn rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5"
            >
              <Shuffle className="h-3 w-3" />
              <span>Random Build</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="subpage-back-btn rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5"
            >
              <Download className="h-3 w-3" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              className={`subpage-filter-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 ${
                onlySaved ? "is-active" : ""
              }`}
            >
              <Bookmark className="h-3 w-3" />
              <span>Saved ({savedTitles.length})</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.28em] opacity-70">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Archive / Interactive Case Studies &amp; Comparator</span>
          </div>
          <h1 className="proj-hero-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Selected Projects &amp; Builds.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base opacity-75 leading-relaxed">
            Hover for 3D depth &amp; spotlight motion, filter by stack, bookmark favorites, or compare up to 3 builds side by side.
          </p>
        </div>

        {/* Filter, Search, Sort & Quick Stack Chips */}
        <div className="proj-controls mb-10 space-y-3.5 rounded-3xl p-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`subpage-filter-pill rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.14em] ${
                    filter === cat ? "is-active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="proj-search-box flex items-center gap-2 rounded-full px-3.5 py-2">
                <Search className="h-3.5 w-3.5 opacity-60 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search React, Java, AI..."
                  aria-label="Search projects"
                  className="w-full sm:w-44 bg-transparent text-xs outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="opacity-65 hover:opacity-100 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === "featured" ? "newest" : "featured"))}
                className="subpage-back-btn rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
              >
                Sort: {sortOrder === "featured" ? "Featured" : "Newest"}
              </button>
            </div>
          </div>

          {/* Quick Stack Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-current/10">
            <span className="font-mono-code text-[9px] uppercase tracking-[0.2em] opacity-55 mr-1.5">
              Quick Stack:
            </span>
            {quickStacks.map((stackItem) => {
              const active = search.toLowerCase() === stackItem.toLowerCase();
              return (
                <button
                  key={stackItem}
                  type="button"
                  onClick={() => setSearch(active ? "" : stackItem)}
                  className={`subpage-tag rounded-full px-2.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em] cursor-pointer ${
                    active ? "ring-2 ring-sky-400" : ""
                  }`}
                >
                  {stackItem}
                </button>
              );
            })}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="subpage-card rounded-3xl p-10 text-center space-y-3">
            <p className="font-display text-xl font-bold">No matching projects found</p>
            <p className="text-xs opacity-70">Try clearing your search filter, saved filter, or category.</p>
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                setSearch("");
                setOnlySaved(false);
              }}
              className="subpage-filter-pill is-active mt-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.14em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((project, idx) => {
              const t = tilts[project.title];
              const isSaved = savedTitles.includes(project.title);
              const isCompared = compareTitles.includes(project.title);
              const style: React.CSSProperties = {
                animationDelay: `${idx * 75}ms`,
                transform: t
                  ? `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) translateY(-4px)`
                  : undefined,
                ["--mx" as string]: t ? `${t.mx}px` : "50%",
                ["--my" as string]: t ? `${t.my}px` : "50%",
              };

              return (
                <article
                  key={project.title}
                  style={style}
                  onMouseMove={(e) => handleCardMove(e, project.title)}
                  onMouseLeave={() => handleCardLeave(project.title)}
                  className={`proj-interactive-card subpage-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                    isCompared ? "ring-2 ring-sky-400/70" : ""
                  }`}
                >
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between gap-2 font-mono-code text-[10px] uppercase tracking-[0.16em]">
                      <div className="flex items-center gap-2">
                        <span className="proj-badge rounded-full px-2.5 py-1">{project.category}</span>
                        <span className="opacity-65">{project.year}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleSaved(project.title)}
                          aria-label={isSaved ? `Remove ${project.title} from saved` : `Save ${project.title}`}
                          className={`subpage-back-btn rounded-full px-2.5 py-1 inline-flex items-center gap-1 ${
                            isSaved ? "ring-1 ring-amber-400/70" : ""
                          }`}
                        >
                          <Bookmark className={`h-3 w-3 ${isSaved ? "fill-amber-400 text-amber-400" : ""}`} />
                          <span>{isSaved ? "Saved" : "Save"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleCompare(project.title)}
                          aria-label={`Compare ${project.title}`}
                          className={`subpage-back-btn rounded-full px-2.5 py-1 inline-flex items-center gap-1 ${
                            isCompared ? "proj-inspect-btn" : ""
                          }`}
                        >
                          <GitCompare className="h-3 w-3" />
                          <span>{isCompared ? "Added" : "Compare"}</span>
                        </button>
                      </div>
                    </div>

                    <h2 className="font-display text-2xl font-bold tracking-tight">{project.title}</h2>
                    <p className="text-xs font-mono-code uppercase tracking-[0.12em] opacity-65">
                      {project.role} · {project.status}
                    </p>
                    <p className="text-sm leading-relaxed opacity-80">{project.summary}</p>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => setSearch((prev) => (prev.toLowerCase() === tech.toLowerCase() ? "" : tech))}
                          title={`Filter by ${tech}`}
                          className="subpage-tag rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em]"
                        >
                          {tech}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="proj-inspect-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Inspect Build</span>
                      </button>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="subpage-link inline-flex items-center gap-1 font-mono-code text-[11px] uppercase tracking-[0.14em]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Comparison Tray when 1-3 builds are selected */}
      {compareTitles.length > 0 && (
        <div className="proj-compare-tray fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-wrap items-center gap-3 rounded-full px-5 py-2.5 backdrop-blur-xl">
          <span className="font-mono-code text-[10px] uppercase tracking-[0.16em]">
            Compare ({compareTitles.length}/3)
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="subpage-filter-pill is-active rounded-full px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.14em]"
          >
            Open Matrix
          </button>
          <button
            type="button"
            onClick={() => setCompareTitles([])}
            className="font-mono-code text-[10px] uppercase tracking-[0.14em] opacity-70 hover:opacity-100 cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && comparedProjects.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compare selected projects"
          className="proj-modal-backdrop fixed inset-0 z-70 flex items-center justify-center px-4 py-8 backdrop-blur-md overflow-y-auto"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="subpage-card w-full max-w-5xl rounded-3xl p-6 sm:p-8 space-y-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-current/10 pb-4">
              <div>
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] opacity-65">
                  Side-by-Side Build Matrix
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Comparing {comparedProjects.length} Selected Builds
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison modal"
                className="subpage-back-btn flex h-8 w-8 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                comparedProjects.length === 2
                  ? "md:grid-cols-2"
                  : comparedProjects.length >= 3
                  ? "md:grid-cols-3"
                  : ""
              }`}
            >
              {comparedProjects.map((item) => (
                <div key={item.title} className="res-skill-card rounded-2xl p-5 space-y-4">
                  <div className="space-y-1">
                    <span className="proj-badge rounded-full px-2.5 py-0.5 font-mono-code text-[9px] uppercase tracking-[0.14em]">
                      {item.category} · {item.year}
                    </span>
                    <h3 className="font-display text-lg font-bold pt-1">{item.title}</h3>
                    <p className="text-[11px] opacity-70">{item.role} ({item.status})</p>
                  </div>
                  <p className="text-xs leading-relaxed opacity-85">{item.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span key={tech} className="subpage-tag rounded-full px-2.5 py-0.5 font-mono-code text-[9px] uppercase">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1.5 text-xs opacity-80 list-disc pl-4">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="proj-modal-backdrop fixed inset-0 z-70 flex items-center justify-center px-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="subpage-card proj-modal-box w-full max-w-xl rounded-3xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] opacity-65">
                  {selectedProject.category} · {selectedProject.year} · {selectedProject.status}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {selectedProject.title}
                </h2>
                <p className="text-xs opacity-70">{selectedProject.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="subpage-back-btn flex h-8 w-8 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm leading-relaxed opacity-85">{selectedProject.summary}</p>

            <div className="space-y-2.5">
              <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] opacity-65">
                Key Highlights
              </p>
              <ul className="space-y-2 text-xs sm:text-sm leading-relaxed opacity-85 list-disc pl-5">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="subpage-tag rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
              <button
                type="button"
                onClick={() => handleCopyStack(selectedProject)}
                className="subpage-back-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
              >
                {copiedStack === selectedProject.title ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Stack</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Stack</span>
                  </>
                )}
              </button>

              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="subpage-filter-pill is-active inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

const RESUME_SKILLS = [
  { name: "Java & OOP", level: 88, group: "Languages" },
  { name: "TypeScript / JavaScript", level: 85, group: "Languages" },
  { name: "Python", level: 76, group: "Languages" },
  { name: "React & Next.js", level: 88, group: "Frontend & Motion" },
  { name: "Tailwind CSS", level: 92, group: "Frontend & Motion" },
  { name: "GSAP & Framer Motion", level: 84, group: "Frontend & Motion" },
  { name: "Node.js & REST APIs", level: 78, group: "Backend & Tools" },
  { name: "Git, GitHub & Vite", level: 86, group: "Backend & Tools" },
  { name: "Vercel Deployment", level: 82, group: "Backend & Tools" },
];

const RESUME_EXPERIENCE = [
  {
    id: "exp-portfolio",
    title: "Portfolio 360° (v3)",
    org: "Independent Build",
    period: "2026",
    summary: "Designed and engineered a scroll-scrubbed 126-frame 360° interactive portfolio with dual Dark/Light themes.",
    details: [
      "Built a DPR-scaled 2D canvas hero synced with GSAP ScrollTrigger for smooth frame scrubbing.",
      "Added isolated Dark/Light theme tokens, Cmd+K command palette, and multi-page hash routing.",
      "Configured SEO metadata, sitemap, robots.txt, SVG favicon, and prefers-reduced-motion support.",
    ],
  },
  {
    id: "exp-m2",
    title: "Momo AI & Team M2 Builds",
    org: "Collaborative Engineering",
    period: "2026",
    summary: "Built modular web interfaces, prompt workflows, and collaborative full-stack prototypes.",
    details: [
      "Structured conversational prompt instructions and lightweight JSON memory workflows.",
      "Coordinated Git branching, component styling, and fast Vite/Vercel deployments.",
      "Focused on clean UI polish, responsive spacing, and predictable component contracts.",
    ],
  },
];

const RESUME_EDUCATION = [
  {
    id: "edu-vit",
    title: "Vellore Institute of Technology (VIT)",
    sub: "Bachelor of Technology (B.Tech)",
    period: "Class of 2030",
    notes: "Focused on software engineering, Java & OOP foundations, data structures, and full-stack web development.",
  },
  {
    id: "edu-school",
    title: "Jyoti Niketan School, Azamgarh",
    sub: "Senior Secondary (10th & 12th Grade)",
    period: "Completed",
    notes: "Strong analytical and quantitative foundation; active in basketball and chess.",
  },
];

export const ResumePage: React.FC<SubPageProps> = ({ onNavigate }) => {
  const [tab, setTab] = useState<"all" | "experience" | "skills" | "education">("all");
  const [skillGroup, setSkillGroup] = useState<string>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({ "exp-portfolio": true });
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const skillGroups = ["All", "Languages", "Frontend & Motion", "Backend & Tools"];

  const filteredSkills = useMemo(
    () => (skillGroup === "All" ? RESUME_SKILLS : RESUME_SKILLS.filter((s) => s.group === skillGroup)),
    [skillGroup]
  );

  const toggleExp = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllExp = () => {
    const next: Record<string, boolean> = {};
    RESUME_EXPERIENCE.forEach((e) => {
      next[e.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAllExp = () => {
    setExpandedIds({});
  };

  const handleCopySummary = async () => {
    const text =
      "Shivam Singh Chauhan — B.Tech at VIT (Class of 2030) | Java, TypeScript, React, Next.js, Tailwind CSS, GSAP, Node.js | Portfolio 360° (v3)";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleCopyMarkdown = async () => {
    const mdLines = [
      "# Shivam Singh Chauhan",
      "B.Tech Student — Vellore Institute of Technology (Class of 2030)",
      "",
      "## Experience & Builds",
      ...RESUME_EXPERIENCE.flatMap((item) => [
        `### ${item.title} (${item.period}) — ${item.org}`,
        item.summary,
        ...item.details.map((d) => `- ${d}`),
        "",
      ]),
      "## Core Skills",
      ...RESUME_SKILLS.map((s) => `- ${s.name} (${s.group}): ${s.level}%`),
      "",
      "## Education",
      ...RESUME_EDUCATION.map((e) => `- **${e.title}** — ${e.sub} (${e.period}): ${e.notes}`),
    ];
    try {
      await navigator.clipboard.writeText(mdLines.join("\n"));
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      setCopiedMd(false);
    }
  };

  const showExp = tab === "all" || tab === "experience";
  const showSkills = tab === "all" || tab === "skills";
  const showEdu = tab === "all" || tab === "education";

  return (
    <main className="subpage-shell res-page">
      <div className="proj-ambient-orb res-orb-a print:hidden" aria-hidden="true" />
      <div className="proj-ambient-orb res-orb-b print:hidden" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-36 pb-28 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 print:hidden">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="subpage-back-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.16em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="subpage-back-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="subpage-back-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
            >
              {copiedMd ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>MD Copied</span>
                </>
              ) : (
                <>
                  <FileText className="h-3.5 w-3.5" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="subpage-back-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em]"
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Projects</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="subpage-filter-pill is-active inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.16em]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <div className="res-tabs mb-6 flex flex-wrap gap-2 print:hidden" role="tablist" aria-label="Resume sections">
          {(
            [
              { id: "all", label: "Overview" },
              { id: "experience", label: "Experience" },
              { id: "skills", label: "Skills" },
              { id: "education", label: "Education" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`subpage-filter-pill rounded-full px-4 py-2 font-mono-code text-[10px] uppercase tracking-[0.15em] ${
                tab === item.id ? "is-active" : ""
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <article className="subpage-card res-card rounded-3xl p-7 sm:p-10 space-y-9">
          <header className="res-header space-y-3 border-b border-current/10 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-[0.24em] opacity-65">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Curriculum Vitae</span>
              </p>
              <span className="proj-badge rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.14em]">
                Open to Work · VIT &apos;30
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Shivam Singh Chauhan
            </h1>
            <p className="text-sm opacity-75">
              B.Tech Student — Vellore Institute of Technology (Class of 2030) · Jaunpur, Uttar Pradesh
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="subpage-tag rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em]">
                Full-Stack Developer
              </span>
              <span className="subpage-tag rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em]">
                Java &amp; OOP
              </span>
              <span className="subpage-tag rounded-full px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.1em]">
                Interactive UI / Motion
              </span>
            </div>
          </header>

          {showExp && (
            <section className="res-section space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-mono-code text-[11px] uppercase tracking-[0.22em] opacity-65">
                  Experience &amp; Selected Builds
                </h2>
                <div className="flex items-center gap-1.5 print:hidden font-mono-code text-[9px] uppercase tracking-[0.14em]">
                  <button
                    type="button"
                    onClick={expandAllExp}
                    className="subpage-back-btn rounded-full px-2.5 py-1"
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    onClick={collapseAllExp}
                    className="subpage-back-btn rounded-full px-2.5 py-1"
                  >
                    Collapse
                  </button>
                </div>
              </div>

              <div className="res-timeline space-y-4">
                {RESUME_EXPERIENCE.map((item) => {
                  const isOpen = Boolean(expandedIds[item.id]);
                  return (
                    <div key={item.id} className="res-timeline-item">
                      <span className="res-timeline-dot" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => toggleExp(item.id)}
                        aria-expanded={isOpen}
                        className="res-timeline-card w-full text-left rounded-2xl p-4 sm:p-5 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold tracking-tight">{item.title}</h3>
                            <p className="text-xs opacity-65">{item.org}</p>
                          </div>
                          <div className="flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.14em] opacity-70">
                            <span>{item.period}</span>
                            <span className="print:hidden">{isOpen ? "−" : "+"}</span>
                          </div>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm opacity-80 leading-relaxed">{item.summary}</p>
                        {isOpen && (
                          <ul className="mt-3 pt-3 border-t border-current/10 space-y-1.5 text-xs sm:text-sm opacity-85 list-disc pl-5">
                            {item.details.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {showSkills && (
            <section className="res-section space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-mono-code text-[11px] uppercase tracking-[0.22em] opacity-65">
                  Core Skills &amp; Proficiency
                </h2>
                <div className="flex flex-wrap gap-1.5 print:hidden">
                  {skillGroups.map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setSkillGroup(grp)}
                      className={`subpage-filter-pill rounded-full px-3 py-1 font-mono-code text-[9px] uppercase tracking-[0.14em] ${
                        skillGroup === grp ? "is-active" : ""
                      }`}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredSkills.map((skill, idx) => (
                  <div
                    key={skill.name}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="res-skill-card rounded-2xl p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{skill.name}</span>
                      <span className="font-mono-code text-[10px] opacity-65">{skill.level}%</span>
                    </div>
                    <div className="res-skill-track h-1.5 w-full rounded-full overflow-hidden">
                      <div
                        className="res-skill-fill h-full rounded-full"
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${idx * 70 + 120}ms`,
                        }}
                      />
                    </div>
                    <p className="font-mono-code text-[9px] uppercase tracking-[0.16em] opacity-55">
                      {skill.group}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {showEdu && (
            <section className="res-section space-y-4">
              <h2 className="font-mono-code text-[11px] uppercase tracking-[0.22em] opacity-65">
                Education
              </h2>
              <div className="res-timeline space-y-4">
                {RESUME_EDUCATION.map((edu) => (
                  <div key={edu.id} className="res-timeline-item">
                    <span className="res-timeline-dot" aria-hidden="true" />
                    <div className="res-timeline-card rounded-2xl p-4 sm:p-5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold tracking-tight">
                          {edu.title}
                        </h3>
                        <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] opacity-70">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium opacity-75">{edu.sub}</p>
                      <p className="text-xs sm:text-sm opacity-80 leading-relaxed pt-1">{edu.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="res-section space-y-2 pt-2 border-t border-current/10">
            <h2 className="font-mono-code text-[11px] uppercase tracking-[0.22em] opacity-65">Interests</h2>
            <p className="text-sm opacity-80">Stock Market · Basketball · Chess · Interactive UI/UX</p>
          </section>
        </article>
      </div>
    </main>
  );
};

export const NotesPage: React.FC<SubPageProps> = ({ onNavigate }) => {
  const [topic, setTopic] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ "canvas-360": true });
  const [savedIds, setSavedIds] = useState<string[]>(["canvas-360"]);
  const [onlySavedNotes, setOnlySavedNotes] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const topics = ["All", "360° & Canvas", "UI & Themes", "Java & Systems", "AI & Workflows"];

  const toggleSavedNote = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return NOTES_ARTICLES.filter((n) => {
      const matchesTopic = topic === "All" || n.topic === topic;
      const matchesSaved = !onlySavedNotes || savedIds.includes(n.id);
      const matchesQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q) ||
        n.topic.toLowerCase().includes(q);
      return matchesTopic && matchesSaved && matchesQuery;
    });
  }, [topic, search, onlySavedNotes, savedIds]);

  const toggleNote = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    visible.forEach((n) => {
      next[n.id] = true;
    });
    setOpenIds((prev) => ({ ...prev, ...next }));
  };

  const collapseAll = () => {
    const next = { ...openIds };
    visible.forEach((n) => {
      next[n.id] = false;
    });
    setOpenIds(next);
  };

  const handleRandomNote = () => {
    if (visible.length === 0) return;
    const pick = visible[Math.floor(Math.random() * visible.length)];
    setOpenIds((prev) => ({ ...prev, [pick.id]: true }));
    const el = document.getElementById(`note-${pick.id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleExportMarkdown = () => {
    const content = visible
      .map(
        (n) =>
          `## ${n.title}\n- **Topic:** ${n.topic} | **Date:** ${n.date} | **Read time:** ${n.readTime}\n- **Summary:** ${n.summary}\n- **Key Takeaway:** ${n.takeaway}\n\n${n.body}\n`
      )
      .join("\n---\n\n");
    const blob = new Blob([`# Engineering Notes & Learnings (2026)\n\n${content}`], {
      type: "text/markdown",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shivam-engineering-notes-2026.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyNote = async (note: (typeof NOTES_ARTICLES)[number]) => {
    const text = `${note.title} (${note.date})\n${note.summary}\n\n${note.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(note.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main className="subpage-shell notes-page">
      <div className="proj-ambient-orb notes-orb-a" aria-hidden="true" />
      <div className="proj-ambient-orb notes-orb-b" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-36 pb-28 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="subpage-back-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.16em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.15em]">
            <span className="proj-stat-pill rounded-full px-3 py-1.5 opacity-80">
              {visible.length} / {NOTES_ARTICLES.length} Notes
            </span>
            <button
              type="button"
              onClick={handleRandomNote}
              className="subpage-back-btn rounded-full px-3 py-1.5 inline-flex items-center gap-1"
            >
              <Shuffle className="h-3 w-3" />
              <span>Random Note</span>
            </button>
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="subpage-back-btn rounded-full px-3 py-1.5 inline-flex items-center gap-1"
            >
              <Download className="h-3 w-3" />
              <span>Export .MD</span>
            </button>
            <button
              type="button"
              onClick={() => setOnlySavedNotes((prev) => !prev)}
              className={`subpage-filter-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1 ${
                onlySavedNotes ? "is-active" : ""
              }`}
            >
              <Bookmark className="h-3 w-3" />
              <span>Saved ({savedIds.length})</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.28em] opacity-70">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Engineering Journal / Interactive Notes</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Notes &amp; Learnings.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base opacity-75 leading-relaxed">
            Filter by topic, bookmark takeaways, pick a random note, export Markdown, or copy any entry with one click.
          </p>
        </div>

        <div className="proj-controls mb-8 flex flex-col gap-3.5 rounded-3xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`subpage-filter-pill rounded-full px-3.5 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.14em] ${
                    topic === t ? "is-active" : ""
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 font-mono-code text-[9px] uppercase tracking-[0.14em]">
              <button type="button" onClick={expandAll} className="subpage-back-btn rounded-full px-2.5 py-1">
                Expand All
              </button>
              <button type="button" onClick={collapseAll} className="subpage-back-btn rounded-full px-2.5 py-1">
                Collapse All
              </button>
            </div>
          </div>

          <div className="proj-search-box flex items-center gap-2 rounded-full px-3.5 py-2">
            <Search className="h-3.5 w-3.5 opacity-60 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search canvas, theme, Java, AI, focus..."
              aria-label="Search notes"
              className="w-full bg-transparent text-xs outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear notes search"
                className="opacity-65 hover:opacity-100 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="subpage-card rounded-3xl p-10 text-center space-y-3">
            <p className="font-display text-xl font-bold">No matching notes found</p>
            <p className="text-xs opacity-70">Try another keyword, clear Saved filter, or switch topics.</p>
            <button
              type="button"
              onClick={() => {
                setTopic("All");
                setSearch("");
                setOnlySavedNotes(false);
              }}
              className="subpage-filter-pill is-active mt-2 rounded-full px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.14em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visible.map((article, idx) => {
              const isExpanded = Boolean(openIds[article.id]);
              const isSaved = savedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  id={`note-${article.id}`}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className={`subpage-card notes-card rounded-3xl p-6 sm:p-7 ${isExpanded ? "is-open" : ""}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono-code text-[10px] uppercase tracking-[0.16em]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="proj-badge rounded-full px-2.5 py-0.5">{article.topic}</span>
                      <span className="opacity-65">{article.date}</span>
                      <span className="opacity-55">· {article.readTime}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleSavedNote(article.id)}
                        className="subpage-back-btn rounded-full px-2.5 py-0.5 inline-flex items-center gap-1"
                      >
                        <Bookmark className={`h-3 w-3 ${isSaved ? "fill-amber-400 text-amber-400" : ""}`} />
                        <span>{isSaved ? "Saved" : "Save"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleNote(article.id)}
                        aria-expanded={isExpanded}
                        className="notes-toggle-pill rounded-full px-2.5 py-0.5 cursor-pointer"
                      >
                        {isExpanded ? "Collapse −" : "Read +"}
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleNote(article.id)}
                    className="w-full text-left space-y-2 cursor-pointer"
                  >
                    <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {article.title}
                    </h2>
                    <p className="text-sm opacity-75 leading-relaxed">{article.summary}</p>
                  </button>

                  {isExpanded && (
                    <div className="notes-body mt-4 pt-4 border-t border-current/10 space-y-4">
                      <p className="text-sm leading-relaxed opacity-90">{article.body}</p>

                      <div className="notes-takeaway rounded-2xl px-4 py-3 text-xs leading-relaxed">
                        <span className="font-mono-code uppercase tracking-[0.14em] opacity-70 mr-2">
                          Key Takeaway:
                        </span>
                        <span className="font-medium">{article.takeaway}</span>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopyNote(article)}
                          className="subpage-back-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.14em]"
                        >
                          {copiedId === article.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Copied Note</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Note</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
