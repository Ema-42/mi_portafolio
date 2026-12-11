import React from "react";
import { LuCode2 } from "react-icons/lu";

// Diagrama de arquitectura para proyectos de microservicios (project.services).
const ArchitectureDiagram = ({ project }) => {
  const tint = project.tint || "#27AAE1";
  const accent = "#FF6B3D";
  const gateway = project.services.find((s) => s.name.includes("gateway"));
  const services = project.services.filter((s) => s !== gateway).map((s) => s.name.replace(/-service$/, ""));
  const top = services.slice(0, 4);
  const bottom = services.slice(4, 8);
  const busY = 215;
  const boxW = 112;
  const gap = 8;
  const x0 = 300;
  const col = (i) => x0 + i * (boxW + gap);

  const Box = ({ x, y, name }) => (
    <g>
      <rect x={x} y={y} width={boxW} height={54} rx={10} fill="#141821" stroke="#2A303C" />
      <text x={x + boxW / 2} y={y + 24} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="12.5" fill="#E8E6E1">
        {name}
      </text>
      <text x={x + boxW / 2} y={y + 41} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9.5" fill="#8B93A1">
        Prisma · PG
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 800 430"
      preserveAspectRatio="xMidYMid meet"
      className="relative h-full w-full"
      role="img"
      aria-label={`Arquitectura de ${project.name}: cliente, API Gateway, bus NATS y ${services.length} microservicios`}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .arch-flow { animation: arch-dash 1.4s linear infinite; }
        }
        @keyframes arch-dash { to { stroke-dashoffset: -24; } }
      `}</style>

      {/* Docker Compose */}
      <rect x="10" y="22" width="780" height="388" rx="18" fill="none" stroke="#2A303C" strokeDasharray="6 6" />
      <text x="28" y="46" fontFamily="ui-monospace, monospace" fontSize="11" fill="#8B93A1" letterSpacing="1">
        DOCKER COMPOSE
      </text>

      {/* Cliente → Gateway */}
      <rect x="30" y={busY - 27} width="96" height="54" rx="10" fill="#141821" stroke="#2A303C" />
      <text x="78" y={busY + 4} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="12" fill="#E8E6E1">
        cliente
      </text>
      <line x1="126" y1={busY} x2="148" y2={busY} stroke="#8B93A1" strokeWidth="1.5" />
      <path d={`M144 ${busY - 4} L150 ${busY} L144 ${busY + 4}`} fill="none" stroke="#8B93A1" strokeWidth="1.5" />

      <rect x="150" y={busY - 42} width="140" height="84" rx="12" fill={`${accent}14`} stroke={`${accent}88`} />
      <text x="220" y={busY - 10} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="13.5" fontWeight="600" fill="#E8E6E1">
        api-gateway
      </text>
      <text x="220" y={busY + 10} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fill="#8B93A1">
        JWT · roles
      </text>
      <text x="220" y={busY + 26} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fill="#8B93A1">
        Swagger
      </text>

      {/* Bus NATS */}
      <line x1="290" y1={busY} x2={col(3) + boxW} y2={busY} stroke={tint} strokeOpacity="0.25" strokeWidth="10" strokeLinecap="round" />
      <line
        className="arch-flow"
        x1="290"
        y1={busY}
        x2={col(3) + boxW}
        y2={busY}
        stroke={tint}
        strokeWidth="2.5"
        strokeDasharray="8 4"
        strokeLinecap="round"
      />
      <rect x="296" y={busY - 11} width="44" height="22" rx="11" fill="#0B0D12" stroke={tint} />
      <text x="318" y={busY + 4} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10.5" fontWeight="600" fill={tint}>
        NATS
      </text>

      {/* Servicios */}
      {top.map((name, i) => (
        <g key={name}>
          <line x1={col(i) + boxW / 2} y1={busY - 6} x2={col(i) + boxW / 2} y2={busY - 66} stroke={tint} strokeOpacity="0.6" strokeWidth="1.5" />
          <Box x={col(i)} y={busY - 120} name={name} />
        </g>
      ))}
      {bottom.map((name, i) => (
        <g key={name}>
          <line x1={col(i) + boxW / 2} y1={busY + 6} x2={col(i) + boxW / 2} y2={busY + 66} stroke={tint} strokeOpacity="0.6" strokeWidth="1.5" />
          <Box x={col(i)} y={busY + 66} name={name} />
        </g>
      ))}

      <text x="78" y="392" fontFamily="ui-monospace, monospace" fontSize="11" fill="#8B93A1">
        {services.length} microservicios NestJS · PostgreSQL
      </text>
    </svg>
  );
};

// Portada generada para proyectos que aún no tienen capturas.
const ProjectCover = ({ project, size = "md", className = "" }) => {
  const Icon = project.icon || LuCode2;
  const tint = project.tint || "#FF6B3D";
  const big = size === "lg";

  if (project.services?.length > 1) {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-ink-950 p-3 ${className}`}>
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: `${tint}1a` }}
          aria-hidden="true"
        />
        <ArchitectureDiagram project={project} />
      </div>
    );
  }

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
