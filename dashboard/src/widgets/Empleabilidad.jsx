// HU-136 · Empleabilidad por programa · Angie Meneses (C5)
//
// Qué construir: Barras de 0 a 100 % con la tasa de empleabilidad de cada programa.
// Datos: data/empleabilidad.json
//
// Criterios de aceptación:
//   [ ] Barras horizontales con dominio de 0 a 100
//   [ ] Tooltip con egresados, empleados y salario mediano
//   [ ] Ordenado de mayor a menor tasa
//
// Pistas:
//   - indexAxis: "y" y options.scales.x.max = 100
//   - El JSON ya viene ordenado (HU-53)
//   - Es tu HU-53 del Sprint 1, ahora visible
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-136",
  "titulo": "Empleabilidad por programa",
  "autor": "Angie Meneses",
  "estado": "por hacer",
  "squad": "C",
  "datos": "data/empleabilidad.json",
  "que": "Barras de 0 a 100 % con la tasa de empleabilidad de cada programa."
};

export default function Empleabilidad() {
  // const estado = useDatos("empleabilidad");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
