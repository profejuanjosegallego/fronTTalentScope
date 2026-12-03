// HU-128 · Ofertas por ciudad · Steven Londoño Rios (B3)
//
// Qué construir: Cuenta en React cuántas ofertas hay en cada ciudad y lo muestra en barras horizontales.
// Datos: data/ofertas.json
//
// Criterios de aceptación:
//   [ ] El conteo se hace en el front a partir de ofertas.json
//   [ ] Barras ordenadas de mayor a menor
//   [ ] El tooltip dice “N ofertas”
//
// Pistas:
//   - Un objeto contador: conteo[o.ciudad] = (conteo[o.ciudad] || 0) + 1
//   - Object.entries(conteo).map(([ciudad, n]) => ({ ciudad, n }))
//   - indexAxis: "y" pone las barras horizontales
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-128",
  "titulo": "Ofertas por ciudad",
  "autor": "Steven Londoño Rios",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/ofertas.json",
  "que": "Cuenta en React cuántas ofertas hay en cada ciudad y lo muestra en barras horizontales."
};

export default function CiudadesOfertas() {
  // const estado = useDatos("ofertas");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
