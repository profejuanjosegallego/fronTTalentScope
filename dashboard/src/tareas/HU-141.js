// HU-141 · Estados de carga y de error · Camilo Valencia (D4)
//
// Qué construir: Que todos los widgets se vean bien mientras cargan y den una instrucción clara cuando falta un JSON.
// Datos: —
//
// Criterios de aceptación:
//   [ ] Cargando muestra un esqueleto gris animado (no solo texto)
//   [ ] ErrorDatos dice qué comando correr: python -m talentscope.pipeline dashboard
//   [ ] Respeta prefers-reduced-motion
//
// Pistas:
//   - Un div con animation de opacidad en estilos.css
//   - Ya lo usan todos los widgets: no tienes que tocar otros archivos
//   - Prueba borrando un JSON de public/data/
//
// Archivos que editas: dashboard/src/componentes/Estado.jsx
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.

export const meta = {
  "hu": "HU-141",
  "titulo": "Estados de carga y de error",
  "autor": "Camilo Valencia",
  "estado": "por hacer",
  "squad": "D",
  "datos": "—",
  "que": "Que todos los widgets se vean bien mientras cargan y den una instrucción clara cuando falta un JSON."
};
