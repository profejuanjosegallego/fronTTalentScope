// HU-142 · Publicar el dashboard en GitHub Pages · Alejandro Montoya (D5)
//
// Qué construir: Cada push a main publica el dashboard en una dirección web que el cliente puede abrir.
// Datos: —
//
// Criterios de aceptación:
//   [ ] Workflow que corre el pipeline dashboard, npm ci y npm run build
//   [ ] Publica dashboard/dist con actions/deploy-pages
//   [ ] El README tiene el enlace público
//
// Pistas:
//   - vite.config.js ya tiene base: "./"
//   - actions/setup-python y actions/setup-node en el mismo job
//   - Settings → Pages → Source: GitHub Actions
//
// Archivos que editas: .github/workflows/dashboard.yml
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.

export const meta = {
  "hu": "HU-142",
  "titulo": "Publicar el dashboard en GitHub Pages",
  "autor": "Alejandro Montoya",
  "estado": "por hacer",
  "squad": "D",
  "datos": "—",
  "que": "Cada push a main publica el dashboard en una dirección web que el cliente puede abrir."
};
