import React from 'react';
import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { ThemeProvider } from './context/ThemeContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero360 } from './components/Hero360';
import { AboutAndMarquee } from './components/AboutAndMarquee';
import { SelectedWork } from './components/SelectedWork';
import { SkillsAndServices } from './components/SkillsAndServices';
import { ProofAndContact } from './components/ProofAndContact';
import { CommandPalette } from './components/CommandPalette';
import { StatusDock } from './components/StatusDock';
import { AmbientPolish } from './components/AmbientPolish';
import { NotesPage, ProjectsPage, ResumePage } from './components/SubPages';
import type { PageRoute } from './components/SubPages';

gsap.registerPlugin(ScrollTrigger);

const SECTION_LABELS = ['About', 'Work', 'Skills', 'Contact'];

function getHashRoute(): PageRoute {
  const h = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (h === "projects" || h === "resume" || h === "notes") return h;
  return "home";
}

export function App() {
  const [route, setRoute] = React.useState<PageRoute>(() =>
    typeof window === "undefined" ? "home" : getHashRoute()
  );

  React.useEffect(() => {
    const onHash = () => setRoute(getHashRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.location.hash = next === "home" ? "/" : "/" + next;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const belowHeroRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const root = belowHeroRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.55) {
        setActiveLabel('');
        return;
      }
      const sections = Array.from(root.querySelectorAll<HTMLElement>('section, footer'));
      if (!sections.length) return;

      let currentIdx = 0;
      sections.forEach((sec, i) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.45) {
          currentIdx = i;
        }
      });
      setActiveIndex(currentIdx);
      setActiveLabel(SECTION_LABELS[currentIdx] || 'Explore');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = belowHeroRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          width: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }

      const sections = gsap.utils.toArray<HTMLElement>('section, footer', root);

      sections.forEach((sec, idx) => {
        const accentLine = document.createElement('div');
        accentLine.setAttribute('aria-hidden', 'true');
        accentLine.style.cssText =
          'position:absolute;top:0;left:50%;transform:translateX(-50%);height:2px;width:0%;border-radius:9999px;pointer-events:none;z-index:20;background:linear-gradient(90deg,transparent,#2563eb,#7c3aed,#e11d48,#ea580c,transparent);';
        if (idx > 0) {
          if (getComputedStyle(sec).position === 'static') {
            sec.style.position = 'relative';
          }
          sec.prepend(accentLine);
          cleanups.push(() => accentLine.remove());
          gsap.to(accentLine, {
            width: '100%',
            duration: 1.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 88%',
              once: true,
            },
          });
        }

        gsap.fromTo(
          sec,
          { yPercent: 1.5 },
          {
            yPercent: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sec,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        const headings = sec.querySelectorAll('h2, h3, p');
        const cards = sec.querySelectorAll('article, [class*="rounded-2xl"], [class*="rounded-xl"]');
        sec.querySelectorAll("img").forEach((im) => {
          const box = im.closest("div");
          if (box) box.classList.add("about-portrait-wrap");
        });

        if (headings.length) {
          gsap.fromTo(
            headings,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 36, opacity: 0, scale: 0.97 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 80%',
                once: true,
              },
            }
          );

          cards.forEach((card) => {
            const el = card as HTMLElement;
            const onMove = (e: MouseEvent) => {
              const rect = el.getBoundingClientRect();
              if (!rect.width || !rect.height) return;
              const localX = e.clientX - rect.left;
              const localY = e.clientY - rect.top;
              const nx = localX / rect.width - 0.5;
              const ny = localY / rect.height - 0.5;
              el.style.setProperty('--spot-x', `${localX}px`);
              el.style.setProperty('--spot-y', `${localY}px`);
              gsap.to(el, {
                rotateY: nx * 6.5,
                rotateX: -ny * 6.5,
                transformPerspective: 900,
                duration: 0.35,
                ease: 'power2.out',
              });
            };
            const onLeave = () => {
              gsap.to(el, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: 'power3.out',
              });
            };
            el.addEventListener('mousemove', onMove);
            el.addEventListener('mouseleave', onLeave);
            cleanups.push(() => {
              el.removeEventListener('mousemove', onMove);
              el.removeEventListener('mouseleave', onLeave);
            });
          });
        }
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const handleJumpNextSection = () => {
    const root = belowHeroRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>('section, footer'));
    if (!sections.length) return;
    const nextIdx = (activeIndex + 1) % sections.length;
    sections[nextIdx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#070708] text-[#f5f5f7] transition-colors duration-300">
        <div ref={progressBarRef} className="below-scroll-progress" aria-hidden="true" />
        <Preloader progress={loadProgress} isLoaded={isLoaded} />
        <CustomCursor />
        <Navbar />
        {route === "projects" ? (
        <ProjectsPage onNavigate={navigate} />
      ) : route === "resume" ? (
        <ResumePage onNavigate={navigate} />
      ) : route === "notes" ? (
        <NotesPage onNavigate={navigate} />
      ) : (
        <main>
          <Hero360
            totalFrames={126}
            darkFramePrefix="/frames/frame_"
            lightFramePrefix="/frames-light/frame_"
            frameExtension=".png"
            onLoadProgress={setLoadProgress}
            onLoadComplete={() => setTimeout(() => setIsLoaded(true), 250)}
          />
          <div ref={belowHeroRef}>
            <AboutAndMarquee />
            <SelectedWork />
            <SkillsAndServices />
            <ProofAndContact />
          </div>
        </main>
      )}
        <button
          type="button"
          onClick={handleJumpNextSection}
          aria-label={activeLabel ? `Current section: ${activeLabel}. Click to jump to next section` : 'Section indicator'}
          className={`below-section-pill ${activeLabel ? 'is-visible' : ''}`}
        >
          <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
          <span>{activeLabel || 'Explore'}</span>
          <span className="opacity-55">→</span>
        </button>
      </div>
      <AmbientPolish />
      <StatusDock />
      <CommandPalette />
    </ThemeProvider>
  );
}

export default App;
