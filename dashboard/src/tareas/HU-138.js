// HU-138 · Tema claro y oscuro · Johan Bustamante (D1)
//
// Qué construir: Un botón en el menú que cambia todo el dashboard a modo oscuro y lo recuerda al volver.
// Datos: —
//
// Criterios de aceptación:
//   [ ] tema.css define [data-tema="oscuro"] con las mismas variables
//   [ ] El botón guarda la elección en localStorage
//   [ ] Todos los textos se leen bien en los dos modos
//
// Pistas:
//   - document.documentElement.dataset.tema = "oscuro"
//   - Lee localStorage en un useEffect al cargar
//   - Los gráficos leen colores con css("--..."): ponles key={tema} para que se redibujen
//
// Archivos que editas: dashboard/src/tema.css y dashboard/src/componentes/TemaToggle.jsx
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.

export const meta = {
  "hu": "HU-138",
  "titulo": "Tema claro y oscuro",
  "autor": "Johan Bustamante",
  "estado": "por hacer",
  "squad": "D",
  "datos": "—",
  "que": "Un botón en el menú que cambia todo el dashboard a modo oscuro y lo recuerda al volver."
};
