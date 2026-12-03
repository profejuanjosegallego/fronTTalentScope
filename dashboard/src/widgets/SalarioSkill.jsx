// HU-137 · Las skills que mejor pagan · David Henao Moncada (C6)
//
// Qué construir: Barras con el salario mediano de las ofertas que piden cada skill.
// Datos: data/salario_por_skill.json
//
// Criterios de aceptación:
//   [ ] Top 10 skills por salario
//   [ ] Valores en millones
//   [ ] Tooltip con cuántas ofertas tienen esa skill
//
// Pistas:
//   - datos.slice(0, 10)
//   - El JSON trae skill, salario_mediano y ofertas
//   - Es tu HU-54 del Sprint 1, ahora visible
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-137",
  "titulo": "Las skills que mejor pagan",
  "autor": "David Henao Moncada",
  "estado": "por hacer",
  "squad": "C",
  "datos": "data/salario_por_skill.json",
  "que": "Barras con el salario mediano de las ofertas que piden cada skill."
};

export default function SalarioSkill() {
  // const estado = useDatos("salario_por_skill");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
