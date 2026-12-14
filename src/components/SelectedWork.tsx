import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

export const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="relative z-10 bg-[#070708] py-28 md:py-40 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-16 border-b border-white/10">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              02 / Featured Engineering Projects
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              Crafted for impact.
            </h2>
          </div>
          <p className="text-sm text-white/55 max-w-sm leading-relaxed">
            Java systems, Momo AI builds, Team M2 collaborations, market analytics, and interactive 360° web craft.
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group py-14 md:py-20"
            >
              <a
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor="VIEW"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] transition-colors duration-300 group-hover:border-white/25">
                  <div
                    className={"relative aspect-[16/10] w-full bg-gradient-to-br " + project.accent + " p-8 sm:p-12 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.025]"}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-code text-xs tracking-[0.25em] text-white/55">
                        // PROJECT {project.id}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/40 backdrop-blur-sm px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.18em] text-white/75 transition-colors group-hover:border-white/35 group-hover:text-white">
                        {project.category}
                      </span>
                    </div>

                    <div className="my-auto py-6">
                      <p className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white/95 transition-transform duration-500 ease-out group-hover:translate-x-2.5">
                        {project.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-code text-[11px] text-white/70 transition-all duration-300 group-hover:border-white/25 group-hover:text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="font-mono-code text-xs uppercase tracking-[0.22em] text-white/40">
                    0{index + 1} / Case Overview
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                    {project.title}
                  </h3>
                  <p className="text-base leading-relaxed text-white/65">
                    {project.description}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.2em] text-white/80 group-hover:text-white">
                    <span>Explore Build</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
