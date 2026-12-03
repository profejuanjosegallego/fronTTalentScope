// HU-141 (Camilo): mejora estos componentes. Todos los widgets los usan para esperar los datos.

export function Cargando() {
  return <p style={{ color: "var(--suave)" }}>Cargando…</p>;
}

export function ErrorDatos({ error }) {
  return <div className="aviso">No se pudieron leer los datos: {error?.message}</div>;
}

/**
 * Mientras llegan los datos muestra Cargando; si fallan, ErrorDatos;
 * cuando llegan, llama a la función hija con los datos:
 *
 *   <ConDatos estado={useDatos("top_skills")}>{(top) => <MiGrafico datos={top} />}</ConDatos>
 */
export function ConDatos({ estado, children }) {
  if (estado.cargando) return <Cargando />;
  if (estado.error) return <ErrorDatos error={estado.error} />;
  return children(estado.datos);
}
