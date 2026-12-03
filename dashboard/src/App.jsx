import { useEffect, useState } from "react";
import Menu, { PAGINAS } from "./componentes/Menu.jsx";
import TemaToggle from "./componentes/TemaToggle.jsx";
import { useDatos } from "./datos/useDatos.js";
import { Resumen, Ofertas, Salarios, Analisis, Operacion } from "./paginas/paginas.jsx";
import Equipo from "./paginas/Equipo.jsx";

const VISTAS = { resumen: Resumen, ofertas: Ofertas, salarios: Salarios, analisis: Analisis, operacion: Operacion, equipo: Equipo };

function leerHash() {
  const h = window.location.hash.slice(1);
  return VISTAS[h] ? h : "resumen";
}

export default function App() {
  const [pagina, setPagina] = useState(leerHash);
  const indice = useDatos("indice"); // fecha en que Python generó los datos
  useEffect(() => {
    const cambio = () => {
      setPagina(leerHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", cambio);
    return () => window.removeEventListener("hashchange", cambio);
  }, []);
  const Vista = VISTAS[pagina];
  const info = PAGINAS.find((p) => p.id === pagina);
  const generado = indice.datos?.generado?.replace("T", " ").slice(0, 16);
  return (
    <div className="app">
      <Menu
        actual={pagina}
        pie={
          <>
            <span>Datos generados: {generado || "—"}</span>
            <TemaToggle />
          </>
        }
      />
      <main className="contenido">
        <header className="encabezado" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/${pagina}.jpg)` }}>
          <div>
            <div className="ruta">Red de Empleabilidad Universitaria</div>
            <h2>{info.nombre}</h2>
            <p>{info.descripcion}</p>
          </div>
        </header>
        <div className="cuerpo">
          <Vista />
        </div>
        <p className="creditos">Fotografías: Unsplash vía Wikimedia Commons (CC0). Datos: TalentScope, DataNexo S.A.S.</p>
      </main>
    </div>
  );
}
