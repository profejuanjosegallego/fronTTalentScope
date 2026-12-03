// HU-134 · Salario por rol y experiencia · Ludis Morales (C3)
//
// Qué construir: Una tabla rol × experiencia donde el color de cada celda muestra qué tan alto es el salario (mapa de calor).
// Datos: data/rol_experiencia.json
//
// Criterios de aceptación:
//   [ ] Filas: roles. Columnas: 0-1, 2-4 y 5+ años
//   [ ] Valores en millones; vacío se muestra como “—”
//   [ ] Más oscuro = salario más alto
//
// Pistas:
//   - Busca el máximo para calcular la intensidad: v / max
//   - background: `rgba(15, 118, 110, ${intensidad})`
//   - Es tu HU-51 del Sprint 1, ahora visible
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-134",
  "titulo": "Salario por rol y experiencia",
  "autor": "Ludis Morales",
  "estado": "por hacer",
  "squad": "C",
  "datos": "data/rol_experiencia.json",
  "que": "Una tabla rol × experiencia donde el color de cada celda muestra qué tan alto es el salario (mapa de calor)."
};

export default function CalorExperiencia() {
  // const estado = useDatos("rol_experiencia");
  return (
    <Tarjeta meta={meta} ancho>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
