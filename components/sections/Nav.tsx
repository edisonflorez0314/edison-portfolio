"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/projects";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sobre-mi", label: "Sobre mí" },
];

export function Nav() {
  const reduce = useReducedMotion();
  return (
    <motion.header
      initial={reduce ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto mt-3 flex max-w-grid items-center justify-between gap-4 rounded-2xl border border-line bg-bg/70 px-4 py-2.5 backdrop-blur-md sm:px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-iris to-mint text-sm font-black text-bg">
            E
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-txt">
            {site.name}
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-sub transition hover:text-txt"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={site.wa}
          target="_blank"
          rel="noopener"
          className="rounded-xl bg-gradient-to-r from-iris to-mint px-4 py-2 text-sm font-bold text-bg transition hover:brightness-110"
        >
          Hablemos
        </a>
      </div>
    </motion.header>
  );
}
