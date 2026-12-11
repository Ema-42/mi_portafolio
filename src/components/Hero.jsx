import React from "react";
import { LuArrowDown, LuCheck, LuCopy, LuDownload, LuMail, LuMapPin } from "react-icons/lu";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import photo from "../assets/photo-emanuel.webp";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { certifications, education, teaching } from "../data/career";
import { StatusDot, useCopy, useLocalTime } from "./ui";

const stats = [
  { value: projects.length, label: "proyectos publicados" },
  { value: certifications.length, label: "certificaciones" },
  { value: education.filter((e) => e.title.startsWith("Diplomado")).length, label: "diplomados" },
  { value: teaching.filter((t) => t.role === "Facilitador").length, label: "cursos dictados" },
];

const JsonLine = ({ k, children, last }) => (
  <div className="pl-4">
    <span className="text-[#9CDCFE]">"{k}"</span>
    <span className="text-muted">: </span>
    {children}
    {!last && <span className="text-muted">,</span>}
  </div>
);
const Str = ({ children }) => <span className="text-[#F4B183]">"{children}"</span>;

const Hero = () => {
  const [copied, copy] = useCopy();
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="inicio" className="relative overflow-hidden pt-24 md:pt-36">
      {/* textura y brillo de fondo */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

      <div className="container-site relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
          {/* Texto */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="mb-7 flex flex-wrap items-center gap-2 animate-fade-up">
              {profile.available && (
                <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1.5 text-xs font-medium text-mint">
                  <StatusDot /> Abierto a nuevas oportunidades
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-850 px-3 py-1.5 text-xs text-muted">
                <LuMapPin className="h-3.5 w-3.5 text-accent" /> {profile.location} · {time}
              </span>
            </div>

            <p className="mb-3 font-mono text-sm text-accent animate-fade-up [animation-delay:80ms]">
              Hola, soy {profile.name} <span className="inline-block animate-blink">_</span>
            </p>
            <h1 className="text-[2.35rem] font-semibold leading-[1.02] text-paper animate-fade-up [animation-delay:140ms] sm:text-6xl lg:text-[3.4rem] xl:text-[3.9rem]">
              Construyo backends sólidos y{" "}
              <span className="text-accent underline decoration-accent/40 decoration-[3px] underline-offset-[10px]">
                automatizaciones con IA
              </span>
              .
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted animate-fade-up [animation-delay:220ms] md:text-lg">
              Ingeniero de Sistemas y desarrollador <strong className="font-medium text-paper">Backend / Full-Stack</strong>.
              Diseño APIs y microservicios con <strong className="font-medium text-paper">NestJS, PostgreSQL y Docker</strong>,
              los llevo a producción y conecto negocios con sus clientes mediante{" "}
              <strong className="font-medium text-paper">chatbots de WhatsApp, agentes de IA y RAG</strong>.
            </p>

            <div className="mt-9 flex flex-col gap-3 animate-fade-up [animation-delay:300ms] sm:flex-row">
              <a href="#proyectos" className="btn-primary">
                Ver proyectos <LuArrowDown className="h-4 w-4" />
              </a>
              <a href={profile.cv} download={profile.cvFileName} className="btn-ghost">
                <LuDownload className="h-4 w-4" /> Descargar CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 animate-fade-up [animation-delay:360ms]">
              <button
                type="button"
                onClick={() => copy(profile.email)}
                className="group inline-flex max-w-full items-center gap-2 rounded-xl border border-ink-600 bg-ink-850 px-3 py-2 text-left text-sm text-muted transition hover:border-paper/30 hover:text-paper"
                aria-label="Copiar correo electrónico"
              >
                <LuMail className="h-4 w-4 shrink-0 text-accent" />
                <span className="truncate">{profile.email}</span>
                {copied ? (
                  <LuCheck className="h-4 w-4 shrink-0 text-mint" />
                ) : (
                  <LuCopy className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100" />
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Correo copiado" : ""}
              </span>
              {[
                { href: profile.links.github, label: "GitHub", Icon: SiGithub },
                { href: profile.links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
                { href: profile.links.whatsapp, label: "WhatsApp", Icon: SiWhatsapp },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-600 bg-ink-850 text-muted transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-paper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Foto + tarjeta JSON */}
          <div className="relative order-1 mx-auto w-full max-w-[15rem] animate-fade-up sm:max-w-sm lg:order-2 lg:max-w-none">
            <div className="relative mx-auto aspect-square w-[80%] sm:w-[78%] lg:w-[86%]">
              {/* órbitas decorativas */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-ink-600" aria-hidden="true" />
              <div
                className="absolute -inset-4 animate-[spin_28s_linear_infinite] rounded-full"
                aria-hidden="true"
              >
                <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_4px_rgba(255,107,61,.55)]" />
              </div>
              <img
                src={photo}
                alt={`Retrato de ${profile.fullName}`}
                className="relative h-full w-full rounded-full object-cover"
                width="720"
                height="720"
              />
            </div>

            <div className="card absolute -bottom-12 -right-2 hidden w-[16.5rem] p-4 font-mono text-[11.5px] leading-relaxed shadow-2xl shadow-black/60 sm:block lg:-left-6 lg:right-auto xl:-left-10">
              <div className="mb-2 flex items-center justify-between border-b border-ink-700 pb-2">
                <span>
                  <span className="text-accent">GET</span> <span className="text-paper/80">/api/emanuel</span>
                </span>
                <span className="text-mint">200 OK</span>
              </div>
              <div className="text-muted">{"{"}</div>
              <JsonLine k="rol">
                <Str>Backend & Full-Stack</Str>
              </JsonLine>
              <JsonLine k="base">
                <Str>Sucre, BO</Str>
              </JsonLine>
              <JsonLine k="stack">
                <span className="text-muted">[</span>
                <Str>NestJS</Str>
                <span className="text-muted">, </span>
                <Str>PostgreSQL</Str>
                <span className="text-muted">, </span>
                <Str>WhatsApp API</Str>
                <span className="text-muted">]</span>
              </JsonLine>
              <JsonLine k="disponible" last>
                <span className="text-[#C586C0]">{String(profile.available)}</span>
              </JsonLine>
              <div className="text-muted">{"}"}</div>
            </div>
          </div>
        </div>

        {/* Métricas */}
        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 lg:mt-24 lg:grid-cols-4">
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className="reveal bg-ink-900 px-5 py-6"
              style={{ "--d": `${i * 70}ms` }}
            >
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold text-paper md:text-4xl">{value}</span>
                <span className="mt-1 block text-sm text-muted">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
