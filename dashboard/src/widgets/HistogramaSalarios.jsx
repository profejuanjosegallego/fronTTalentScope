// HU-123 · ¿Cuánto ofrecen las empresas? · Alejandro Meneses Garcia (A4)
//
// Qué construir: Python cuenta las ofertas reales del scraping por rango de salario (con tu parsear_salario de HU-13) y React lo muestra en barras.
// Datos: data/rangos_salario.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/rangos_salario.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] rangos_salario.json con columnas rango y ofertas
//   [ ] Rangos: menos de 4 M, 4–6 M, 6–8 M, 8–10 M, más de 10 M (salario medio en COP)
//   [ ] Gráfico de barras con Chart.js (Bar de react-chartjs-2) y título claro
//
// Pistas:
//   - Lee data/processed/ofertas_crudas.csv; si no existe, usa data/sample/ofertas_sample.csv
//   - Salario medio = (mínimo + máximo) / 2, solo COP; pd.cut(..., bins=[0, 4e6, 6e6, 8e6, 10e6, float("inf")])
//   - Copia la estructura de TopSkills.jsx (Bar de react-chartjs-2)
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-123",
  "titulo": "¿Cuánto ofrecen las empresas?",
  "autor": "Alejandro Meneses Garcia",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/rangos_salario.json (lo creas tú)",
  "que": "Python cuenta las ofertas reales del scraping por rango de salario (con tu parsear_salario de HU-13) y React lo muestra en barras."
};

export default function HistogramaSalarios() {
  // const estado = useDatos("rangos_salario");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
