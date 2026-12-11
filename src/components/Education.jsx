import React, { useState } from "react";
import { LuArrowDown, LuAward, LuChevronDown, LuPresentation, LuSparkles, LuTrophy } from "react-icons/lu";
import { certifications, education, teaching } from "../data/career";
import { SectionHeader } from "./ui";

const VISIBLE = 6;
const highlightCerts = ["NestJS + Microservicios", "N8N + MCP", "Scrum (SFC)", "Software Testing"];

// Punto de la línea de tiempo.
const Node = ({ live }) => (
  <span className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-ink-500 bg-ink-950 transition group-hover:border-accent">
    {live && <span className="absolute inset-0 animate-ping2 rounded-full bg-accent/40" aria-hidden="true" />}
    <span className={`relative h-2.5 w-2.5 rounded-full ${live ? "bg-accent" : "bg-accent/60 group-hover:bg-accent"}`} />
  </span>
);

const Timeline = () => (
  <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-5">
    {/* Eje: vertical en móvil, horizontal en escritorio */}
    <span
      aria-hidden="true"
      className="absolute bottom-6 left-[11px] top-3 w-px bg-gradient-to-b from-ink-600 via-accent/50 to-accent lg:bottom-auto lg:left-3 lg:right-3 lg:top-[11px] lg:h-px lg:w-auto lg:bg-gradient-to-r"
    />

    {education.map((e, i) => (
      <li key={e.title} className="reveal group relative pl-10 lg:pl-0 lg:pt-12" style={{ "--d": `${i * 110}ms` }}>
        <Node />
        <p className="mb-3 font-mono text-sm leading-6 text-accent lg:absolute lg:left-8 lg:top-0 lg:mb-0 lg:bg-ink-950 lg:px-2">{e.period}</p>

        <article className="card flex flex-col p-5 lg:h-full transition duration-300 group-hover:-translate-y-1 group-hover:border-accent/40">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5">
              <img src={e.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
            </span>
            <div className="min-w-0">
              <p className="label-mono text-[10.5px]">{e.kind}</p>
              <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-mint/10 px-2 py-0.5 text-[11px] font-medium text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" /> {e.badge}
              </span>
            </div>
          </div>

          <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-paper">{e.title}</h3>
          <p className="mt-1 text-sm text-muted">{e.place}</p>

          {e.achievements?.length > 0 && (
            <ul className="mt-4 space-y-2">
              {e.achievements.map((a) => (
                <li key={a} className="flex gap-2 text-sm leading-snug text-paper/85">
                  <LuTrophy className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {a}
                </li>
              ))}
            </ul>
          )}

          {e.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-5 lg:mt-auto">
              {e.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </article>
      </li>
    ))}

    {/* Hoy: aprendizaje continuo */}
    <li className="reveal group relative pl-10 lg:pl-0 lg:pt-12" style={{ "--d": `${education.length * 110}ms` }}>
      <Node live />
      <p className="mb-3 font-mono text-sm leading-6 text-accent lg:absolute lg:left-8 lg:top-0 lg:mb-0 lg:bg-ink-950 lg:px-2">Hoy</p>

      <article className="flex flex-col rounded-2xl border border-dashed lg:h-full border-accent/40 bg-gradient-to-br from-accent/[0.08] to-transparent p-5">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-ink-950">
          <LuSparkles className="h-5 w-5" />
        </span>
        <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-paper">Aprendizaje continuo</h3>
        <p className="mt-1 text-sm text-muted">
          <span className="font-display text-2xl font-semibold text-paper">{certifications.length}</span> certificaciones
          en backend, IA, DevOps y metodologías ágiles.
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {highlightCerts.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <a
          href="#certificaciones"
          className="inline-flex items-center gap-1.5 pt-5 lg:mt-auto text-sm font-medium text-accent transition hover:text-accent-soft"
        >
          Ver todas <LuArrowDown className="h-4 w-4" />
        </a>
      </article>
    </li>
  </ol>
);

const Education = () => {
  const [showAll, setShowAll] = useState(false);
  const certs = showAll ? certifications : certifications.slice(0, VISIBLE);

  return (
    <section id="formacion" className="py-24 md:py-32">
      <div className="container-site">
        <SectionHeader
          path="/formacion"
          title="Formación y docencia"
          subtitle="Aprender y enseñar van juntos: ingeniería, dos diplomados y cursos que diseño y dicto."
        />

        <p className="reveal label-mono mb-8">Formación académica</p>
        <Timeline />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Docencia */}
          <div className="reveal card p-6 sm:p-8">
            <p className="label-mono mb-6 flex items-center gap-2">
              <LuPresentation className="h-4 w-4 text-accent" /> Docencia y formación técnica
            </p>
            <ul className="space-y-6">
              {teaching.map((t) => (
                <li key={t.title}>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-semibold leading-snug text-paper">{t.title}</h3>
                    <span className="shrink-0 font-mono text-sm text-accent">{t.year}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-accent-soft">{t.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Certificaciones */}
          <div id="certificaciones" className="reveal card scroll-mt-24 p-6 sm:p-8" style={{ "--d": "80ms" }}>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <p className="label-mono">Certificaciones</p>
              <span className="font-mono text-xs text-muted">{certifications.length} en total</span>
            </div>
            <ul>
              {certs.map((c) => (
                <li key={c.title} className="flex items-start gap-3 border-t border-ink-700 py-3.5">
                  <LuAward className={`mt-0.5 h-4 w-4 shrink-0 ${c.award ? "text-accent" : "text-ink-500"}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug text-paper">{c.title}</p>
                    <p className="text-xs text-muted">{c.org}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">{c.year}</span>
                </li>
              ))}
            </ul>
            {certifications.length > VISIBLE && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="btn-ghost mt-4 w-full"
                aria-expanded={showAll}
              >
                {showAll ? "Mostrar menos" : `Ver las ${certifications.length} certificaciones`}
                <LuChevronDown className={`h-4 w-4 transition ${showAll ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
