import teamboard1 from "../assets/portafolio/appMiCuaderno.png";
import teamboard2 from "../assets/portafolio/appMiCuaderno2.png";
import teamboard3 from "../assets/portafolio/appMiCuaderno3.png";
import teamboard4 from "../assets/portafolio/appMiCuaderno4.png";
import teamboard5 from "../assets/portafolio/appMiCuaderno5.png";
import teamboard6 from "../assets/portafolio/appMiCuaderno6.png";
import teamboard7 from "../assets/portafolio/appMiCuaderno7.png";
import teamboard8 from "../assets/portafolio/appMiCuaderno8.png";
import teamboard9 from "../assets/portafolio/appMiCuaderno9.png";
import qr1 from "../assets/portafolio/appQR.png";
import qr2 from "../assets/portafolio/appQR2.png";
import qr3 from "../assets/portafolio/appQR3.png";
import qr4 from "../assets/portafolio/appQR4.png";
import qr5 from "../assets/portafolio/appQR5.png";
import qr6 from "../assets/portafolio/appQR6.png";
import qr7 from "../assets/portafolio/appQR7.png";
import pos1 from "../assets/portafolio/1.png";
import pos2 from "../assets/portafolio/2.png";
import pos3 from "../assets/portafolio/3.png";
import pos4 from "../assets/portafolio/4.png";
import pos5 from "../assets/portafolio/5.png";
import pos6 from "../assets/portafolio/6.png";
import pos7 from "../assets/portafolio/7.png";
import pos8 from "../assets/portafolio/8.png";
import todo1 from "../assets/portafolio/appTodo1.png";
import todo2 from "../assets/portafolio/appTodo2.png";
import todo3 from "../assets/portafolio/appTodo3.png";
import todo4 from "../assets/portafolio/appTodo4.png";
import todo5 from "../assets/portafolio/appTodo5.png";
import authApp from "../assets/portafolio/app_auth-user.jpg";
import produccion from "../assets/portafolio/sistema_produccion.jpg";
import ventas from "../assets/portafolio/appVentasC.jpg";
import climaPelis from "../assets/portafolio/api_app.jpg";
import compras from "../assets/portafolio/appCompras.jpg";
import propina from "../assets/portafolio/appPropina.jpg";
import tareas from "../assets/portafolio/appTareas.jpg";
import kanban from "../assets/portafolio/appTabero.jpg";
import wpwebChat from "../assets/portafolio/wpweb-chat.webp";
import wpwebDark from "../assets/portafolio/wpweb-dark.webp";
import wpwebMovilLista from "../assets/portafolio/wpweb-movil-lista.webp";
import wpwebMovil from "../assets/portafolio/wpweb-movil.webp";
import bandejaCorreos from "../assets/portafolio/bandeja-correos.webp";
import bandejaDetalle from "../assets/portafolio/bandeja-detalle.webp";
import bandejaBandejas from "../assets/portafolio/bandeja-bandejas.webp";
import bandejaLogin from "../assets/portafolio/bandeja-login.webp";
import bandejaMovil from "../assets/portafolio/bandeja-movil.webp";
import revistaSpread from "../assets/portafolio/revista-spread.webp";
import revistaPortada from "../assets/portafolio/revista-portada.webp";
import revistaFlip from "../assets/portafolio/revista-flip.webp";
import revistaMovil from "../assets/portafolio/revista-movil.webp";
import pasaloHome from "../assets/portafolio/pasalo-home.webp";
import pasaloTexto from "../assets/portafolio/pasalo-texto.webp";
import pasaloCodigo from "../assets/portafolio/pasalo-codigo.webp";
import pasaloClaro from "../assets/portafolio/pasalo-claro.webp";
import pasaloMovil from "../assets/portafolio/pasalo-movil.webp";
import { LuBookOpen, LuCalendarClock, LuGamepad2, LuInbox, LuMessagesSquare, LuNetwork, LuShare2 } from "react-icons/lu";

export const categories = [
  { key: "all", label: "Todos" },
  { key: "fullstack", label: "Full-Stack" },
  { key: "backend", label: "Backend" },
  { key: "desktop", label: "Escritorio" },
  { key: "frontend", label: "Frontend" },
];

export const categoryLabel = {
  fullstack: "Full-Stack",
  backend: "Backend",
  desktop: "Escritorio",
  frontend: "Frontend",
};

// Enlaces de código de un proyecto: `repos` (varios) o `repo` (uno).
// `repoPrivate: true` muestra la etiqueta "Código privado".
export const repoLinks = (p) => p.repos || (p.repo ? [{ label: "Código", url: p.repo }] : []);

// featured: true -> aparece en grande en "Destacados".
// images: [] -> se muestra una portada generada (icon + tint).
export const projects = [
  {
    id: "wpweb",
    featured: true,
    name: "WhatsApp Inbox",
    tagline: "WhatsApp Web propio para bots con IA",
    category: "fullstack",
    icon: LuMessagesSquare,
    tint: "#25D366",
    summary:
      "Bandeja tipo WhatsApp Web sobre un bot de n8n. Lee el historial que guarda el agente en PostgreSQL y permite que una persona tome la conversación y responda texto, imágenes y documentos por la WhatsApp Cloud API, respetando la ventana de 24 h de Meta.",
    highlights: [
      "Tomar control / devolver al bot",
      "Envío de texto, imágenes y documentos",
      "Ventana de servicio de 24 h",
      "Memoria del agente y RAG con pgvector",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "WhatsApp Cloud API", "n8n", "pgvector"],
    images: [wpwebChat, wpwebDark, wpwebMovilLista, wpwebMovil],
    web: null,
    repo: "https://github.com/Ema-42/my-wp-web",
  },
  {
    id: "bandeja",
    featured: true,
    name: "Bandeja Central",
    tagline: "Varios buzones de correo en un solo panel",
    category: "fullstack",
    icon: LuInbox,
    tint: "#5EE6B0",
    summary:
      "Lee varias cuentas de correo por IMAP, clasifica cada mensaje en su bandeja y reparte el acceso entre usuarios con códigos que se pueden revocar al instante. Sincronización programada y un panel de administración para cuentas, bandejas y usuarios.",
    highlights: [
      "Sincronización IMAP programada",
      "Acceso revocable por códigos",
      "Credenciales cifradas (AES-256-GCM)",
      "Sesiones JWT y CSP con nonce",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "n8n", "GitHub Actions"],
    images: [bandejaCorreos, bandejaDetalle, bandejaBandejas, bandejaLogin, bandejaMovil],
    web: null,
    repo: null,
    repoPrivate: true,
  },
  {
    id: "revista",
    featured: true,
    name: "Revista digital",
    tagline: "Visor flipbook de PDFs, móvil primero",
    category: "frontend",
    icon: LuBookOpen,
    tint: "#FF8A63",
    summary:
      "Convierte cualquier PDF en una revista que se hojea con efecto de pasar página. Cada PDF tiene su propia URL y vista previa al compartir; en móvil usa un motor de pasar página propio, fluido a 60 fps.",
    highlights: [
      "Efecto de página con gesto a 60 fps",
      "Una o dos páginas según la pantalla",
      "Zoom, pantalla completa y compartir",
      "Rutas y portadas generadas en el build",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    images: [revistaSpread, revistaPortada, revistaFlip, revistaMovil],
    web: null,
    repo: null,
    repoPrivate: true,
  },
  {
    id: "teamboard",
    name: "TeamBoard",
    tagline: "Tableros colaborativos para equipos",
    category: "fullstack",
    summary:
      "Los equipos organizan sus actividades en tableros compartidos. Inicio de sesión con Google, gestión de tableros y miembros, y cambios que llegan en tiempo real a todos.",
    highlights: [
      "Login con Google (OAuth)",
      "Tiempo real con Socket.IO",
      "Gestión de tableros y miembros",
      "Despliegue con Docker, Helm y Cloud Build",
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Socket.IO", "Docker", "Kubernetes", "Helm", "Google Cloud"],
    images: [teamboard4, teamboard5, teamboard6, teamboard7, teamboard8, teamboard9, teamboard1, teamboard2, teamboard3],
    web: "https://teamboard-client.vercel.app/login",
    repos: [
      { label: "Frontend", url: "https://github.com/Ema-42/teamboard-client" },
      { label: "API", url: "https://github.com/Ema-42/teamboard-api" },
    ],
  },
  {
    id: "qr",
    name: "QR Tracker",
    tagline: "Generador de QR con analítica de escaneos",
    category: "fullstack",
    summary:
      "Genera códigos QR personalizados (formas, colores y figuras) y registra cada escaneo para mostrar estadísticas de uso. Frontend en Next.js con login de Google y una API en Django REST Framework sobre PostgreSQL.",
    highlights: ["Seguimiento de cada escaneo", "QR con estilos personalizados", "API Django REST documentada con Swagger"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL", "Neon"],
    images: [qr4, qr5, qr6, qr1, qr2, qr3, qr7],
    web: "https://generador-qr-front.vercel.app",
    repos: [{ label: "API", url: "https://github.com/Ema-42/generador-qr-back-django" }],
    repoPrivate: true,
  },
  {
    id: "pasalo",
    name: "Pásalo",
    tagline: "Comparte texto y archivos con un código",
    category: "fullstack",
    icon: LuShare2,
    tint: "#7C9CFF",
    summary:
      "Pasa texto y archivos entre dispositivos sin iniciar sesión: subes, recibes un código corto y fácil de dictar (p. ej. GATO27) o un QR, y lo abres en el otro equipo. Elige cuánto dura lo compartido, bloquéalo o descárgalo todo en un zip.",
    highlights: ["Código corto legible y QR", "Expiración configurable", "Subidas directas a Supabase Storage"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    images: [pasaloHome, pasaloTexto, pasaloCodigo, pasaloClaro, pasaloMovil],
    web: null,
    repo: null,
    repoPrivate: true,
  },
  {
    id: "plazos",
    name: "Calculadora de plazos",
    tagline: "Fechas hábiles por etapa, sin contar feriados",
    category: "fullstack",
    icon: LuCalendarClock,
    tint: "#FFCA28",
    summary:
      "Calcula la fecha de cada etapa de un proceso descontando fines de semana y feriados. Administra modalidades, etapas y feriados, guarda el historial de cálculos y exporta el cronograma a PDF.",
    highlights: ["Días hábiles y feriados", "Historial y exportación a PDF", "API con Prisma + PostgreSQL"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Docker"],
    images: [],
    web: null,
    repo: "https://github.com/Ema-42/calculadora_fechas_contrataciones",
  },
  {
    id: "tutifruti",
    name: "Tutti Frutti online",
    tagline: "El juego de palabras, multijugador",
    category: "frontend",
    icon: LuGamepad2,
    tint: "#FF6B9D",
    summary:
      "El clásico Tutti Frutti para jugar con amigos en tiempo real: salas, rondas de escritura, validación de respuestas entre jugadores y tabla de resultados.",
    highlights: ["Salas en tiempo real", "Validación entre jugadores", "Resultados por ronda"],
    stack: ["Next.js", "TypeScript", "Socket.IO", "Tailwind CSS"],
    images: [],
    web: null,
    repo: null,
    repoPrivate: true,
  },
  {
    id: "rrhh",
    featured: true,
    name: "Sistema de RRHH",
    tagline: "Arquitectura de microservicios para recursos humanos",
    category: "backend",
    icon: LuNetwork,
    tint: "#27AAE1",
    summary:
      "Backend de gestión de personal construido como microservicios: un API Gateway recibe las peticiones, valida el JWT y las enruta por NATS a 8 servicios NestJS independientes, cada uno con su propio modelo en Prisma. Cubre personas, contratos, cargos, estructura organizativa por gestión, documentación, archivos y reportes, licencias y vacaciones.",
    highlights: [
      "API Gateway + 8 microservicios comunicados por NATS",
      "Autenticación JWT, roles y permisos centralizados",
      "Reportes en PDF y Excel; correos con plantillas",
      "Orquestado con Docker Compose; imágenes de producción por servicio",
    ],
    services: [
      { name: "api-gateway", desc: "Punto de entrada: enrutamiento, JWT y roles" },
      { name: "auth-service", desc: "Usuarios, roles, permisos y recuperación por correo" },
      { name: "personas-service", desc: "Datos de cada funcionario" },
      { name: "contratos-service", desc: "Contratos y sus procesos" },
      { name: "items-service", desc: "Cargos (ítems) de la institución" },
      { name: "estructura-service", desc: "Organigrama versionado por gestión" },
      { name: "catalogos-service", desc: "Catálogos, tipos, ubicaciones y categorías" },
      { name: "documentacion-service", desc: "Documentación presentada por persona" },
      { name: "archivos-service", desc: "Documentos, fotos y reportes PDF/Excel" },
    ],
    stack: ["NestJS", "TypeScript", "Microservicios", "NATS", "Prisma", "PostgreSQL", "JWT", "Swagger", "Docker Compose"],
    images: [],
    web: null,
    repo: null,
    repoPrivate: true,
  },
  {
    id: "pos",
    featured: true,
    name: "POS para restaurantes",
    tagline: "Punto de venta de escritorio",
    category: "desktop",
    summary:
      "Aplicación de escritorio para locales de comida: ventas con impresión de tickets, control de inventario y gestión de pedidos, con base de datos local.",
    highlights: ["Impresión de tickets", "Inventario y pedidos", "Base de datos local SQLite"],
    stack: ["TypeScript", "Electron", "Vue.js", "Tailwind CSS", "SQLite"],
    images: [pos2, pos6, pos7, pos8, pos5, pos4, pos3, pos1],
    web: null,
    repo: "https://github.com/Ema-42/punto_de_ventas_app_electron",
  },
  {
    id: "todo",
    name: "Todo App con roles",
    tagline: "Tareas, usuarios y permisos",
    category: "fullstack",
    summary:
      "Gestor de tareas con autenticación y roles: los administradores crean y gestionan usuarios. Frontend en Next.js y backend en NestJS.",
    highlights: ["Autenticación de usuarios", "Roles y administración", "Backend NestJS"],
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "NestJS"],
    images: [todo3, todo1, todo2, todo4, todo5],
    web: "https://todo-app-auth-emanuel.netlify.app/",
    repo: "https://github.com/Ema-42/todo-app-back-nest",
  },
  {
    id: "auth",
    name: "Auth API con JWT",
    tagline: "Registro e inicio de sesión",
    category: "backend",
    summary: "Servicio de registro e inicio de sesión de usuarios con autenticación basada en JWT, construido en Node.js.",
    highlights: ["Registro y login", "Tokens JWT", "Desplegado en Railway"],
    stack: ["JavaScript", "Node.js", "JWT"],
    images: [authApp],
    web: "https://node-js-user-auth-production.up.railway.app/",
    repo: "https://github.com/Ema-42/node-js-user-auth",
  },
  {
    id: "produccion",
    name: "Producción de ropa",
    tagline: "Gestión de un taller textil",
    category: "fullstack",
    summary: "Sistema web para gestionar la producción de prendas de vestir, construido con Laravel y Bootstrap.",
    highlights: ["Aplicación web Laravel", "Gestión de producción"],
    stack: ["PHP", "Laravel", "Bootstrap"],
    images: [produccion],
    web: null,
    repo: "https://github.com/Ema-42/sis_produccion_de_ropa",
  },
  {
    id: "ventas",
    name: "Ventas para comercio",
    tagline: "Sistema de ventas en C#",
    category: "desktop",
    summary: "Sistema de ventas de escritorio para un local comercial, desarrollado en C#.",
    highlights: ["Aplicación de escritorio", "Registro de ventas"],
    stack: ["C#", ".NET"],
    images: [ventas],
    web: null,
    repo: "https://github.com/Ema-42/SisRestaurante",
  },
  {
    id: "clima",
    name: "Clima y películas",
    tagline: "Consumo de APIs públicas",
    category: "frontend",
    summary: "Consulta el clima de cualquier ciudad y busca películas consumiendo APIs públicas.",
    highlights: ["Consumo de APIs", "React"],
    stack: ["JavaScript", "React", "CSS"],
    images: [climaPelis],
    web: "https://react-app-emanuel.netlify.app/",
    repo: "https://github.com/Ema-42/app-clima-peliculas-api",
  },
  {
    id: "carrito",
    name: "Carrito de compras",
    tagline: "Tienda con catálogo desde API",
    category: "frontend",
    summary: "Carrito de compras con catálogo de productos cargado desde una API.",
    highlights: ["Catálogo desde API", "Estado del carrito"],
    stack: ["JavaScript", "React", "CSS"],
    images: [compras],
    web: "https://emanuel-carrito.netlify.app/",
    repo: "https://github.com/Ema-42/carrito_compras_app",
  },
  {
    id: "propina",
    name: "Split Bill",
    tagline: "Divide la cuenta y la propina",
    category: "frontend",
    summary: "Calcula la propina y divide la cuenta entre varias personas en segundos.",
    highlights: ["Cálculo instantáneo", "Vue"],
    stack: ["JavaScript", "Vue.js", "CSS"],
    images: [propina],
    web: "https://app-propina.netlify.app/",
    repo: "https://github.com/Ema-42/split-bill",
  },
  {
    id: "kanban",
    name: "Tablero Kanban",
    tagline: "Mueve tareas entre columnas",
    category: "frontend",
    summary: "Organiza tareas en un tablero Kanban y muévelas entre columnas según su estado.",
    highlights: ["Columnas por estado", "Vue"],
    stack: ["JavaScript", "Vue.js", "CSS"],
    images: [kanban],
    web: "https://app-tablero-kanban.netlify.app/",
    repo: "https://github.com/Ema-42/app-tablero-kanban",
  },
  {
    id: "tareas",
    name: "Gestor de tareas",
    tagline: "Tu lista del día",
    category: "frontend",
    summary: "Gestiona y organiza tus tareas diarias.",
    highlights: ["Crear y completar tareas", "Vue"],
    stack: ["JavaScript", "Vue.js", "CSS"],
    images: [tareas],
    web: "https://app-mis-gestion-tareas.netlify.app/",
    repo: "https://github.com/Ema-42/app-todo",
  },
];
