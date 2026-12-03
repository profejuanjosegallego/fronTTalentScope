// HU-127 · Salario por ciudad · Jeisson Andres (B2)
//
// Qué construir: Python calcula la mediana del salario de las encuestas por ciudad y React la muestra en barras.
// Datos: data/salario_ciudad.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/salario_ciudad.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] salario_ciudad.json con ciudad, mediana y encuestas
//   [ ] Ciudades normalizadas con normalizar_ciudad (BUG-01)
//   [ ] Eje en millones con la función millones de formato.js
//
// Pistas:
//   - encuestas.groupby("ciudad")["salario_mensual_cop"].agg(mediana="median", encuestas="size")
//   - Ordena de mayor a menor mediana
//   - options.scales.y.ticks.callback = (v) => millones(v)
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-127",
  "titulo": "Salario por ciudad",
  "autor": "Jeisson Andres",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/salario_ciudad.json (lo creas tú)",
  "que": "Python calcula la mediana del salario de las encuestas por ciudad y React la muestra en barras."
};

export default function SalarioCiudad() {
  // const estado = useDatos("salario_ciudad");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
