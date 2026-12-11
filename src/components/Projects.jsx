import React, { useCallback, useMemo, useState } from "react";
import { LuArrowUpRight, LuImage, LuLock, LuMaximize2 } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { categories, categoryLabel, projects, repoLinks } from "../data/projects";
import { profile } from "../data/profile";
import { useRevealOnScroll } from "../hooks/useReveal";
import ProjectCover from "./ProjectCover";
import ProjectModal from "./ProjectModal";
import { SectionHeader, TechChip } from "./ui";

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
};

// Captura dentro de un marco de navegador / ventana de escritorio.
const BrowserFrame = ({ project, className = "" }) => (
  <div className={`overflow-hidden rounded-xl border border-ink-600 bg-ink-950 ${className}`}>
    <div className="flex items-center gap-2 border-b border-ink-700 bg-ink-800 px-3 py-2">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </span>
      <span className="ml-2 truncate rounded-md bg-ink-950/60 px-2 py-0.5 font-mono text-[11px] text-muted">
        {project.web ? hostOf(project.web) : project.category === "desktop" ? `${project.name}.exe` : "localhost"}
      </span>
    </div>
    <div className="relative aspect-[16/10] overflow-hidden">
      {project.images.length ? (
        <img
          src={project.images[0]}
          alt={`Captura de ${project.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <ProjectCover project={project} size="lg" />
      )}
    </div>
  </div>
);

const LinkButtons = ({ project, compact }) => (
  <div className={`relative z-10 flex gap-2 ${compact ? "" : "flex-wrap"}`}>
    {project.web && (
      <a
        href={project.web}
        target="_blank"
        rel="noopener noreferrer"
        className={compact ? "btn-primary px-3 py-2 text-xs" : "btn-primary"}
      >
        Demo <LuArrowUpRight className="h-4 w-4" />
      </a>
    )}
    {repoLinks(project).map((r) => (
      <a
        key={r.url}
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
        className={compact ? "btn-ghost px-3 py-2 text-xs" : "btn-ghost"}
      >
        <SiGithub className="h-4 w-4" /> {r.label}
      </a>
    ))}
    {project.repoPrivate && (
      <span
        className={`inline-flex items-center gap-1.5 rounded-xl border border-dashed border-ink-600 text-muted ${
          compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm"
        }`}
        title="El repositorio es privado"
      >
        <LuLock className="h-3.5 w-3.5" /> Código privado
      </span>
    )}
  </div>
);

const Featured = ({ project, index, onOpen }) => {
  const flip = index % 2 === 1;
  return (
    <article className="reveal group card relative grid items-center gap-8 overflow-hidden p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition group-hover:bg-accent/20" />
      <button
        type="button"
        onClick={() => onOpen(project)}
        className={`relative block text-left ${flip ? "lg:order-2" : ""}`}
        aria-label={`Ver galería de ${project.name}`}
      >
        <BrowserFrame project={project} className="shadow-2xl shadow-black/50 transition duration-500 group-hover:-translate-y-1" />
        {project.images.length > 0 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-3 py-1.5 font-mono text-[11px] text-paper backdrop-blur">
            <LuImage className="h-3.5 w-3.5 text-accent" /> {project.images.length} capturas
          </span>
        )}
      </button>

      <div className="relative">
        <p className="flex items-center gap-3 font-mono text-xs">
          <span className="text-accent">0{index + 1}</span>
          <span className="h-px w-8 bg-ink-600" />
          <span className="uppercase tracking-[0.16em] text-muted">{categoryLabel[project.category]}</span>
        </p>
        <h3 className="mt-4 text-3xl font-semibold text-paper md:text-4xl">{project.name}</h3>
        <p className="mt-1 text-lg text-accent-soft">{project.tagline}</p>
        <p className="mt-5 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 text-sm text-paper/85">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <LinkButtons project={project} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="btn px-3 text-muted hover:text-paper"
          >
            <LuMaximize2 className="h-4 w-4" /> Detalles
          </button>
        </div>
      </div>
    </article>
  );
};

const ProjectCard = ({ project, onOpen, i }) => (
  <article
    className="reveal group card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-accent/40"
    style={{ "--d": `${(i % 3) * 70}ms` }}
  >
    <div className="relative aspect-[16/10] overflow-hidden border-b border-ink-700 bg-ink-950">
      {project.images.length ? (
        <img
          src={project.images[0]}
          alt={`Captura de ${project.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      ) : (
        <ProjectCover project={project} />
      )}
      <span className="absolute left-3 top-3 rounded-full bg-ink-950/85 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-paper backdrop-blur">
        {categoryLabel[project.category]}
      </span>
      {project.images.length > 1 && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink-950/85 px-2 py-1 font-mono text-[10.5px] text-paper backdrop-blur">
          <LuImage className="h-3 w-3 text-accent" /> {project.images.length}
        </span>
      )}
    </div>
    <div className="flex flex-1 flex-col p-5">
      <h3 className="text-lg font-semibold text-paper">
        {/* Botón "estirado": todo el card abre el modal */}
        <button type="button" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0 focus:outline-none">
          {project.name}
        </button>
      </h3>
      <p className="mt-0.5 text-sm text-accent-soft">{project.tagline}</p>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((t) => (
          <TechChip key={t} name={t} />
        ))}
        {project.stack.length > 4 && <span className="chip">+{project.stack.length - 4}</span>}
      </div>
      <div className="mt-auto pt-5">
        <LinkButtons project={project} compact />
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  const counts = useMemo(() => {
    const c = { all: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, []);

  const featured = projects.filter((p) => p.featured);
  const grid = filter === "all" ? projects.filter((p) => !p.featured) : projects.filter((p) => p.category === filter);

  useRevealOnScroll([filter]);

  return (
    <section id="proyectos" className="py-24 md:py-32">
      <div className="container-site">
        <SectionHeader
          path="/proyectos"
          title="Proyectos"
          subtitle="Aplicaciones full-stack, automatizaciones con WhatsApp e IA, APIs y software de escritorio. Toca cualquier proyecto para ver el detalle."
        />

        {/* Filtros */}
        <div className="reveal no-scrollbar -mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filtrar proyectos">
          <div className="inline-flex gap-1 rounded-2xl border border-ink-700 bg-ink-900 p-1">
            {categories.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  filter === key ? "bg-paper text-ink-950" : "text-muted hover:text-paper"
                }`}
              >
                {label}
                <span
                  className={`rounded-md px-1.5 font-mono text-[11px] ${
                    filter === key ? "bg-ink-950/10 text-ink-950" : "bg-ink-800 text-muted"
                  }`}
                >
                  {counts[key] || 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {filter === "all" && (
          <>
            <div className="space-y-6 md:space-y-8">
              {featured.map((p, i) => (
                <Featured key={p.id} project={p} index={i} onOpen={setOpen} />
              ))}
            </div>
            <div className="reveal mb-8 mt-20 flex items-center gap-4">
              <h3 className="font-display text-2xl font-semibold text-paper">Más proyectos</h3>
              <span className="h-px flex-1 bg-ink-700" />
            </div>
          </>
        )}

        <div key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={setOpen} i={i} />
          ))}
        </div>

        <div className="reveal mt-14 text-center">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition hover:text-accent"
          >
            <SiGithub className="h-4 w-4" /> Más código en github.com/Ema-42 <LuArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={close} />}
    </section>
  );
};

export default Projects;
