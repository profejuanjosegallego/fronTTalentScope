// HU-143 · Hallazgos en texto · Por asignar (D6)
//
// Qué construir: Cinco frases que explican los datos sin leer gráficos, por ejemplo: “La skill más pedida es Git: aparece en el 42,5 % de las ofertas”.
// Datos: data/hallazgos.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/hallazgos.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] hallazgos.json es una lista de 5 frases armadas con f-strings
//   [ ] Los números salen de los indicadores, no escritos a mano
//   [ ] React las muestra como lista en la página Resumen
//
// Pistas:
//   - Reutiliza top_skills, porcentaje_remoto y empleabilidad_por_programa
//   - f"La skill más pedida es {s}: aparece en el {p} % de las ofertas"
//   - Se asigna en el refinamiento del 26 nov
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-143",
  "titulo": "Hallazgos en texto",
  "autor": "Por asignar",
  "estado": "por hacer",
  "squad": "D",
  "datos": "data/hallazgos.json (lo creas tú)",
  "que": "Cinco frases que explican los datos sin leer gráficos, por ejemplo: “La skill más pedida es Git: aparece en el 42,5 % de las ofertas”."
};

export default function Hallazgos() {
  // const estado = useDatos("hallazgos");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
