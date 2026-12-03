// HU-131 · Calidad de los datos · Juan Stiven Castañeda Gómez (B6)
//
// Qué construir: Python mide qué tan completos vienen los datos y React lo muestra como semáforo.
// Datos: data/calidad.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/calidad.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] calidad.json con dataset, filas y % de vacíos por columna clave
//   [ ] Datasets: ofertas, encuestas y egresados
//   [ ] Tabla con color: verde < 5 %, amarillo 5–20 %, rojo > 20 %
//
// Pistas:
//   - df[col].isna().mean() * 100
//   - Una fila por dataset y columna
//   - El color puede ir en style={{ background }}
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-131",
  "titulo": "Calidad de los datos",
  "autor": "Juan Stiven Castañeda Gómez",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/calidad.json (lo creas tú)",
  "que": "Python mide qué tan completos vienen los datos y React lo muestra como semáforo."
};

export default function CalidadDatos() {
  // const estado = useDatos("calidad");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
