// EJEMPLO TERMINADO (docente): un gráfico de Chart.js a partir de un JSON. Copia esta estructura.
import { Bar } from "react-chartjs-2";
import { useDatos } from "../datos/useDatos.js";
import { css, opciones } from "../datos/graficos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta } from "../componentes/base.jsx";

export const meta = {
  hu: "Ejemplo", titulo: "Skills más pedidas", autor: "Docente", estado: "listo",
  squad: "-", datos: "data/top_skills.json",
};

export default function TopSkills() {
  const estado = useDatos("top_skills"); // [{ skill, ofertas, pct_ofertas }, ...]
  return (
    <Tarjeta meta={meta}>
      <ConDatos estado={estado}>
        {(top) => (
          <div className="grafico">
            <Bar
              data={{
                labels: top.map((f) => f.skill),
                datasets: [{ data: top.map((f) => f.ofertas), backgroundColor: css("--serie-1"), borderRadius: 4 }],
              }}
              options={opciones({
                indexAxis: "y", // barras horizontales
                plugins: {
                  legend: { display: false },
                  tooltip: { callbacks: { label: (c) => `${c.raw} ofertas (${top[c.dataIndex].pct_ofertas} %)` } },
                },
              })}
            />
          </div>
        )}
      </ConDatos>
    </Tarjeta>
  );
}
