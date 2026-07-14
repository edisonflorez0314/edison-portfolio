import type { Project } from "@/lib/projects";

function prettyUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function ProjectCard({
  project,
  accent,
}: {
  project: Project;
  accent: string;
}) {
  const { title, tagline, description, url, image, tags, category, status } =
    project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card/60 transition-colors duration-300 hover:border-white/25">
      {/* media */}
      <div className="relative aspect-[16/10] overflow-hidden bg-bg2">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/${image}`}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background: `radial-gradient(120% 120% at 20% 0%, ${accent}44, transparent 60%), linear-gradient(160deg, #141c3f, #0d1330)`,
            }}
          >
            <span
              className="font-display text-6xl font-bold"
              style={{ color: accent }}
            >
              {title.charAt(0)}
            </span>
          </div>
        )}

        {/* category + status */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span
            className="rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur"
            style={{
              color: accent,
              borderColor: `${accent}66`,
              background: "rgba(8,12,26,.55)",
            }}
          >
            {category}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${
              status === "live"
                ? "bg-mint/15 text-mint"
                : "bg-white/10 text-sub"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                status === "live" ? "animate-pulse bg-mint" : "bg-sub"
              }`}
            />
            {status === "live" ? "En vivo" : "En producción"}
          </span>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-txt">{title}</h3>
        <p className="mt-1 text-sm font-medium text-sub">{tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-sub/85">{description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line bg-bg2/60 px-2 py-0.5 font-mono text-[11px] text-sub"
            >
              {t}
            </span>
          ))}
        </div>

        {/* link visible + boton */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="truncate font-mono text-[12px] text-sub transition-colors hover:text-txt"
              title={url}
            >
              {prettyUrl(url)}
            </a>
          ) : (
            <span className="font-mono text-[12px] text-sub/60">
              próximamente
            </span>
          )}

          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="shrink-0 rounded-lg px-3 py-1.5 text-[13px] font-bold text-bg transition-transform hover:-translate-y-0.5"
              style={{ background: accent }}
            >
              Ver en vivo →
            </a>
          ) : (
            <span className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-[13px] font-semibold text-sub">
              En producción
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
