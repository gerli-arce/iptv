// Temas de temporada de la landing publica (solo la pagina "/", nunca el reproductor ni /app).
// Para apagar la Navidad basta con enabled: false: la landing vuelve a su diseno original.
// Cada bandera apaga una parte del tema sin tocar el resto.
export const seasonalConfig = {
  enabled: true,
  theme: "christmas",
  snow: true, // nieve animada en toda la pagina (canvas)
  lights: true, // guirnalda de luces sobre el menu
  decorations: true, // gorro en el logo, ramas, adornos de secciones
  animations: true, // parpadeo de luces, balanceo de adornos, linterna
};

// Textos del tema. Solo cambia la presentacion: precios, planes y CTAs siguen saliendo de data/constants.js.
export const CHRISTMAS_COPY = {
  kicker: "Especial de Navidad · TV por internet",
  titleMain: "Fastnet Player",
  titleAccent: "TV",
  footerMessage: "Fastnet Player te desea una Feliz Navidad y un próspero Año Nuevo",
};

// Recursos graficos opcionales del tema (en public/landing/christmas/). Con null se usa la version vectorial
// incluida en el codigo. Escribe aqui el nombre del archivo cuando tengas la ilustracion profesional.
const asset = (file) => (file ? `/landing/christmas/${file}` : null);

export const CHRISTMAS_ASSETS = {
  // Pantalla del televisor: por defecto la interfaz real de la app (public/landing/tv2.png).
  tvScreen: "/landing/tv2.png",
  // Ilustracion de Papa Noel con palomitas, PNG/WebP con transparencia (~900px de ancho).
  santa: asset(null),
};
