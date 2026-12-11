import React, { useState } from "react";
import { LuArrowUpRight, LuCheck, LuCopy, LuLoader2, LuMail, LuSend } from "react-icons/lu";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data/profile";
import { SectionHeader, StatusDot, useCopy, useLocalTime } from "./ui";

const field =
  "w-full rounded-xl border border-ink-600 bg-ink-950 px-4 py-3 text-sm text-paper placeholder:text-ink-500 transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [copied, copy] = useCopy();
  const time = useLocalTime(profile.timeZone);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formAction, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  };

  const channels = [
    { label: "WhatsApp", value: profile.phone, href: profile.links.whatsapp, Icon: SiWhatsapp },
    { label: "LinkedIn", value: "in/emanuelchusgo", href: profile.links.linkedin, Icon: FaLinkedinIn },
    { label: "GitHub", value: "Ema-42", href: profile.links.github, Icon: SiGithub },
  ];

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-ink-800 bg-ink-900/50 py-24 md:py-32">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="container-site relative">
        <SectionHeader
          method="POST"
          path="/contacto"
          title={
            <>
              ¿Un proyecto o una vacante? <span className="text-accent">Hablemos.</span>
            </>
          }
          subtitle="Escríbeme por el canal que prefieras o déjame un mensaje aquí."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Canales directos */}
          <div className="reveal flex min-w-0 flex-col gap-4">
            <button
              type="button"
              onClick={() => copy(profile.email)}
              className="group card flex items-center gap-4 p-5 text-left transition hover:border-accent/50"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-ink-950">
                <LuMail className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="label-mono block">Correo</span>
                <span className="mt-0.5 block truncate text-sm text-paper sm:text-base">{profile.email}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted group-hover:text-paper">
                {copied ? (
                  <>
                    <LuCheck className="h-4 w-4 text-mint" /> Copiado
                  </>
                ) : (
                  <>
                    <LuCopy className="h-4 w-4" /> Copiar
                  </>
                )}
              </span>
            </button>

            {channels.map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group card flex items-center gap-4 p-5 transition hover:border-paper/30"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-ink-600 bg-ink-800 text-paper">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="label-mono block">{label}</span>
                  <span className="mt-0.5 block truncate text-paper">{value}</span>
                </span>
                <LuArrowUpRight className="h-5 w-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            ))}

            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-ink-600 px-5 py-4 text-sm text-muted">
              <StatusDot />
              En {profile.location} son las <span className="font-mono text-paper">{time}</span> (GMT-4)
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={onSubmit} className="reveal card min-w-0 p-6 sm:p-8" style={{ "--d": "80ms" }}>
            {status === "ok" ? (
              <div className="flex h-full min-h-[22rem] flex-col items-center justify-center text-center" role="status">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/15 text-mint">
                  <LuCheck className="h-7 w-7" />
                </span>
                <p className="mt-5 font-display text-2xl font-semibold text-paper">¡Mensaje enviado!</p>
                <p className="mt-2 text-muted">Gracias por escribir. Te respondo pronto.</p>
                <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-6">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-paper">
                      Nombre
                    </label>
                    <input id="name" name="name" type="text" required autoComplete="name" placeholder="Tu nombre" className={field} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-paper">
                      Correo
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="tu@correo.com"
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-paper">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    required
                    placeholder="Cuéntame sobre tu proyecto, vacante o idea…"
                    className={`${field} resize-y`}
                  />
                </div>
                {/* Campo trampa anti-spam de Getform */}
                <input type="hidden" name="_gotcha" style={{ display: "none" }} />
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-70">
                  {status === "sending" ? (
                    <>
                      <LuLoader2 className="h-4 w-4 animate-spin" /> Enviando…
                    </>
                  ) : (
                    <>
                      Enviar mensaje <LuSend className="h-4 w-4" />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p className="text-sm text-[#FF8A80]" role="alert">
                    No se pudo enviar. Escríbeme directamente a{" "}
                    <a className="underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
