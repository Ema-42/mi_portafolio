import React, { useEffect, useState } from "react";
import { techIcons } from "../data/stack";

// Encabezado de sección con una etiqueta tipo endpoint (GET /proyectos).
export function SectionHeader({ method = "GET", path, title, subtitle, align = "left" }) {
  const center = align === "center";
  return (
    <header className={`reveal mb-12 md:mb-16 ${center ? "text-center" : ""}`}>
      <p className={`mb-4 flex items-center gap-2 font-mono text-xs ${center ? "justify-center" : ""}`}>
        <span
          className={`rounded-md px-1.5 py-0.5 font-medium ${
            method === "POST" ? "bg-mint/10 text-mint" : "bg-accent/10 text-accent"
          }`}
        >
          {method}
        </span>
        <span className="text-muted">{path}</span>
      </p>
      <h2 className="text-3xl font-semibold text-paper sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-base text-muted md:text-lg ${center ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </header>
  );
}

export function TechChip({ name, size = "sm" }) {
  const entry = techIcons[name];
  const Icon = entry?.[0];
  const color = entry?.[1];
  const big = size === "md";
  return (
    <span className={`chip ${big ? "px-3 py-1.5 text-sm" : ""}`}>
      {Icon && <Icon aria-hidden="true" style={{ color }} className={big ? "h-4 w-4" : "h-3.5 w-3.5"} />}
      {name}
    </span>
  );
}

export function StatusDot({ className = "" }) {
  return (
    <span className={`relative inline-flex h-2 w-2 ${className}`} aria-hidden="true">
      <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-mint" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
    </span>
  );
}

// Hora local de Bolivia, actualizada cada 30 s.
export function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat("es-BO", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(
      new Date()
    );
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return time;
}

export function useCopy(timeout = 1600) {
  const [copied, setCopied] = useState(false);
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), timeout);
  };
  return [copied, copy];
}
