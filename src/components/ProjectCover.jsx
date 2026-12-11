import React from "react";
import { LuCode2 } from "react-icons/lu";

// Portada generada para proyectos que aún no tienen capturas.
const ProjectCover = ({ project, size = "md", className = "" }) => {
  const Icon = project.icon || LuCode2;
  const tint = project.tint || "#FF6B3D";
  const big = size === "lg";
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-ink-950 text-center ${className}`}
      role="img"
      aria-label={`Portada de ${project.name}`}
    >
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `${tint}26` }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center px-6">
        <span
          className={`grid place-items-center rounded-2xl border transition duration-700 group-hover:scale-110 ${
            big ? "h-20 w-20" : "h-14 w-14"
          }`}
          style={{ borderColor: `${tint}55`, background: `${tint}14`, color: tint }}
          aria-hidden="true"
        >
          <Icon className={big ? "h-10 w-10" : "h-7 w-7"} />
        </span>
        <p className={`mt-4 font-display font-semibold text-paper ${big ? "text-2xl" : "text-lg"}`}>{project.name}</p>
        <p className={`mt-1 max-w-xs text-muted ${big ? "text-sm" : "text-xs"}`}>{project.tagline}</p>
      </div>
    </div>
  );
};

export default ProjectCover;
