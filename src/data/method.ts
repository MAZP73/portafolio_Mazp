export const CLEAN_ARCHITECTURE_URL = "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html";

/* El orden es el de recorrido; "size" es el diámetro dentro del diagrama. */
export const LAYERS = [
  { name: "api", detail: "Recibe las peticiones", size: 214 },
  { name: "application", detail: "Casos de uso y servicios", size: 146 },
  { name: "domain", detail: "Reglas del negocio, sin depender de nada", size: 78 },
  { name: "infrastructure", detail: "Base de datos, colas y servicios externos", size: 284 },
];

export const PRACTICES = [
  "Cada archivo y cada capa con una sola responsabilidad",
  "Nombres claros y la misma estructura en todos los servicios",
  "Inyección de dependencias para cambiar piezas sin romper el resto",
  "Documentación junto al código y commits descriptivos",
];

export const SCRUM_STEPS = ["Backlog", "Sprint", "Desarrollo", "Pruebas", "Entrega"];
export const PIPELINE_STEPS = ["Commit", "Pull request", "Checks", "Desarrollo", "Producción"];
