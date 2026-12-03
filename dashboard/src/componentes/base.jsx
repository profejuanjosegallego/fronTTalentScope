// Piezas comunes que usan todos los widgets. No hace falta editarlas.

/** Marco de cada widget: el título, la HU y el autor salen del objeto meta del widget. */
export function Tarjeta({ meta, ancho = false, children }) {
  return (
    <section className={`tarjeta${ancho ? " ancho" : ""}`}>
      <header>
        <h3>{meta.titulo}</h3>
        <span className="etiqueta">
          {meta.hu} · {meta.autor}
        </span>
      </header>
      {children}
    </section>
  );
}

/** Lo que se ve mientras el widget no está hecho. Bórralo de tu archivo cuando empieces. */
export function PorHacer({ meta }) {
  return (
    <div className="porhacer">
      <b>Por hacer · {meta.hu}</b>
      <br />
      {meta.que}
      <br />
      Datos: <code>{meta.datos}</code>
    </div>
  );
}
