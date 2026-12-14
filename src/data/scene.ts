/* La ilustración de 769x982 animada por capas: manos, lluvia, luz del monitor y zonas clicables. */
export const W = 769;
export const H = 982;
export const WINDOW_LEFT = "197,78 362,66 362,350 197,346";
export const WINDOW_RIGHT = "383,56 610,42 610,380 383,356";
export const HAND_BACK = "505,668 522,655 560,658 586,680 582,702 566,700 540,692 516,698 504,690";
export const HAND_FRONT = "420,742 440,731 478,732 508,756 505,778 488,780 462,764 436,772 420,766";

export const DROPS = Array.from({ length: 70 }, (_, i) => ({
  x: 200 + ((i * 97) % 410),
  delay: -((i * 0.137) % 1.1),
  duration: 0.65 + ((i * 7) % 10) / 20,
}));

export const SNIPPETS = [
  "async def scrape(expediente):",
  "    page = await browser.new_page()",
  "    await queue.publish(resultado)",
  "const turno = await qhub.crearTurno(cola)",
  "docker compose up -d --build",
  "git commit -m 'feat: reintentos'",
  "SELECT * FROM solicitudes WHERE estado = 'hecha';",
];

export const BUBBLES = {
  cat: { text: "¡Miau! Ya son las 3 a.m.", x: 16, y: 70 },
  me: { text: "¡Hola! ¿Construimos algo?", x: 52, y: 34 },
  cola: { text: "Combustible para programar", x: 46, y: 68 },
};

