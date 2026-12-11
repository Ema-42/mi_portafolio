import React from "react";
import { LuBuilding2 } from "react-icons/lu";
import { experience } from "../data/career";
import { SectionHeader, TechChip } from "./ui";

const Experience = () => (
  <section id="experiencia" className="border-y border-ink-800 bg-ink-900/50 py-24 md:py-32">
    <div className="container-site">
      <SectionHeader
        path="/experiencia"
        title="Experiencia"
        subtitle="Backend en producción: microservicios, despliegues con Docker y CI/CD, y automatización con IA."
      />

      <div className="space-y-16">
        {experience.map((job) => (
          <div key={job.company} className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-12">
            {/* Empresa */}
            <div className="reveal lg:sticky lg:top-24 lg:self-start">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-ink-600 bg-ink-800 font-display text-sm font-bold text-accent">
                  {job.short}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-tight text-paper">{job.company}</h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                    <LuBuilding2 className="h-3.5 w-3.5" /> {job.place} · {job.period}
                  </p>
                </div>
              </div>
            </div>

            {/* Roles */}
            <ol className="relative space-y-6 border-l border-ink-600 pl-6 sm:pl-8">
              {job.roles.map((role, i) => (
                <li key={role.period} className="reveal relative" style={{ "--d": `${i * 60}ms` }}>
                  <span
                    className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 sm:-left-[39px] ${
                      role.current ? "border-accent bg-accent shadow-[0_0_0_5px_rgba(255,107,61,.15)]" : "border-ink-500 bg-ink-900"
                    }`}
                    aria-hidden="true"
                  />
                  <article
                    className={`card p-5 sm:p-6 ${role.current ? "border-accent/30 bg-gradient-to-br from-accent/[0.06] to-transparent" : ""}`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <h4 className="font-display text-lg font-semibold text-paper">{role.title}</h4>
                      <span className="shrink-0 font-mono text-xs text-muted sm:pt-1.5">
                        {role.current && <span className="mr-2 rounded bg-accent/15 px-1.5 py-0.5 text-accent">ACTUAL</span>}
                        {role.period}
                      </span>
                    </div>
                    {role.points.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {role.points.map((p) => (
                          <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted md:text-[15px]">
                            <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                    {role.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {role.tags.map((t) => (
                          <TechChip key={t} name={t} />
                        ))}
                      </div>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
