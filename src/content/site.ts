export const siteConfig = {
  name: "Diego Aceituno",
  initials: "DA",
  // Usuario de la marca (~/handle). En el header se muestra la parte antes del guion en pantallas chicas.
  handle: "diego-aceituno",
  // Prompt de terminal: usuario@host (presentación y contacto).
  prompt: { user: "diego", host: "dev" },
  // En GitHub Actions lo define el workflow de deploy con la URL de Pages (o el dominio propio).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "daay1989@gmail.com",
  // Ruta en /public. Vacío = se muestran las iniciales.
  photo: "/foto.jpg",
  links: {
    github: "https://github.com/daay1989-gif",
    linkedin: "https://www.linkedin.com/in/diego-aceituno-ya%C3%B1ez-5856032a5",
    // Código de este sitio (pie de página).
    repo: "https://github.com/daay1989-gif/portafolio",
  },
  // Ciudad que aparece junto al reloj en la presentación (por idioma).
  location: { es: "Santiago, Chile", en: "Santiago, Chile" },
  // Versión corta para la imagen Open Graph.
  locationShort: "SANTIAGO, CL",
  // Zona horaria para el reloj junto a la foto.
  timeZone: "America/Santiago",
};
