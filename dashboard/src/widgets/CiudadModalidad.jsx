// HU-135 · Ciudad y modalidad · Cristian Márquez (C4)
//
// Qué construir: Barras apiladas: cada ciudad dividida en presencial, híbrido y remoto.
// Datos: data/ciudad_modalidad.json
//
// Criterios de aceptación:
//   [ ] Quita la fila Total antes de graficar
//   [ ] Una barra por ciudad con 3 segmentos de colores
//   [ ] Leyenda con las modalidades
//
// Pistas:
//   - datos.filter(f => f.ciudad !== "Total")
//   - options.scales: { x: { stacked: true }, y: { stacked: true } }
//   - Colores con css("--serie-1"), css("--serie-2") y css("--serie-3")
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-135",
  "titulo": "Ciudad y modalidad",
  "autor": "Cristian Márquez",
  "estado": "por hacer",
  "squad": "C",
  "datos": "data/ciudad_modalidad.json",
  "que": "Barras apiladas: cada ciudad dividida en presencial, híbrido y remoto."
};

export default function CiudadModalidad() {
  // const estado = useDatos("ciudad_modalidad");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
