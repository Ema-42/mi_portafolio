import React, { useEffect, useState } from "react";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import { profile } from "../data/profile";
import { useActiveSection } from "../hooks/useReveal";

export const navLinks = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "stack", label: "Stack" },
  { id: "formacion", label: "Formación" },
  { id: "contacto", label: "Contacto" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(["inicio", ...navLinks.map((l) => l.id)]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-ink-700/80 bg-ink-950/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between" aria-label="Principal">
        <a href="#inicio" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-ink-950 transition group-hover:rotate-6">
            EC
          </span>
          <span className="font-mono text-sm text-paper">
            emanuel<span className="text-accent">.</span>dev
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                  active === id ? "text-paper" : "text-muted hover:text-paper"
                }`}
              >
                {label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${
                    active === id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.cv} download={profile.cvFileName} className="btn-primary hidden px-4 py-2 sm:inline-flex">
            <LuDownload className="h-4 w-4" /> CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink-600 text-paper lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
          >
            {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"} fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-ink-950 transition-opacity duration-200`}
      >
        <ul className="container-site flex flex-col gap-1 pt-6">
          {navLinks.map(({ id, label }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-ink-800 py-4 font-display text-3xl text-paper"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-site mt-8">
          <a href={profile.cv} download={profile.cvFileName} className="btn-primary w-full" onClick={() => setOpen(false)}>
            <LuDownload className="h-4 w-4" /> Descargar CV
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
