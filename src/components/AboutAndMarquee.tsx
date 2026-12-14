import React from "react";
import { motion } from "framer-motion";
import { STATS, MARQUEE_ITEMS } from "../data/portfolioData";

const PROFILE_HIGHLIGHTS = [
  { label: "Core Language", value: "Java & OOP" },
  { label: "AI & Builds", value: "Momo AI & Team M2" },
  { label: "Markets & Strategy", value: "Stocks · Chess · Hoops" },
];

export const AboutAndMarquee: React.FC = () => {
  return (
    <>
      <section id="about" className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-40 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                  01 / About
                </p>
                <div className="mt-4 h-[1px] w-16 bg-white/25" />
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0c0c0f] p-5 space-y-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-black border border-white/10">
                  <img
                    src="/frames/frame_0001.png"
                    alt="Shivam Singh Chauhan"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between font-mono-code text-[11px] uppercase tracking-[0.16em]">
                  <span className="inline-flex items-center gap-2 text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    VIT &apos;30 · Open to Build
                  </span>
                  <span className="text-white/45">Jaunpur, UP</span>
                </div>
              </div>

              <div className="space-y-1.5 font-mono-code text-xs text-white/50">
                <p className="text-white/85 font-medium">SHIVAM SINGH CHAUHAN</p>
                <p>B.Tech — VIT (Graduating 2030)</p>
                <p>10th &amp; 12th — Jyoti Niketan School, Azamgarh</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-8"
            >
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-white">
                Hello, I&apos;m <span className="text-white/75">Shivam Singh Chauhan.</span>
              </h2>

              <p className="text-xl sm:text-2xl font-light leading-relaxed text-white/85">
                A B.Tech student at <span className="text-white font-normal">Vellore Institute of Technology</span> (Class of 2030) from <span className="text-white font-normal">Jaunpur, Uttar Pradesh</span>, with schooling completed at <span className="text-white font-normal">Jyoti Niketan School, Azamgarh</span>.
              </p>

              <p className="text-base leading-relaxed text-white/60 max-w-2xl">
                I write clean <span className="text-white/85">Java</span> code, build AI-driven tools like <span className="text-white/85">Momo AI</span>, and ship multi-project builds with <span className="text-white/85">Team M2</span>. Outside of development, I follow the <span className="text-white/85">stock market</span> and play <span className="text-white/85">basketball</span> and <span className="text-white/85">chess</span>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {PROFILE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-[#0b0b0e] px-4 py-3.5 transition-colors hover:border-white/25"
                  >
                    <div className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-white/45">
                      {item.label}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
                {STATS.map((stat) => (
                  <div key={stat.label} className="space-y-1.5">
                    <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-white/50">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#0a0a0c] py-6 select-none">
        <div className="flex w-max animate-[marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center">
              {MARQUEE_ITEMS.map((item) => (
                <div key={loopIdx + "-" + item} className="flex items-center">
                  <span className="px-8 font-display text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-white/65 hover:text-white transition-colors">
                    {item}
                  </span>
                  <span className="text-white/25">/</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
