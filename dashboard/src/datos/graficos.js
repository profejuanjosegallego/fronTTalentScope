// Configuración común de Chart.js. Impórtala en tu widget:  import { css, opciones } from "../datos/graficos.js";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables); // activa todos los tipos de gráfico (barras, líneas, tortas...)

/** Lee un color de tema.css. Ej: css("--serie-1") -> "#2a78d6". Chart.js no entiende var(--...). */
export const css = (variable) => getComputedStyle(document.documentElement).getPropertyValue(variable).trim();

/** Opciones base para que todos los gráficos se vean igual. Pasa lo tuyo en extra. */
export function opciones(extra = {}) {
  Chart.defaults.font.family = css("--fuente") || "system-ui";
  Chart.defaults.color = css("--suave");
  Chart.defaults.borderColor = css("--borde");
  return {
    responsive: true,
    maintainAspectRatio: false, // el alto lo pone el div que envuelve al gráfico
    plugins: { legend: { display: false } },
    ...extra,
  };
}
