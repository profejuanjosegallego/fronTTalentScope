// HU-139 (Santiago Posada): en pantallas pequeñas el menú debe volverse un botón que abre y cierra.
// Hoy, por debajo de 860 px, los enlaces se acomodan en filas (ver estilos.css).

const ICONOS = {
  resumen: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  ofertas: "M4 7h16v12H4zM9 7V5h6v2",
  salarios: "M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6",
  analisis: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  operacion: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12h2M3 12h2M12 3v2M12 19v2M17 7l1.5-1.5M5.5 18.5L7 17M17 17l1.5 1.5M5.5 5.5L7 7",
  equipo: "M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 19v-1a3 3 0 0 0-3-3M17 5a3 3 0 0 1 0 6",
};

export const PAGINAS = [
  { id: "resumen", nombre: "Resumen", descripcion: "Lo más importante de la semana en una sola vista." },
  { id: "ofertas", nombre: "Ofertas", descripcion: "Las vacantes de tecnología que publican las empresas." },
  { id: "salarios", nombre: "Salarios", descripcion: "Lo que reportan los profesionales en las encuestas de los aliados." },
  { id: "analisis", nombre: "Análisis", descripcion: "Skills, experiencia, ciudades y empleabilidad de los egresados." },
  { id: "operacion", nombre: "Operación", descripcion: "Estado del scraping y calidad de los datos que alimentan el tablero." },
  { id: "equipo", nombre: "Equipo", descripcion: "Quién construye cada parte del dashboard y cuánto falta." },
];

export function Icono({ id }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONOS[id]} />
    </svg>
  );
}

export default function Menu({ actual, pie }) {
  return (
    <nav className="menu" aria-label="Páginas">
      <div className="marca">
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
          <rect width="34" height="34" rx="8" fill="#0e7490" />
          <path d="M9 12h16M17 12v13" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <div>
          <b>TalentScope</b>
          <small>Observatorio laboral tech</small>
        </div>
      </div>
      {PAGINAS.map((p) => (
        <a key={p.id} href={`#${p.id}`} className={p.id === actual ? "activo" : ""} aria-current={p.id === actual ? "page" : undefined}>
          <Icono id={p.id} />
          {p.nombre}
        </a>
      ))}
      <div className="pie">{pie}</div>
    </nav>
  );
}
