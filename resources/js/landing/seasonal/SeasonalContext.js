import { createContext, useContext } from "react";

// Sin proveedor (pagina de prueba gratis, reproductor...) todo queda apagado.
const OFF = { christmas: false, snow: false, lights: false, decorations: false, animations: false };

export const SeasonalContext = createContext(OFF);

// Lo que cada componente de la landing necesita saber del tema de temporada.
export const useSeasonal = () => useContext(SeasonalContext);
