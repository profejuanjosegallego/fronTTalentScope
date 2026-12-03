// HU-132 · Contrato de datos del dashboard · María Fernanda Hernández (C1)
//
// Qué construir: Documentar qué trae cada JSON y escribir un test que avise si alguien cambia una columna.
// Datos: todos los JSON de data/
// Python: docs/CONTRATO_DASHBOARD.md y tests/test_dashboard.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] Un apartado por JSON: columnas, tipo y ejemplo
//   [ ] test_dashboard.py corre exportar_todo en tmp_path y revisa columnas
//   [ ] Revisa los PR del squad C contra el contrato
//
// Pistas:
//   - exportar_todo(carpeta=tmp_path) ya acepta la carpeta
//   - json.loads((tmp_path / "top_skills.json").read_text())
//   - Como Scrum Master, este es el documento que se negocia en el refinamiento
//
// Archivos que editas: docs/CONTRATO_DASHBOARD.md y tests/test_dashboard.py
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.

export const meta = {
  "hu": "HU-132",
  "titulo": "Contrato de datos del dashboard",
  "autor": "María Fernanda Hernández",
  "estado": "por hacer",
  "squad": "C",
  "datos": "todos los JSON de data/",
  "que": "Documentar qué trae cada JSON y escribir un test que avise si alguien cambia una columna."
};
