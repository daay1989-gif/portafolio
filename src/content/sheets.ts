import type { Locale } from "@/i18n/config";
import geometry from "./showcase-geometry.json";

// Mis trabajos: cada uno es una placa en la pared 3D (src/lib/site-builder.ts) y al hacer clic
// se abre su demo (ProjectDialog).
//
// Un trabajo puede ser:
// - De datos (`table`): qué hago y con qué. Ideal para proyectos sin pantalla propia (p. ej. una
//   API REST): la placa lleva el título y la lista, y la demo muestra la tabla y el stack.
// - Visual (`pages`): el sitio en celular y escritorio con capturas de página completa en
//   /public/prototypes/<slug>/ (desktop.jpg a 1280 px y mobile.jpg a 390 px de ancho). Si la página
//   tiene `liveUrl`, también se puede ver en vivo (iframe). Puede combinar `pages` y `table`.
//
// showcase-geometry.json lo genera scripts/capture-showcase.mjs: alto de cada página y dónde empieza
// cada sección en escritorio y en celular. Sirve para sincronizar el scroll sección a sección y para
// ubicar las anotaciones (`section` = índice de la sección en esa lista). Solo aplica a `pages`.
//
// Los sitios hechos para negocios reales que no autorizaron mostrar su marca van ANONIMIZADOS (sin
// nombre, logo, fotos ni contacto del negocio) y sin enlace. Con el nombre real hace falta su permiso
// por escrito: este repo es público y el historial no se borra.

type Text = Record<Locale, string>;

type GeometryViewport = {
  height: number;
  width: number;
  sections: number[];
  pins: [number, number][];
};

export type PageGeometry = {
  desktop: GeometryViewport;
  mobile: GeometryViewport;
};

// Cada slug corresponde a una entrada de showcase-geometry.json y a una carpeta en /public/prototypes.
export type PageSlug = string;

export type SheetNote = {
  section: number;
  title: Text;
  text: Text;
};

export type SheetPage = {
  slug: PageSlug;
  // Solo hace falta si la hoja tiene más de una variante.
  label?: Text;
  // Sin tipografías = sitio que no diseñé yo (p. ej. el de la empresa donde trabajo): la demo no
  // muestra la ficha de diseño (tipografías y paleta).
  fonts?: [string, string];
  // Fondo, texto, acento, acento 2 (el fondo y el texto se usan mientras carga la captura).
  palette: [string, string, string, string];
  liveUrl?: string;
  // Título de las anotaciones (por defecto, "Decisiones de diseño").
  notesTitle?: Text;
  notes: SheetNote[];
};

export type SheetRow = {
  area: Text;
  detail: Text;
  tools: string;
};

export type Sheet = {
  id: string;
  // Nombre corto de la pestaña.
  tab: Text;
  title: Text;
  // Tipo de proyecto (va sobre el título de la hoja y en el índice).
  kind: Text;
  // Rol y período, si aplica.
  meta?: Text;
  // Resumen bajo el título de la hoja.
  summary: Text;
  // Aclaración sobre la vista previa (p. ej. que es el sitio de la empresa donde trabajo).
  preview?: Text;
  // Color de la pestaña.
  color: string;
  // Sitio publicado.
  url?: string;
  stack: string[];
  pages?: SheetPage[];
  table?: { columns: [Text, Text, Text]; rows: SheetRow[] };
};

export const pageGeometry = geometry as Record<string, PageGeometry>;

// thumb.jpg: el primer pantallazo de desktop.jpg (1280×800) a 960×600, para la placa 3D.
export const pageImages = (slug: PageSlug) => ({
  desktop: `/prototypes/${slug}/desktop.jpg`,
  mobile: `/prototypes/${slug}/mobile.jpg`,
  thumb: `/prototypes/${slug}/thumb.jpg`,
});

export const sheets: Sheet[] = [
  {
    id: "api-tienda",
    tab: { es: "API Tienda", en: "Store API" },
    title: { es: "API Tienda", en: "Store API" },
    kind: { es: "Backend · API REST", en: "Backend · REST API" },
    meta: {
      es: "Proyecto personal · Node.js, Express y PostgreSQL",
      en: "Personal project · Node.js, Express & PostgreSQL",
    },
    summary: {
      es: "API REST para administrar los productos de una tienda: CRUD completo, búsqueda, filtros, paginación, validaciones, documentación interactiva y pruebas automatizadas.",
      en: "REST API to manage a store's products: full CRUD, search, filters, pagination, validation, interactive documentation and automated tests.",
    },
    color: "#3c873a",
    url: "https://github.com/daay1989-gif/api-tienda",
    stack: ["Node.js", "Express", "PostgreSQL", "JavaScript", "Swagger", "Vitest"],
    table: {
      columns: [
        { es: "Área", en: "Area" },
        { es: "Qué hice", en: "What I built" },
        { es: "Con qué", en: "With" },
      ],
      rows: [
        {
          area: { es: "API REST", en: "REST API" },
          detail: {
            es: "Diseñé e implementé una API REST para gestionar productos con operaciones CRUD completas.",
            en: "Designed and built a REST API to manage products with full CRUD operations.",
          },
          tools: "Node.js · Express",
        },
        {
          area: { es: "Base de datos", en: "Database" },
          detail: {
            es: "Modelé la tabla de productos y conecté PostgreSQL para almacenar nombre, precio y stock.",
            en: "Modeled the products table and connected PostgreSQL to store name, price and stock.",
          },
          tools: "PostgreSQL · pg",
        },
        {
          area: { es: "Búsqueda y filtros", en: "Search & filters" },
          detail: {
            es: "Búsqueda por nombre, filtros por rango de precio y disponibilidad de stock, ordenamiento y paginación.",
            en: "Search by name, filter by price range and stock availability, sorting and pagination.",
          },
          tools: "Express · SQL",
        },
        {
          area: { es: "Validación y errores", en: "Validation & errors" },
          detail: {
            es: "Validación de datos e identificadores, con manejo centralizado de errores y respuestas claras.",
            en: "Input and ID validation, with centralized error handling and clear responses.",
          },
          tools: "Middlewares · Express",
        },
        {
          area: { es: "Documentación", en: "Documentation" },
          detail: {
            es: "Documentación interactiva de los endpoints con Swagger / OpenAPI.",
            en: "Interactive endpoint documentation with Swagger / OpenAPI.",
          },
          tools: "Swagger · OpenAPI",
        },
        {
          area: { es: "Pruebas", en: "Tests" },
          detail: {
            es: "41 pruebas automatizadas cubriendo los endpoints y los casos de error.",
            en: "41 automated tests covering the endpoints and error cases.",
          },
          tools: "Vitest · Supertest",
        },
      ],
    },
  },
];
