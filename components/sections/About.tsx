import { Reveal } from "@/components/motion/Reveal";

const doing = [
  { t: "Apps a medida", d: "Productos web/PWA en producción, como el POS Caja Maestra." },
  { t: "Landings premium", d: "Páginas animadas nivel agencia con Next.js y Framer Motion." },
  { t: "Chatbots de WhatsApp", d: "Atención y ventas automáticas para negocios." },
  { t: "Contenido con IA", d: "Canales de YouTube: guion, voz, imágenes y edición." },
  { t: "Automatización", d: "Bots y flujos que trabajan solos, orquestados con IA." },
];

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "Firebase",
  "react-three-fiber",
  "IA generativa",
  "n8n",
];

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-grid px-5 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-iris">
            Sobre mí
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-txt sm:text-4xl">
            Convierto ideas en productos que funcionan.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-sub">
            Soy Edison. Construyo aplicaciones, páginas web animadas, chatbots y
            canales de contenido — usando IA para ir rápido sin bajar la
            calidad. No son maquetas: son cosas reales, publicadas y en uso.
          </p>
          <p className="mt-4 leading-relaxed text-sub/85">
            Si tienes una idea o un negocio que quieres llevar a internet,
            hablemos. Trabajo con entregas rápidas y precio claro.
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <span
                key={s}
                className="rounded-md border border-line bg-card/50 px-2.5 py-1 font-mono text-[12px] text-sub"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-3 sm:grid-cols-2">
            {doing.map((x) => (
              <div
                key={x.t}
                className="rounded-2xl border border-line bg-card/50 p-5 transition-colors hover:border-white/25"
              >
                <h3 className="font-display text-lg font-semibold text-txt">
                  {x.t}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-sub">{x.d}</p>
              </div>
            ))}
            <div className="flex items-center justify-center rounded-2xl border border-dashed border-line bg-gradient-to-br from-iris/10 to-mint/10 p-5 text-center">
              <p className="font-display text-lg font-semibold text-txt">
                ¿Tu idea aquí?
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
