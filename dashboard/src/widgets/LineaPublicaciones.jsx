// HU-124 · Publicaciones por fecha · Santiago Villa Porras (A5)
//
// Qué construir: Python convierte la fecha de cada oferta del scraping (con tu parsear_fecha_publicacion de HU-14), cuenta por día y React dibuja la línea.
// Datos: data/ofertas_por_fecha.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/ofertas_por_fecha.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] ofertas_por_fecha.json con columnas fecha y ofertas, ordenado por fecha
//   [ ] Gráfico de línea (Line de react-chartjs-2) con la fecha en el eje X
//   [ ] El tooltip dice “N ofertas el AAAA-MM-DD”
//
// Pistas:
//   - Lee data/processed/ofertas_crudas.csv (columna fecha_texto); la fecha de referencia es la del archivo
//   - fechas.value_counts().sort_index().rename_axis("fecha").reset_index(name="ofertas")
//   - datasets: [{ data, tension: 0.3, fill: true }] suaviza la línea
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-124",
  "titulo": "Publicaciones por fecha",
  "autor": "Santiago Villa Porras",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/ofertas_por_fecha.json (lo creas tú)",
  "que": "Python convierte la fecha de cada oferta del scraping (con tu parsear_fecha_publicacion de HU-14), cuenta por día y React dibuja la línea."
};

export default function LineaPublicaciones() {
  // const estado = useDatos("ofertas_por_fecha");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
