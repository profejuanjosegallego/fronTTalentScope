// Página Equipo: lee el meta de cada widget y de cada tarea y muestra el avance del dashboard.
// Para marcar tu HU como terminada, cambia estado: "listo" en el meta de tu archivo.
const widgets = import.meta.glob("../widgets/*.jsx", { eager: true });
const tareas = import.meta.glob("../tareas/*.js", { eager: true });

const SQUADS = { A: "Squad A · Scraping", B: "Squad B · Excel", C: "Squad C · Análisis", D: "Squad D · Reportes" };

const todas = [...Object.values(widgets), ...Object.values(tareas)]
  .map((m) => m.meta)
  .filter((m) => m && m.hu.startsWith("HU-"))
  .sort((a, b) => a.hu.localeCompare(b.hu));

export default function Equipo() {
  const listas = todas.filter((m) => m.estado === "listo").length;
  const pct = Math.round((listas / todas.length) * 100);
  return (
    <div className="rejilla">
      <section className="tarjeta ancho">
        <h3>
          Avance del dashboard: {listas} de {todas.length} HU listas ({pct} %)
        </h3>
        <div className="progreso">
          <i style={{ width: `${pct}%` }} />
        </div>
      </section>
      {Object.entries(SQUADS).map(([sq, nombre]) => (
        <section className="tarjeta" key={sq}>
          <h3>{nombre}</h3>
          <table>
            <tbody>
              {todas
                .filter((m) => m.squad === sq)
                .map((m) => (
                  <tr key={m.hu}>
                    <td style={{ whiteSpace: "nowrap" }}>{m.hu}</td>
                    <td>
                      <b>{m.titulo}</b>
                      <br />
                      <span style={{ color: "var(--suave)" }}>{m.autor}</span>
                    </td>
                    <td>
                      <span className="etiqueta" style={{ color: m.estado === "listo" ? "var(--bueno)" : "var(--suave)", borderColor: m.estado === "listo" ? "var(--bueno)" : "var(--borde)" }}>
                        {m.estado}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
