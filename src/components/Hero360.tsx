import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

interface Hero360Props {
  totalFrames?: number;
  darkFramePrefix?: string;
  lightFramePrefix?: string;
  frameExtension?: string;
  onLoadProgress?: (progress: number) => void;
  onLoadComplete?: () => void;
}

export const Hero360: React.FC<Hero360Props> = ({
  totalFrames = 126,
  darkFramePrefix = "/frames/frame_",
  lightFramePrefix = "/frames-light/frame_",
  frameExtension = ".png",
  onLoadProgress,
  onLoadComplete,
}) => {
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [lightReadyCount, setLightReadyCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const darkImagesRef = useRef<HTMLImageElement[]>([]);
  const lightImagesRef = useRef<HTMLImageElement[]>([]);
  const playheadRef = useRef({ frame: 0 });

  const pickFrameImage = (frameIndex: number, isLight: boolean): HTMLImageElement | undefined => {
    const primaryList = isLight ? lightImagesRef.current : darkImagesRef.current;
    const direct = primaryList[frameIndex];
    if (direct && direct.complete && direct.naturalWidth > 0) {
      return direct;
    }
    for (let offset = 1; offset < totalFrames; offset++) {
      const prev = primaryList[frameIndex - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      const next = primaryList[frameIndex + offset];
      if (next && next.complete && next.naturalWidth > 0) return next;
    }
    return isLight ? darkImagesRef.current[frameIndex] : lightImagesRef.current[frameIndex];
  };

  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    const isLight = themeRef.current === "light" || document.documentElement.classList.contains("light-theme");
    const img = pickFrameImage(frameIndex, isLight);

    if (img && img.complete && img.naturalWidth > 0) {
      const targetHeight = height * 0.84;
      const aspectRatio = img.naturalWidth / img.naturalHeight;
      const drawWidth = targetHeight * aspectRatio;
      const drawX = (width - drawWidth) / 2;
      const drawY = height - targetHeight;

      ctx.drawImage(img, drawX, drawY, drawWidth, targetHeight);

      const edgeSolid = isLight ? "#fcfbf7" : "#070708";
      const edgeZero = isLight ? "rgba(252, 251, 247, 0)" : "rgba(7, 7, 8, 0)";
      const bottomStrong = isLight ? "rgba(252, 251, 247, 0.9)" : "rgba(7, 7, 8, 0.9)";

      const leftFade = ctx.createLinearGradient(drawX, 0, drawX + drawWidth * 0.1, 0);
      leftFade.addColorStop(0, edgeSolid);
      leftFade.addColorStop(1, edgeZero);
      ctx.fillStyle = leftFade;
      ctx.fillRect(drawX - 1, drawY, drawWidth * 0.11, targetHeight);

      const rightFade = ctx.createLinearGradient(drawX + drawWidth * 0.9, 0, drawX + drawWidth, 0);
      rightFade.addColorStop(0, edgeZero);
      rightFade.addColorStop(1, edgeSolid);
      ctx.fillStyle = rightFade;
      ctx.fillRect(drawX + drawWidth * 0.89, drawY, drawWidth * 0.12, targetHeight);

      const bottomFade = ctx.createLinearGradient(0, height * 0.86, 0, height);
      bottomFade.addColorStop(0, edgeZero);
      bottomFade.addColorStop(1, bottomStrong);
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height * 0.86, width, height * 0.14);
    }
    ctx.restore();
  };

  useEffect(() => {
    let loadedCount = 0;
    let lightCount = 0;
    const darkImgs: HTMLImageElement[] = [];
    const lightImgs: HTMLImageElement[] = [];

    const checkDone = () => {
      loadedCount++;
      onLoadProgress?.((loadedCount / totalFrames) * 100);
      if (loadedCount >= totalFrames) {
        onLoadComplete?.();
        renderFrame(Math.round(playheadRef.current.frame));
      }
    };

    for (let i = 1; i <= totalFrames; i++) {
      const padded = String(i).padStart(4, "0");

      const dImg = new Image();
      dImg.src = `${darkFramePrefix}${padded}${frameExtension}`;
      dImg.onload = checkDone;
      dImg.onerror = checkDone;
      darkImgs.push(dImg);

      const lImg = new Image();
      lImg.src = `${lightFramePrefix}${padded}${frameExtension}`;
      lImg.onload = () => {
        lightCount++;
        setLightReadyCount(lightCount);
        if (themeRef.current === "light") {
          renderFrame(Math.round(playheadRef.current.frame));
        }
      };
      lightImgs.push(lImg);
    }

    darkImagesRef.current = darkImgs;
    lightImagesRef.current = lightImgs;
  }, [totalFrames, darkFramePrefix, lightFramePrefix, frameExtension]);

  useEffect(() => {
    renderFrame(Math.round(playheadRef.current.frame));
  }, [theme, lightReadyCount]);

  useEffect(() => {
    const onResize = () => renderFrame(Math.round(playheadRef.current.frame));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(playheadRef.current, {
        frame: totalFrames - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=280%",
          pin: true,
          scrub: true,
          onUpdate: () => renderFrame(Math.round(playheadRef.current.frame)),
        },
      });
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          y: 12,
          ease: "none",
          scrollTrigger: { trigger: containerRef.current, start: "top top", end: "+=18%", scrub: true },
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, [totalFrames]);

  return (
    <section
      ref={containerRef}
      aria-label="Interactive 360-degree portrait showcase"
      className="relative h-screen w-full overflow-hidden bg-[#070708] transition-colors duration-500"
    >
      <canvas
        ref={canvasRef}
        className="light-hero-canvas pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-28 pb-8 md:px-12 md:pt-32 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-6">
          <div className="md:col-span-4 space-y-4">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-white/55">Creative Developer</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.08] tracking-tight text-white">
              Building digital experiences that people remember.
            </h1>
          </div>
          <div className="hidden md:flex md:col-span-4 md:col-start-9 flex-col items-end text-right space-y-4 pt-6">
            <p className="text-sm leading-relaxed text-white/65 max-w-xs">
              Full-stack developer focused on premium websites, interactive experiences and modern digital products.
            </p>
            <div className="flex flex-col items-end gap-2.5">
              <a
                href="#work"
                className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-black hover:bg-white/90 transition"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white hover:border-white/50 transition"
              >
                Let&apos;s Work Together <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5">
          <div className="flex md:hidden flex-col items-center text-center gap-3 bg-[#070708]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4">
            <p className="text-xs text-white/70 max-w-xs">
              Full-stack developer focused on premium websites, interactive experiences and modern digital products.
            </p>
            <div className="flex items-center gap-2.5">
              <a href="#work" className="rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
                View My Work
              </a>
              <a href="#contact" className="rounded-full border border-white/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                Let&apos;s Work Together
              </a>
            </div>
          </div>
          <div ref={scrollIndicatorRef} className="flex flex-col items-center gap-2 text-white/80">
            <span className="font-mono-code text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-white" />
          </div>
        </div>
      </div>
    </section>
  );
};
