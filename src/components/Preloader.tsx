import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
  progress: number;
  isLoaded: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ progress, isLoaded }) => {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070708] px-6 py-8 md:px-12 text-[#f5f5f7]"
        >
          <div className="flex items-center justify-between font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/45">
            <span>INITIALIZING 360 PORTFOLIO</span>
            <span>VIT &apos;30 · JAVA &amp; AI</span>
          </div>

          <div className="mx-auto w-full max-w-2xl space-y-6 text-center">
            <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-white/50">
              SHIVAM SINGH CHAUHAN
            </p>
            <div className="font-display text-6xl sm:text-8xl font-bold tracking-tight text-white tabular-nums">
              {clamped}%
            </div>
            <div className="mx-auto h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: clamped + "%" }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/40">
            <span>LOADING 360 FRAMES</span>
            <span>READY FOR INTERACTION</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
