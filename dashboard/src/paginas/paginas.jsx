// Generado desde kit de clase: cada página muestra los widgets de su squad.
// Si agregas un widget nuevo, impórtalo aquí y ponlo en la rejilla de su página.
import KpisResumen from "../widgets/KpisResumen.jsx";
import TopSkills from "../widgets/TopSkills.jsx";
import Hallazgos from "../widgets/Hallazgos.jsx";
import TablaOfertas from "../widgets/TablaOfertas.jsx";
import FiltrosOfertas from "../widgets/FiltrosOfertas.jsx";
import DetalleOferta from "../widgets/DetalleOferta.jsx";
import HistogramaSalarios from "../widgets/HistogramaSalarios.jsx";
import LineaPublicaciones from "../widgets/LineaPublicaciones.jsx";
import CiudadesOfertas from "../widgets/CiudadesOfertas.jsx";
import EncuestasPorFuente from "../widgets/EncuestasPorFuente.jsx";
import SalarioCiudad from "../widgets/SalarioCiudad.jsx";
import RangoRol from "../widgets/RangoRol.jsx";
import SkillsComparadas from "../widgets/SkillsComparadas.jsx";
import SkillsPorRol from "../widgets/SkillsPorRol.jsx";
import CalorExperiencia from "../widgets/CalorExperiencia.jsx";
import CiudadModalidad from "../widgets/CiudadModalidad.jsx";
import Empleabilidad from "../widgets/Empleabilidad.jsx";
import SalarioSkill from "../widgets/SalarioSkill.jsx";
import EstadoScraping from "../widgets/EstadoScraping.jsx";
import CalidadDatos from "../widgets/CalidadDatos.jsx";

export function Resumen() {
  return (
    <div className="rejilla">
      <KpisResumen />
      <TopSkills />
      <Hallazgos />
    </div>
  );
}

export function Ofertas() {
  return (
    <div className="rejilla">
      <TablaOfertas />
      <FiltrosOfertas />
      <DetalleOferta />
      <HistogramaSalarios />
      <LineaPublicaciones />
      <CiudadesOfertas />
    </div>
  );
}

export function Salarios() {
  return (
    <div className="rejilla">
      <EncuestasPorFuente />
      <SalarioCiudad />
      <RangoRol />
      <SkillsComparadas />
    </div>
  );
}

export function Analisis() {
  return (
    <div className="rejilla">
      <SkillsPorRol />
      <CalorExperiencia />
      <CiudadModalidad />
      <Empleabilidad />
      <SalarioSkill />
    </div>
  );
}

export function Operacion() {
  return (
    <div className="rejilla">
      <EstadoScraping />
      <CalidadDatos />
    </div>
  );
}
