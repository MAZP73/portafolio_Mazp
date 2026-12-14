# MAZP · Portafolio

Portafolio de **Miguel Angel Zambrano Peña**, Ingeniero de Software en Bogotá, Colombia.

**En línea:** [portafolio-mazp.vercel.app](https://portafolio-mazp.vercel.app)

![Vista previa del portafolio](docs/vista-previa.webp)

## Qué tiene

- Ilustración pixel art animada por capas e interactiva.
- Habilidades en una terminal que se escribe sola.
- Experiencia por áreas con recorrido horizontal en escritorio.
- Diagrama animado de Clean Architecture, Scrum y CI/CD.
- Proyectos con galería de imágenes y enlaces.
- Formulario de contacto, WhatsApp y CV descargable.
- Tema claro, oscuro o del sistema (oscuro por defecto).
- Diseño responsive, página 404 y respeto por `prefers-reduced-motion`.

## Tecnologías

React 19 · TypeScript · Vite 7 · Tailwind CSS 3 · GSAP (ScrollTrigger) · Lenis

El formulario de contacto usa [FormSubmit](https://formsubmit.co), así que el sitio no necesita back-end.

## Cómo ejecutarlo

Requiere Node.js 20.19 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run lint      # revisión del código
npm run build     # compila en dist/
npm run preview   # sirve la versión compilada
```

## Estructura

```
src/
├── pages/          Páginas: inicio y 404
├── components/
│   ├── sections/   Secciones de la página de inicio
│   ├── layout/     Navegación, pie, fondo y precarga
│   └── ui/         Piezas reutilizables
├── data/           Contenido y configuración (sin lógica de interfaz)
├── hooks/          Lógica de React compartida
├── services/       Comunicación con servicios externos
├── lib/            Utilidades de animación y scroll
└── types/          Tipos compartidos
```

### Criterios de organización

Es un sitio estático, así que aplica la separación de responsabilidades sin capas que no necesita:

- **El contenido no vive en los componentes.** Textos, proyectos y datos de los diagramas están en `src/data/`.
- **Los servicios externos están aislados.** Cambiar el proveedor del formulario solo toca `src/services/contact.ts`.
- **La lógica repetida está en hooks**, como detectar si una sección está en pantalla (`useInView`).
- **Las dependencias van en una dirección:** páginas → componentes → hooks, servicios y datos → tipos.

## Cómo editar el contenido

| Qué cambiar | Dónde |
| --- | --- |
| Perfil, experiencia, habilidades y proyectos | `src/data/content.ts` |
| Diagrama de arquitectura, Scrum y CI/CD | `src/data/method.ts` |
| Zonas y animaciones de la ilustración | `src/data/scene.ts` |
| Imágenes | `public/` |
| Hoja de vida | `cv/cv.html` |

Para actualizar el PDF de la hoja de vida, abre `cv/cv.html` en el navegador, usa **Imprimir → Guardar como PDF** y reemplaza `public/CV_Miguel_Zambrano.pdf`.

## Despliegue

El sitio es estático: `npm run build` genera `dist/`, incluido `404.html` para las rutas que no existen.

## Contacto

[GitHub](https://github.com/MAZP73) · zamiguelangel.zam@gmail.com
