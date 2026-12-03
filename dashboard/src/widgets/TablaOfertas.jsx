// HU-120 · Tabla de ofertas con buscador · Martha Inés López Alzate (A1)
//
// Qué construir: Una tabla con las ofertas y una caja de texto que filtra mientras escribes.
// Datos: data/ofertas.json
//
// Criterios de aceptación:
//   [ ] Columnas: título, empresa, ciudad, modalidad
//   [ ] El buscador filtra por título o empresa, sin importar mayúsculas
//   [ ] Debajo dice cuántas se ven: “12 de 40 ofertas”
//
// Pistas:
//   - useState para el texto del buscador
//   - ofertas.filter(o => o.titulo.toLowerCase().includes(texto.toLowerCase()))
//   - Muestra máximo 15 filas para que no sea eterna
//
// Cuando termines: cambia estado a "listo" en meta. La página Equipo lo cuenta.
import { useDatos } from "../datos/useDatos.js";
import { ConDatos } from "../componentes/Estado.jsx";
import { Tarjeta, PorHacer } from "../componentes/base.jsx";

export const meta = {
  "hu": "HU-120",
  "titulo": "Tabla de ofertas con buscador",
  "autor": "Martha Inés López Alzate",
  "estado": "por hacer",
  "squad": "A",
  "datos": "data/ofertas.json",
  "que": "Una tabla con las ofertas y una caja de texto que filtra mientras escribes."
};

export default function TablaOfertas() {
  // const estado = useDatos("ofertas");
  return (
    <Tarjeta meta={meta} ancho>
      <PorHacer meta={meta} />
    </Tarjeta>
  );
}

// Para no tener avisos de imports sin usar mientras empiezas:
void useDatos; void ConDatos;
