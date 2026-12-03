// HU-133 · Skills por rol · Cristian (C2)
//
// Qué construir: Eliges un rol y ves sus 5 skills más pedidas.
// Datos: data/skills_por_rol.json
//
// Criterios de aceptación:
//   [ ] Lista desplegable con los roles
//   [ ] Barras con las 5 skills de ese rol
//   [ ] El título dice el rol elegido
//
// Pistas:
//   - El JSON trae rol, skill y ofertas
//   - datos.filter(f => f.rol === rol)
//   - react-chartjs-2 redibuja solo al cambiar el estado
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-133",
  "titulo": "Skills por rol",
  "autor": "Cristian",
  "estado": "por hacer",
  "squad": "C",
  "datos": "data/skills_por_rol.json",
  "que": "Eliges un rol y ves sus 5 skills más pedidas."
};

export default function SkillsPorRol() {
  // const estado = useDatos("skills_por_rol");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
