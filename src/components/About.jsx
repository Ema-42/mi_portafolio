import React from "react";
import { LuServer, LuContainer, LuBot, LuGraduationCap } from "react-icons/lu";
import { focusAreas } from "../data/profile";
import { coreStack } from "../data/stack";
import { SectionHeader, TechChip } from "./ui";

const icons = { backend: LuServer, devops: LuContainer, ai: LuBot, teach: LuGraduationCap };

const About = () => (
  <section id="sobre-mi" className="py-24 md:py-32">
    <div className="container-site">
      <SectionHeader path="/sobre-mi" title="Software que tiene que funcionar todos los días." />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="reveal space-y-5 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Soy <span className="text-paper">Ingeniero de Sistemas por la USFX</span> y construyo sistemas que corren en
            producción todos los días. Aprendí que un buen backend no se nota: simplemente responde, aunque crezcan los
            datos y los usuarios.
          </p>
          <p>
            Me especializo en <span className="text-paper">NestJS, TypeScript y PostgreSQL</span> y me ocupo del camino
            completo: modelar los datos, diseñar la API, contenerizar y desplegar en Linux. Cuando el proyecto lo pide,
            también construyo el frontend en Next.js, React o Vue.
          </p>
          <p>
            También automatizo: chatbots de WhatsApp sobre la plataforma de{" "}
            <span className="text-paper">Meta Business, WhatsApp Cloud API y Evolution API</span>, con agentes de IA que
            responden con la información de cada negocio gracias a RAG y bases vectoriales.
          </p>
          <p>
            Cuido el código limpio y mantenible, trabajo con Scrum y disfruto enseñar lo que aprendo: dicto cursos de
            automatización con n8n y de Git y GitHub.
          </p>

          <div className="pt-4">
            <p className="label-mono mb-3">Mi día a día</p>
            <div className="flex flex-wrap gap-2">
              {coreStack.map((t) => (
                <TechChip key={t} name={t} size="md" />
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map(({ key, title, text }, i) => {
            const Icon = icons[key];
            return (
              <article
                key={key}
                className="reveal card group p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
                style={{ "--d": `${i * 80}ms` }}
              >
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-ink-950">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-paper">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default About;
