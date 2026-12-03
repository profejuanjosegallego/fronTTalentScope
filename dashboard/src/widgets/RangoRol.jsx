// HU-129 · Rango salarial por rol · Wbeimar Andrés Villa Serna (B4)
//
// Qué construir: Eliges un rol y ves cuánto gana el 25 % más bajo, la mitad y el 25 % más alto.
// Datos: data/salarios_por_rol.json
//
// Criterios de aceptación:
//   [ ] Lista desplegable con los roles
//   [ ] Tres valores: p25, mediana y p75, en millones
//   [ ] Una barra visual del p25 al p75 con la mediana marcada
//
// Pistas:
//   - El JSON trae rol, mediana, p25 y p75
//   - Para la barra: un div con left y width en % del salario máximo
//   - Usa la función millones de formato.js
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-129",
  "titulo": "Rango salarial por rol",
  "autor": "Wbeimar Andrés Villa Serna",
  "estado": "por hacer",
  "squad": "B",
  "datos": "data/salarios_por_rol.json",
  "que": "Eliges un rol y ves cuánto gana el 25 % más bajo, la mitad y el 25 % más alto."
};

export default function RangoRol() {
  // const estado = useDatos("salarios_por_rol");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
