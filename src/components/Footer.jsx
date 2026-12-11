import React from "react";
import { LuArrowUp } from "react-icons/lu";
import { SiGithub, SiInstagram, SiFacebook, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data/profile";
import { navLinks } from "./Navbar";

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: SiGithub },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: profile.links.whatsapp, label: "WhatsApp", Icon: SiWhatsapp },
  { href: profile.links.instagram, label: "Instagram", Icon: SiInstagram },
  { href: profile.links.facebook, label: "Facebook", Icon: SiFacebook },
];

const Footer = () => (
  <footer className="border-t border-ink-800 bg-ink-950/70">
    <div className="container-site py-12">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-ink-950">
              EC
            </span>
            <span className="font-display text-lg font-semibold text-paper">{profile.fullName}</span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {profile.role}. Construyendo software desde {profile.location}.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted transition hover:text-paper">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink-700 text-muted transition hover:border-accent/60 hover:text-paper"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-ink-800 pt-6 text-xs text-muted sm:flex-row sm:items-center">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name} · Hecho con React y Tailwind CSS
        </p>
        <a href="#inicio" className="inline-flex items-center gap-1.5 font-mono transition hover:text-accent">
          Volver arriba <LuArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
