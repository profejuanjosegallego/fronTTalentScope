// HU-121 · Ofertas por modalidad y ciudad · Jean Carlo Chinchajoa (A2)
//
// Qué construir: Dos listas desplegables (ciudad y modalidad) y el número de ofertas que cumplen ambas.
// Datos: data/ofertas.json
//
// Criterios de aceptación:
//   [ ] Las opciones salen de los datos, no escritas a mano
//   [ ] Incluye la opción “Todas” en cada lista
//   [ ] Muestra el número grande y el % del total
//
// Pistas:
//   - [...new Set(ofertas.map(o => o.ciudad))] da las ciudades sin repetir
//   - Dos useState: ciudad y modalidad
//   - Filtra con las dos condiciones a la vez
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-121",
  "titulo": "Ofertas por modalidad y ciudad",
  "autor": "Jean Carlo Chinchajoa",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/ofertas.json",
  "que": "Dos listas desplegables (ciudad y modalidad) y el número de ofertas que cumplen ambas."
};

export default function FiltrosOfertas() {
  // const estado = useDatos("ofertas");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
