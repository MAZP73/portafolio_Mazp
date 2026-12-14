import type { Project } from "../types/content";

export const PROFILE = {
  name: "Miguel Angel Zambrano Peña",
  role: "Ingeniero de Software",
  email: "zamiguelangel.zam@gmail.com",
  phone: "573177411235",
  phoneLabel: "+57 317 741 1235",
  location: "Bogotá, Colombia",
  cv: "/CV_Miguel_Zambrano.pdf",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/MAZP73/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miguel-angel-zambrano-pe%C3%B1a-336b0a346/" },
  { label: "Instagram", href: "https://www.instagram.com/_ur.m1gzp/" },
];

export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "experience", label: "Experiencia" },
  { id: "projects", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
];

export const ROLES = [
  "Ingeniero de Software",
  "RPA y web scraping",
  "Back-end con Python",
  "Front-end con React",
  "Automatización de procesos",
  "Pruebas y QA",
  "Agentes de IA",
];

/* Las palabras entre *asteriscos* se resaltan. */
export const MANIFESTO =
  "Soy *ingeniero de software* y me gusta que lo repetitivo se haga solo. Creo *robots*, *automatizaciones* y *plataformas* que ahorran tiempo y ponen orden.";

export const FACTS = [
  { label: "Perfil", value: "Ingeniero de Software", detail: "Desarrollo, automatización, RPA y QA" },
  { label: "Estudios", value: "Ingeniería de Software", detail: "Universidad Manuela Beltrán · materias finalizadas, diploma en trámite" },
  { label: "Idiomas", value: "Español · Inglés B2", detail: "Bogotá, Colombia" },
];

export const AREAS = [
  {
    title: "RPA y web scraping",
    summary: "Robots que consultan portales judiciales y de entidades públicas de Colombia, Perú y Ecuador.",
    points: [
      "Extracción de expedientes, actuaciones, notificaciones y documentos",
      "Arquitectura distribuida: API, colas de mensajes y varios workers en paralelo",
      "Reintentos, manejo de sesiones, prioridades y recuperación ante caídas",
      "Almacenamiento en base de datos y en la nube",
    ],
    stack: ["Python", "FastAPI", "Playwright", "BeautifulSoup", "RabbitMQ", "Oracle", "AWS S3"],
  },
  {
    title: "Automatización de procesos",
    summary: "Procesos manuales convertidos en procesos automáticos y programados, que entregan el resultado listo para revisar.",
    points: [
      "Lectura y clasificación de correos y sus adjuntos",
      "Coincidencia difusa (fuzzy matching) para reconocer nombres y textos con errores",
      "Generación de formatos Word, Excel y PDF y de borradores de correo",
      "Reportes en Excel con gráficas",
      "Extracción de texto de documentos escaneados (OCR)",
    ],
    stack: ["Python", "RapidFuzz", "OCR", "openpyxl", "pandas", "Playwright", "Docker"],
  },
  {
    title: "Agentes de IA",
    summary: "Construyo agentes que revisan información y entregan una respuesta.",
    points: [
      "Tres agentes especialistas que evalúan en paralelo y entregan un veredicto",
      "Filtro previo en código antes de llamar a los modelos",
      "Revisión automática de pull requests con IA dentro del pipeline",
    ],
    stack: ["Agentes de IA", "Prompts", "Amazon Bedrock", "Python"],
  },
  {
    title: "Plataforma de tickets",
    summary: "Gestión de requerimientos de principio a fin: desde la solicitud hasta el tablero del equipo.",
    points: [
      "Solicitudes por pasos, anexos, aprobaciones e historial",
      "Evaluación de cada solicitud con tres modelos de IA especializados",
      "Detección de solicitudes parecidas comparando la similitud de sus textos",
      "Tablero, backlog, sprints y métricas",
      "Roles, permisos, delegaciones y avisos en tiempo real",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Oracle", "WebSocket", "AWS S3"],
  },
  {
    title: "Back-end y APIs",
    summary: "Servicios organizados por capas y por responsabilidad, pensados para mantenerse y crecer.",
    points: [
      "APIs REST y microservicios",
      "Arquitectura limpia e inyección de dependencias",
      "Modelado de datos y consultas en Oracle, MySQL y PostgreSQL",
      "Servicios preparados para AWS Lambda",
    ],
    stack: ["Python", "FastAPI", "Node.js", "Oracle", "PostgreSQL", "MySQL"],
  },
  {
    title: "Front-end y experiencia de usuario",
    summary: "Interfaces claras, adaptables y consistentes, web y móvil.",
    points: [
      "Aplicaciones en React, Vue y React Native",
      "Sistemas de diseño y componentes reutilizables",
      "Consumo de APIs y eventos en vivo",
    ],
    stack: ["React", "Vue", "React Native", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Pruebas y calidad (QA)",
    summary: "Pruebo lo que construyo antes de entregarlo, a mano y con pruebas automatizadas.",
    points: [
      "Pruebas funcionales de los flujos completos, también con casos de error",
      "Pruebas automatizadas en back-end, web y móvil",
      "Revisión de la interfaz en computador y celular",
      "Identificación, reproducción y corrección de errores",
    ],
    stack: ["pytest", "Vitest", "Jest"],
  },
  {
    title: "Arquitectura en AWS",
    summary: "Diseño de una arquitectura serverless y privada para una plataforma web.",
    points: [
      "Sitio en S3 con CloudFront e inicio de sesión con Cognito",
      "API Gateway (REST y WebSocket) con funciones Lambda",
      "Flujos con Step Functions y modelos de IA en Bedrock",
      "VPC con subredes, NAT Gateway, VPN a base de datos propia y Secrets Manager",
    ],
    stack: ["Lambda", "API Gateway", "S3", "CloudFront", "Cognito", "Step Functions", "Bedrock", "VPC"],
  },
  {
    title: "Sistemas, redes y seguridad",
    summary: "El entorno donde viven las aplicaciones: servidores, accesos y permisos.",
    points: [
      "Manejo de Linux y conexión a servidores por SSH y PuTTY",
      "Conocimientos de redes y Active Directory",
      "Configuración de Azure y permisos de aplicaciones",
      "Pruebas de APIs con Postman y de seguridad web con Burp Suite",
    ],
    stack: ["Linux", "SSH", "PuTTY", "Active Directory", "Azure", "Postman", "Burp Suite", "GitLab"],
  },
  {
    title: "Infraestructura y despliegue",
    summary: "Cada servicio empaquetado para que corra igual en cualquier máquina.",
    points: [
      "Contenedores y orquestación con Docker Compose y stacks",
      "Registro de actividad y control de estado de los servicios",
      "CI/CD con GitHub Actions: pull requests con checks automáticos y despliegue por ramas",
      "Despliegue de sitios en Vercel",
    ],
    stack: ["Docker", "GitHub Actions", "Linux", "Git", "GitHub", "GitLab", "AWS", "Vercel"],
  },
];

export const SKILLS = [
  { title: "Lenguajes", items: ["Python", "TypeScript", "JavaScript", "Java", "SQL"] },
  { title: "Back-end", items: ["FastAPI", "Node.js", "Django", "RabbitMQ"] },
  { title: "Front-end", items: ["React", "React Native", "Vue", "Tailwind CSS"] },
  { title: "Datos y nube", items: ["Oracle", "PostgreSQL", "MySQL", "AWS", "Azure"] },
  { title: "Sistemas y redes", items: ["Linux", "SSH", "PuTTY", "Active Directory"] },
  { title: "Forma de trabajo", items: ["Scrum", "Clean Architecture", "Buenas prácticas"] },
  { title: "Inteligencia artificial", items: ["Agentes de IA", "Prompts", "Bedrock"] },
  { title: "DevOps", items: ["CI/CD", "GitHub Actions", "Docker", "Git"] },
  { title: "Pruebas y herramientas", items: ["pytest", "Postman", "Burp Suite", "GitLab", "Playwright"] },
];

export const PROJECTS: Project[] = [
  {
    id: "qhub",
    title: "Qhub · turnos en tiempo real",
    category: "Proyecto de grado",
    year: 2026,
    images: ["/projects/qhub-landing.webp", "/projects/qhub-funciones.webp", "/projects/qhub-docs.webp"],
    description:
      "Plataforma para organizar filas de atención en tiempo real. El negocio define sus colas y horarios, las personas sacan turno desde el celular o reservan una franja y todos ven cómo avanza la fila al instante. Incluye plataforma web, app móvil, landing con documentación para desarrolladores y una API propia para integrarla en otros sistemas.",
    highlights: [
      "Fila en vivo con WebSocket y avisos cuando llaman el turno",
      "Cupos calculados por horario y numeración sin turnos repetidos",
      "API key y documentación con probador de endpoints",
      "Métricas, historial y exportación",
    ],
    technologies: ["FastAPI", "Supabase", "RabbitMQ", "WebSocket", "React", "React Native", "TypeScript"],
    links: [
      { label: "Ver Qhub en vivo", href: "https://qhub-landing.vercel.app/" },
      { label: "API en GitHub", href: "https://github.com/MAZP73/Qhub-Api" },
      { label: "Web en GitHub", href: "https://github.com/MAZP73/Qhub_Web" },
      { label: "App móvil en GitHub", href: "https://github.com/MAZP73/Qhub_App" },
    ],
  },
  {
    id: "singulart",
    title: "Sitio web para Singulart Diseño S.A.S",
    category: "Desarrollo web",
    year: 2025,
    images: ["/projects/singulart.webp"],
    description:
      "Desarrollo del sitio web de la empresa: presentación de sus servicios y proyectos, con animaciones y diseño adaptable a cualquier pantalla, publicado en Vercel.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    links: [{ label: "Visitar sitio", href: "https://www.singulartdiseno.com/" }],
  },
  {
    id: "market-front",
    title: "Marketplace de productos ambientales",
    category: "Front-end",
    year: 2025,
    images: ["/projects/market.webp"],
    description:
      "Plataforma tipo marketplace para gestionar y consultar productos, con la lógica de negocio, los datos y la interfaz separados para facilitar el mantenimiento. Se complementa con un microservicio de autenticación en Node.js y Express que maneja registro, inicio de sesión y autorización con JWT.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "JWT", "Supabase"],
    links: [
      { label: "Front-end en GitHub", href: "https://github.com/MAZP73/Marketplace_enviromet" },
      { label: "Autenticación en GitHub", href: "https://github.com/MAZP73/Marketplace_Auth_Service" },
    ],
  },
  {
    id: "asistemi",
    title: "Remodelación web para Asistemi S.A.S",
    category: "Mantenimiento",
    year: 2025,
    images: ["/projects/asistemi.webp"],
    description:
      "Mejoras visuales y reestructuración completa del área de manufactura, una nueva sección de servicios y mejoras de usabilidad.",
    technologies: ["WordPress", "Hosting", "MySQL"],
    links: [{ label: "Visitar sitio", href: "https://asistemi.com.co/" }],
  },
  {
    id: "duzam",
    title: "Remodelación web para Duzam S.A.S",
    category: "Mantenimiento",
    year: 2025,
    images: ["/projects/duzam.webp"],
    description:
      "Mejoras visuales centradas en la sección de proyectos, reorganizada para una presentación más clara, consistente y fácil de usar.",
    technologies: ["WordPress", "Elementor", "Hosting", "MySQL"],
    links: [{ label: "Visitar sitio", href: "https://duzam.com.co/" }],
  },
  {
    id: "carbono-front",
    title: "Calculadora de huella de carbono",
    category: "Front-end y servicio",
    year: 2025,
    images: ["/projects/calculadora.png", "/projects/data.png"],
    description:
      "Interfaz completa en Vue y Tailwind CSS con consumo de APIs REST y exportación de reportes en PDF, y un servicio en FastAPI que recibe los datos, los formatea y consulta el cálculo con autenticación JWT.",
    technologies: ["Vue", "Tailwind CSS", "FastAPI", "Python", "JWT"],
    links: [
      { label: "Front-end en GitHub", href: "https://github.com/ncastellanosort/carbon_footprint_frontend" },
      { label: "Servicio en GitHub", href: "https://github.com/umb-mazp73/carbon_footprint_data" },
    ],
  },
  {
    id: "presupuestos",
    title: "Software de presupuestos · Duzam Ingeniería",
    category: "Freelance",
    year: 2024,
    images: ["/projects/presupuesto.png"],
    description:
      "Corrección de errores en un software de presupuestos hecho en Django y comunicación entre la interfaz y el servidor con JavaScript y AJAX. Por ser software privado no se comparten más detalles; la referencia puede pedirse directamente a la empresa.",
    technologies: ["Python", "Django", "JavaScript", "Bootstrap", "MySQL"],
    links: [{ label: "Sitio de la empresa", href: "https://duzam.com.co/" }],
  },
];
