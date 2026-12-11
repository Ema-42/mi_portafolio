// Datos personales y de contacto. Edita aquí y se actualiza todo el sitio.
export const profile = {
  name: "Emanuel Chusgo",
  fullName: "Emanuel Mario Chusgo Santos",
  role: "Ingeniero de Sistemas · Backend & Full-Stack",
  location: "Sucre, Bolivia",
  timeZone: "America/La_Paz",
  email: "emanuel.mario.chusgo.santos@gmail.com",
  phone: "+591 76821922",
  cv: `${process.env.PUBLIC_URL}/CV_Emanuel_Chusgo_Santos.pdf`,
  cvFileName: "CV_Emanuel_Chusgo_Santos.pdf",
  available: true,
  formAction: "https://getform.io/f/blljekmb",
  links: {
    github: "https://github.com/Ema-42",
    linkedin: "https://www.linkedin.com/in/emanuelchusgo",
    whatsapp: "https://wa.link/90qbef",
    instagram: "https://www.instagram.com/emanuel_162_/",
    facebook: "https://www.facebook.com/emanuel.chusgosantos/",
  },
};

export const focusAreas = [
  {
    key: "backend",
    title: "Backend y microservicios",
    text: "APIs REST y microservicios con NestJS, Prisma y PostgreSQL, diseñados para crecer sin volverse frágiles.",
  },
  {
    key: "devops",
    title: "DevOps y despliegue",
    text: "Docker, Nginx y PM2 sobre servidores Linux, con pipelines de CI/CD en GitLab y GitHub Actions.",
  },
  {
    key: "ai",
    title: "Automatización con IA",
    text: "Chatbots de WhatsApp con Meta Business, Cloud API y Evolution API, y agentes con n8n, OpenAI y RAG.",
  },
  {
    key: "teach",
    title: "Docencia",
    text: "Diseño y dicto cursos de n8n, Git y GitHub. Diplomado en Docencia para la Educación Superior.",
  },
];
