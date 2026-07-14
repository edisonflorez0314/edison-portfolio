"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/projects";

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-32 sm:pt-40"
    >
      {/* ambient */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-iris/25 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-mint/20 blur-[130px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative mx-auto max-w-grid">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />
          Disponible para nuevos proyectos
        </motion.div>

        <h1 className="mt-6 max-w-4xl font-display text-[40px] font-bold leading-[1.03] tracking-tight sm:text-6xl">
          <Line reduce={reduce} delay={0.05}>
            Hola, soy <span className="text-txt">Edison</span>.
          </Line>
          <Line reduce={reduce} delay={0.14}>
            <span className="bg-gradient-to-r from-iris via-[#a58bff] to-mint bg-clip-text text-transparent">
              {site.headline}
            </span>
          </Line>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-sub"
        >
          {site.intro}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#proyectos"
            className="rounded-2xl bg-gradient-to-r from-iris to-mint px-6 py-3.5 text-base font-bold text-bg shadow-xl shadow-iris/25 transition hover:-translate-y-0.5"
          >
            Ver proyectos
          </a>
          <a
            href={site.wa}
            target="_blank"
            rel="noopener"
            className="rounded-2xl border border-line bg-card/50 px-6 py-3.5 text-base font-semibold text-txt transition hover:bg-card"
          >
            Hablar por WhatsApp
          </a>
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.58 }}
          className="mt-5 font-mono text-sm text-sub/70"
        >
          {site.location}
        </motion.p>
      </div>
    </section>
  );
}

function Line({
  children,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={reduce ? false : { opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
