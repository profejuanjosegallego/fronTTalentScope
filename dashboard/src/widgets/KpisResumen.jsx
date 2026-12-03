// EJEMPLO TERMINADO (docente). Úsalo como modelo: useDatos + ConDatos + Tarjeta.
import { useDatos } from "../datos/useDatos.js";
import { formatoCOP, porcentaje } from "../datos/formato.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta } from "../componentes/base.jsx";

export const meta = {
  hu: "Ejemplo", titulo: "Indicadores de la semana", autor: "Docente", estado: "listo",
  squad: "-", datos: "data/resumen.json",
};

export default function KpisResumen() {
  const estado = useDatos("resumen");
  return (
    <Tarjeta meta={meta} ancho>
      <ConDatos estado={estado}>
        {(r) => (
          <div className="kpis divididos">
            <Kpi texto="Ofertas analizadas" valor={r.ofertas} />
            <Kpi texto="Skill más pedida" valor={r.skill_top} />
            <Kpi texto="Ofertas remotas" valor={porcentaje(r.pct_remoto)} />
            <Kpi texto="Salario mediano" valor={formatoCOP(r.salario_mediano)} />
            <Kpi texto="Egresados" valor={r.egresados} />
          </div>
        )}
      </ConDatos>
    </Tarjeta>
  );
}

function Kpi({ texto, valor }) {
  return (
    <div className="kpi">
      <span>{texto}</span>
      <b>{valor}</b>
    </div>
  );
}
