// HU-125 · Estado del último scraping · Fannerys Guardia Cuesta (A6)
//
// Qué construir: Python lee data/processed/ofertas_crudas.csv y React muestra cuándo corrió y cuántas ofertas trajo.
// Datos: data/ultima_corrida.json (lo creas tú)
// Python: src/talentscope/dashboard/datos/ultima_corrida.py  (función exportar() que devuelve {nombre: DataFrame})
//
// Criterios de aceptación:
//   [ ] ultima_corrida.json con fecha, ofertas, con_skills y ciudades
//   [ ] Si el CSV no existe, el JSON dice {"existe": false} y no falla
//   [ ] React muestra 3 tarjetas pequeñas y un aviso si no hay corrida
//
// Pistas:
//   - La fecha: datetime.fromtimestamp(ruta.stat().st_mtime)
//   - Usa DATA_PROCESSED de config.py
//   - Las tarjetas pueden usar la clase kpi del ejemplo KpisResumen
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-125",
  "titulo": "Estado del último scraping",
  "autor": "Fannerys Guardia Cuesta",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/ultima_corrida.json (lo creas tú)",
  "que": "Python lee data/processed/ofertas_crudas.csv y React muestra cuándo corrió y cuántas ofertas trajo."
};

export default function EstadoScraping() {
  // const estado = useDatos("ultima_corrida");
  return (
    <Tarjeta meta={meta}>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
