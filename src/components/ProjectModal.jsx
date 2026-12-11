import React, { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuChevronLeft, LuChevronRight, LuLock, LuX } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { categoryLabel, repoLinks } from "../data/projects";
import ProjectCover from "./ProjectCover";
import { TechChip } from "./ui";

const ProjectModal = ({ project, onClose }) => {
  const [idx, setIdx] = useState(0);
  const touchX = useRef(null);
  const closeRef = useRef(null);
  const total = project.images.length;

  const go = useCallback((d) => total > 1 && setIdx((i) => (i + d + total) % total), [total]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [go, onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-ink-600 bg-ink-900 animate-fade-up sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-ink-600 bg-ink-950/80 text-paper backdrop-blur transition hover:bg-ink-800"
          aria-label="Cerrar"
        >
          <LuX className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          {/* Galería */}
          <div
            className="relative bg-ink-950"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className={`relative w-full ${total || project.services ? "h-[34vh] sm:h-[48vh] lg:h-[52vh]" : "h-[26vh] sm:h-[34vh]"}`}>
              {total === 0 && <ProjectCover project={project} size="lg" />}
              {project.images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.name} — captura ${i + 1} de ${total}`}
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${
                    i === idx ? "opacity-100" : "opacity-0"
                  }`}
                  decoding="async"
                />
              ))}
            </div>
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/80 text-paper backdrop-blur transition hover:bg-accent hover:text-ink-950"
                  aria-label="Imagen anterior"
                >
                  <LuChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ink-950/80 text-paper backdrop-blur transition hover:bg-accent hover:text-ink-950"
                  aria-label="Imagen siguiente"
                >
                  <LuChevronRight className="h-5 w-5" />
                </button>
                <span className="absolute bottom-3 right-3 rounded-full bg-ink-950/80 px-2.5 py-1 font-mono text-xs text-paper">
                  {idx + 1} / {total}
                </span>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="flex gap-2 overflow-x-auto border-b border-ink-700 bg-ink-950 px-4 py-3">
              {project.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    i === idx ? "border-accent" : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                  aria-label={`Ver captura ${i + 1}`}
                  aria-current={i === idx}
                >
                  <img src={src} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                </button>
              ))}
            </div>
          )}

          {/* Detalle */}
          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="label-mono text-accent">{categoryLabel[project.category]}</p>
              <h3 id="modal-title" className="mt-2 text-2xl font-semibold text-paper sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 text-muted">{project.tagline}</p>
              <p className="mt-5 leading-relaxed text-paper/85">{project.summary}</p>
              <ul className="mt-5 space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              {project.services?.length > 0 && (
                <div className="mt-6">
                  <p className="label-mono mb-3">Servicios · {project.services.length}</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.services.map((s) => (
                      <li key={s.name} className="rounded-xl border border-ink-600 bg-ink-800/60 px-3 py-2.5">
                        <p className="font-mono text-xs text-paper">{s.name}</p>
                        <p className="mt-0.5 text-xs leading-snug text-muted">{s.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="space-y-6">
              <div>
                <p className="label-mono mb-3">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <TechChip key={t} name={t} />
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {project.web ? (
                  <a href={project.web} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Ver demo en vivo <LuArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="rounded-xl border border-dashed border-ink-600 px-4 py-3 text-center text-sm text-muted">
                    {project.category === "desktop" ? "Aplicación de escritorio · sin demo web" : "Sin demo pública"}
                  </p>
                )}
                {repoLinks(project).map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <SiGithub className="h-4 w-4" /> {r.label === "Código" ? "Ver código" : r.label}
                  </a>
                ))}
                {project.repoPrivate && (
                  <p className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-ink-600 px-4 py-3 text-center text-sm text-muted">
                    <LuLock className="h-4 w-4" /> Repositorio privado · código disponible bajo solicitud
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
