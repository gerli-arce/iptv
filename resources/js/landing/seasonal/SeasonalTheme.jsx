import { seasonalConfig } from "./config";
import ChristmasTheme from "./christmas/ChristmasTheme";

// Temas de temporada disponibles. Se importan de forma estatica a proposito: cargarlos despues haria que la
// portada original apareciera un instante y luego cambiara (salto de layout).
const THEMES = { christmas: ChristmasTheme };

// Envuelve la landing con el tema activo en config.js; apagado, devuelve la pagina original sin cambios.
const SeasonalTheme = ({ children, config = seasonalConfig }) => {
  const Theme = config.enabled ? THEMES[config.theme] : null;
  if (!Theme) return children;
  return <Theme config={config}>{children}</Theme>;
};

export default SeasonalTheme;
