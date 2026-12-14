import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS, SERVICES, WHY_WORK_WITH_ME } from "../data/portfolioData";

export const SkillsAndServices: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <>
      <section id="skills" className="relative z-10 border-t border-white/10 bg-[#070708] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
                03 / Technologies &amp; Stack
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                Tools of the craft.
              </h2>
            </div>
            <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-white/45">
              Hover any badge to focus
            </span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 md:grid-cols-12 gap-5 py-7 items-center"
              >
                <div className="md:col-span-3 font-mono-code text-xs uppercase tracking-[0.22em] text-white/45">
                  {group.category}
                </div>
                <div className="md:col-span-9 flex flex-wrap gap-3">
                  {group.items.map((skill) => {
                    const isSelected = activeSkill === skill;
                    const isDimmed = activeSkill !== null && !isSelected;
                    return (
                      <span
                        key={skill}
                        onMouseEnter={() => setActiveSkill(skill)}
                        onMouseLeave={() => setActiveSkill(null)}
                        className={"rounded-lg border px-4 py-2 font-display text-base sm:text-xl font-semibold tracking-tight transition-all duration-300 " + (
                          isSelected
                            ? "border-white bg-white text-black -translate-y-0.5 shadow-lg shadow-white/10"
                            : isDimmed
                              ? "border-white/5 bg-white/[0.01] text-white/25"
                              : "border-white/12 bg-[#0d0d11] text-white hover:border-white/30 hover:-translate-y-0.5"
                        )}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="relative z-10 border-t border-white/10 bg-[#09090b] py-28 md:py-36 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-16">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45">
              04 / Execution &amp; Services
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              How I build and ship.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-[#0c0c10] p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-white/25 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono-code text-xs text-white/45">
                    <span>// MODULE {service.num}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-white/65">
                    {service.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 font-mono-code text-[11px] uppercase tracking-[0.16em] text-white/50">
                  {service.tech}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 pt-16 border-t border-white/10">
            <p className="font-mono-code text-xs uppercase tracking-[0.25em] text-white/45 mb-10">
              Edge &amp; Mindset
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_WORK_WITH_ME.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#070708] p-6 space-y-2 transition-colors hover:border-white/25"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
