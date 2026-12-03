// HU-140 · Comando todo del pipeline · Andrey (D3)
//
// Qué construir: python -m talentscope.pipeline todo corre scraping, excel, reporte y dashboard en orden.
// Datos: —
// Python: src/talentscope/pipeline.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] Si una etapa falla, se registra con log.error y las demás siguen
//   [ ] Al final imprime un resumen: etapa → ok / falló
//   [ ] Termina con código 1 si algo falló (sys.exit)
//
// Pistas:
//   - Recorre ETAPAS con un for y un try/except
//   - Guarda los resultados en un diccionario
//   - Es la HU-88 del backlog: ahora incluye la etapa dashboard
//
// Archivos que editas: src/talentscope/pipeline.py
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.

export const meta = {
  "hu": "HU-140",
  "titulo": "Comando todo del pipeline",
  "autor": "Andrey",
  "estado": "por hacer",
  "squad": "D",
  "datos": "—",
  "que": "python -m talentscope.pipeline todo corre scraping, excel, reporte y dashboard en orden."
};
