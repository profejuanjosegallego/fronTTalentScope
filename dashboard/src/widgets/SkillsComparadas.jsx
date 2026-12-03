// HU-130 · Skills: lo que piden vs lo que usan · Henry Alejandro Gómez Pitalúa (B5)
//
// Qué construir: Compara el % de ofertas que piden cada skill con el % de encuestados que la usan.
// Datos: data/skills_comparadas.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/skills_comparadas.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] skills_comparadas.json con skill, pct_ofertas y pct_encuestas (top 10)
//   [ ] Skills unificadas con el catálogo (HU-34)
//   [ ] Barras agrupadas: dos colores por skill y leyenda
//
// Pistas:
//   - normalizar_skills(texto, cargar_catalogo_skills())
//   - str.split("|").explode().value_counts(normalize=True) * 100
//   - Dos objetos en datasets dan barras agrupadas; activa plugins.legend
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-130",
  "titulo": "Skills: lo que piden vs lo que usan",
  "autor": "Henry Alejandro Gómez Pitalúa",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/skills_comparadas.json (lo creas tú)",
  "que": "Compara el % de ofertas que piden cada skill con el % de encuestados que la usan."
};

export default function SkillsComparadas() {
  // const estado = useDatos("skills_comparadas");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
