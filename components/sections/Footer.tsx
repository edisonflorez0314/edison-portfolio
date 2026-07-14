import { site } from "@/lib/projects";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg2/40">
      <div className="mx-auto flex max-w-grid flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-iris to-mint text-sm font-black text-bg">
            E
          </span>
          <span className="font-display text-sm font-semibold text-txt">
            {site.name}
          </span>
        </div>
        <p className="text-sm text-sub">
          © {new Date().getFullYear()} {site.name} · Productos digitales con IA
        </p>
        <div className="flex items-center gap-5 text-sm font-medium text-sub">
          <a href={site.wa} target="_blank" rel="noopener" className="hover:text-mint">
            WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-mint">
            Correo
          </a>
        </div>
      </div>
    </footer>
  );
}
