"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, categories, type Category } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

type Filter = Category | "Todos";

export function Work() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const reduce = useReducedMotion();

  const accentFor = (c: Category) =>
    categories.find((x) => x.key === c)?.accent ?? "#6a5cff";

  const shown =
    filter === "Todos"
      ? projects
      : projects.filter((p) => p.category === filter);

  const chips: { key: Filter; label: string }[] = [
    { key: "Todos", label: "Todos" },
    ...categories.map((c) => ({ key: c.key as Filter, label: c.label })),
  ];

  return (
    <section id="proyectos" className="mx-auto max-w-grid px-5 py-20 sm:py-28">
      <Reveal className="max-w-2xl">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-iris">
          Proyectos
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-txt sm:text-4xl">
          Cosas reales que he construido
        </h2>
        <p className="mt-4 text-lg text-sub">
          Apps en producción, landings premium, contenido y automatización.
          Filtra por tipo y ábrelas en vivo.
        </p>
      </Reveal>

      {/* filtros */}
      <div className="mt-8 flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = filter === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "border-transparent bg-gradient-to-r from-iris to-mint text-bg"
                  : "border-line bg-card/50 text-sub hover:border-white/25 hover:text-txt"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* grid */}
      <motion.div
        layout
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={p}
                accent={p.accent ?? accentFor(p.category)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
