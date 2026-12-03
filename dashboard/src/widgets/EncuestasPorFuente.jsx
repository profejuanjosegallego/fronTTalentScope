// HU-126 · Encuestas por fuente · Dilan Echavarria Arboleda (B1)
//
// Qué construir: Python lee Uniandina y Talentia con los lectores del Sprint 1 y cuenta filas y salario mediano por fuente.
// Datos: data/encuestas_fuente.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/encuestas_fuente.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] encuestas_fuente.json con fuente, filas y salario_mediano
//   [ ] Usa leer_encuesta_uniandina y leer_estudio_talentia (no copiar código)
//   [ ] React: barras o torta con las dos fuentes
//
// Pistas:
//   - limpiar_salarios (HU-33) convierte el salario a número
//   - pd.DataFrame([{"fuente": ..., "filas": ..., ...}, ...])
//   - <Doughnut> de react-chartjs-2 sirve para 2 o 3 partes
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-126",
  "titulo": "Encuestas por fuente",
  "autor": "Dilan Echavarria Arboleda",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/encuestas_fuente.json (lo creas tú)",
  "que": "Python lee Uniandina y Talentia con los lectores del Sprint 1 y cuenta filas y salario mediano por fuente."
};

export default function EncuestasPorFuente() {
  // const estado = useDatos("encuestas_fuente");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
