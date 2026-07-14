import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/projects";

export function CTA() {
  return (
    <section className="mx-auto max-w-grid px-5 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-bg2 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-iris/25 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-mint/20 blur-[110px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-txt sm:text-5xl">
              ¿Tienes un proyecto en mente?{" "}
              <span className="bg-gradient-to-r from-iris via-[#a58bff] to-mint bg-clip-text text-transparent">
                Hagámoslo realidad.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-sub">
              Cuéntame tu idea por WhatsApp y te digo cómo la construimos — con
              entrega rápida y precio cerrado.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={site.wa}
                target="_blank"
                rel="noopener"
                className="rounded-2xl bg-gradient-to-r from-iris to-mint px-7 py-4 text-base font-bold text-bg shadow-xl shadow-iris/30 transition hover:-translate-y-0.5"
              >
                Escríbeme por WhatsApp
              </a>
              <a
                href="#proyectos"
                className="rounded-2xl border border-line bg-card/50 px-7 py-4 text-base font-semibold text-txt transition hover:bg-card"
              >
                Ver proyectos
              </a>
            </div>
            <p className="mt-5 font-mono text-sm text-sub/70">
              WhatsApp +57 310 573 1733 · {site.email}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
