import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { stats } from "@/lib/projects";

export function Stats() {
  return (
    <section className="border-y border-line bg-bg2/40">
      <div className="mx-auto grid max-w-grid grid-cols-2 gap-8 px-5 py-14 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <div className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-iris via-[#a58bff] to-mint bg-clip-text text-transparent">
                <CountUp to={s.to} suffix={s.suffix} />
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-sub">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
