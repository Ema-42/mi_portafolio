// Experiencia, docencia, formación y certificaciones (según el CV).

export const experience = [
  {
    company: "Gobierno Autónomo Municipal de Sucre",
    short: "GAMS",
    place: "Sucre, Bolivia",
    period: "2024 — hoy",
    roles: [
      {
        title: "Desarrollador Backend",
        period: "Mar 2026 — Actualidad",
        current: true,
        points: [
          "Diseño y desarrollo sistemas municipales con NestJS, Prisma y PostgreSQL bajo arquitectura modular y de microservicios, incluida la integración con Ciudadanía Digital del Estado.",
          "Implemento automatización e inteligencia artificial (n8n, OpenAI, RAG) para la atención ciudadana y la optimización de procesos.",
          "Defino el stack tecnológico institucional y gestiono el ciclo de despliegue en servidores Linux con Docker y CI/CD en GitLab.",
        ],
        tags: ["NestJS", "Prisma", "PostgreSQL", "Microservicios", "n8n", "OpenAI", "Docker", "GitLab CI/CD"],
      },
      {
        title: "Desarrollador Backend · Consultoría en línea",
        period: "Nov 2025 — Dic 2025",
        points: [
          "Backend de sistemas municipales en producción, con arquitecturas orientadas a la alta disponibilidad y la mantenibilidad.",
          "Flujos de trabajo en Git para garantizar la trazabilidad del código y despliegues seguros.",
          "Colaboración en los planes institucionales de software libre PISI y PISLEA.",
        ],
        tags: ["NestJS", "Git", "Software libre"],
      },
      {
        title: "Desarrollador Backend · Consultoría en línea",
        period: "Abr 2025 — Oct 2025",
        points: [
          "Refactorización y optimización de sistemas existentes en NestJS para mejorar su rendimiento y mantenibilidad.",
          "Entornos aislados con Docker y despliegues orientados a la estabilidad en producción.",
        ],
        tags: ["NestJS", "Docker"],
      },
      {
        title: "Desarrollador Backend · Consultoría por producto",
        period: "Nov 2024 — Dic 2024",
        points: [
          "Diseño e implementación de una arquitectura de microservicios desacoplada con NestJS y PostgreSQL, preparada para alta carga de datos.",
          "Despliegue de la infraestructura de microservicios en producción con alta disponibilidad.",
        ],
        tags: ["NestJS", "PostgreSQL", "Microservicios"],
      },
    ],
  },
  {
    company: "Fiscalía General del Estado",
    short: "FGE",
    place: "Sucre, Bolivia",
    period: "2022",
    roles: [
      {
        title: "Prácticas institucionales",
        period: "2022",
        points: [],
        tags: [],
      },
    ],
  },
];

export const teaching = [
  {
    title: "Chatbots inteligentes con n8n: automatización, IA y WhatsApp",
    role: "Facilitador",
    year: "2026",
    text: "Diseñé y dicté el curso: WhatsApp Cloud API, agentes de IA con herramientas, RAG, memoria con Redis y procesamiento de audio, sobre n8n autoalojado en Ubuntu Server con PostgreSQL.",
  },
  {
    title: "Git y GitHub, de básico a intermedio",
    role: "Facilitador",
    year: "2026",
    text: "Contenido, presentaciones y guías del instructor sobre control de versiones, ramas, colaboración y flujos de trabajo en GitHub.",
  },
  {
    title: "Análisis de Sistemas",
    role: "Auxiliar de docencia · USFX",
    year: "2023",
    text: "Apoyo al docente titular en clases prácticas y acompañamiento académico de los estudiantes.",
  },
];

// Línea de tiempo de formación (de la más antigua a la más reciente).
export const education = [
  {
    title: "Ingeniería de Sistemas",
    kind: "Licenciatura",
    place: "Universidad San Francisco Xavier de Chuquisaca (USFX)",
    period: "2018 — 2024",
    badge: "Titulado · Jul 2024",
    logo: "/assets/usfx2.png",
    achievements: ["3er lugar · Huawei ICT Competition (Cloud)", "Auxiliar de docencia en Análisis de Sistemas"],
    tags: ["Análisis y diseño de sistemas", "Programación", "Análisis de datos"],
  },
  {
    title: "Diplomado en DevOps",
    kind: "Posgrado",
    place: "CEPI · USFX",
    period: "Sep 2025",
    badge: "Concluido",
    logo: "/assets/cepi2.png",
    achievements: ["Proyecto final defendido con nota sobresaliente"],
    tags: ["CI/CD", "Docker", "Monitoreo y logging"],
  },
  {
    title: "Diplomado en Docencia para la Educación Superior",
    kind: "Posgrado",
    place: "CEPI · USFX",
    period: "2026",
    badge: "Concluido",
    logo: "/assets/cepi2.png",
    achievements: ["Lo aplico en los cursos de n8n y de Git y GitHub que diseño y dicto"],
    tags: ["Docencia universitaria"],
  },
];

export const certifications = [
  { title: "3er lugar · Huawei ICT Competition (Cloud)", org: "Huawei Technologies", year: "2022", award: true },
  { title: "Scrum Fundamentals Certified (SFC)", org: "SCRUMstudy", year: "2025", award: true },
  { title: "NestJS + Microservicios: aplicaciones escalables y modulares", org: "DevTalles", year: "2025" },
  { title: "N8N + MCP: automatización y agentes de IA", org: "DevTalles", year: "2025" },
  { title: "Introduction to Software Testing", org: "Simplilearn", year: "2026" },
  { title: "Angular Foundations Course", org: "ScholarHat", year: "2026" },
  { title: "Java Programming Course for Beginners", org: "ScholarHat", year: "2026" },
  { title: "Machine Learning with Python", org: "ScholarHat", year: "2025" },
  { title: "Git & GitHub Course – Master Version Control", org: "ScholarHat", year: "2025" },
  { title: "Git Training", org: "Simplilearn", year: "2025" },
  { title: "GitHub Basics", org: "Simplilearn", year: "2025" },
  { title: "Power BI for Beginners", org: "Simplilearn · Microsoft", year: "2025" },
  { title: "IA generativa: conceptos básicos", org: "LinkedIn Learning", year: "2025" },
  { title: "HCIA-Storage (entrenamiento)", org: "Huawei Enterprise", year: "2022" },
  { title: "Taller de Python para Ciencia de Datos", org: "Huawei Technologies", year: "2022" },
  { title: "3er Congreso Internacional de Seguridad Informática", org: "AGETIC", year: "2021" },
  { title: "Estructuras de Datos en Python", org: "Universidad Austral · Coursera", year: "2020" },
  { title: "Conferencias y Codelabs en Tecnologías de Desarrollo de Software", org: "USFX", year: "2018" },
];
