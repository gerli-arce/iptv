import { SeasonalContext } from "../SeasonalContext";
import ChristmasSnow from "./ChristmasSnow";
import { GiftDefs } from "./ChristmasDecorations";
import "./christmas.css";

// Activa el tema navideno para todo lo que envuelve: comparte las banderas por contexto,
// agrega la clase .xmas (todos los estilos del tema cuelgan de ella) y monta la nieve.
const ChristmasTheme = ({ config, children }) => {
  const value = {
    christmas: true,
    snow: Boolean(config.snow),
    lights: Boolean(config.lights),
    decorations: Boolean(config.decorations),
    animations: Boolean(config.animations),
  };

  return (
    <SeasonalContext.Provider value={value}>
      <div className={`xmas contents${value.animations ? "" : " xmas-static"}`}>
        {value.decorations && <GiftDefs />}
        {children}
        {value.snow && <ChristmasSnow animated={value.animations} />}
      </div>
    </SeasonalContext.Provider>
  );
};

export default ChristmasTheme;
