import { useEffect, useState } from "react";

/**
 * Lee un JSON de public/data/ (los genera: python -m talentscope.pipeline dashboard).
 *
 *   const estado = useDatos("top_skills");   // { datos, cargando, error }
 */
export function useDatos(nombre) {
  const [estado, setEstado] = useState({ datos: null, cargando: true, error: null });
  useEffect(() => {
    let vivo = true;
    fetch(`${import.meta.env.BASE_URL}data/${nombre}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`No existe data/${nombre}.json`);
        return r.json();
      })
      .then((datos) => vivo && setEstado({ datos, cargando: false, error: null }))
      .catch((error) => vivo && setEstado({ datos: null, cargando: false, error }));
    return () => {
      vivo = false;
    };
  }, [nombre]);
  return estado;
}
