// HU-122 · Detalle de una oferta · Juan David (A3)
//
// Qué construir: Eliges una oferta de una lista y ves su ficha: empresa, salario y skills como etiquetas.
// Datos: data/ofertas.json
//
// Criterios de aceptación:
//   [ ] Una lista desplegable con los títulos
//   [ ] Las skills (separadas por |) se ven como etiquetas redondeadas
//   [ ] Salario en pesos con formatoCOP, o “A convenir” si no tiene
//
// Pistas:
//   - oferta.skills.split("|").map(s => <span className="etiqueta">{s}</span>)
//   - import { formatoCOP } from "../datos/formato.js"
//   - Usa id_oferta como valor de cada <option>
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-122",
  "titulo": "Detalle de una oferta",
  "autor": "Juan David",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/ofertas.json",
  "que": "Eliges una oferta de una lista y ves su ficha: empresa, salario y skills como etiquetas."
};

export default function DetalleOferta() {
  // const estado = useDatos("ofertas");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
