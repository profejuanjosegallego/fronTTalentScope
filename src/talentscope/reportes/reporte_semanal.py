"""
Reporte semanal para el cliente.

Estado al cierre del Sprint 1:
  - Rutas desde config.py y skills separadas por "|".            BUG-03 · María Fernanda
  - Excel semanal con una hoja por tabla y la fecha en el nombre. HU-82 · Andrey
  - Mensajes con logging en vez de print.                        HU-83 · Camilo
  - Todo se guarda en reportes/AAAA-MM-DD/.                      HU-84 · Alejandro Montoya
  - Gráficos de skills y salarios.                               HU-80 · Johan, HU-81 · Santiago Posada
Mientras llega el Sprint 2, los indicadores se calculan con data/sample (mismo formato del contrato).
"""
import logging
from collections import Counter
from datetime import date
from pathlib import Path

import pandas as pd

from talentscope.config import DATA_SAMPLE, RAIZ, carpeta_reporte_del_dia

log = logging.getLogger(__name__)

RUTA_OFERTAS = DATA_SAMPLE / "ofertas_sample.csv"


def top_skills(df: pd.DataFrame, n: int = 10) -> pd.DataFrame:  # BUG-03
    contador = Counter()
    for celda in df["skills"].dropna():
        contador.update(s.strip() for s in celda.split("|"))
    return pd.DataFrame(contador.most_common(n), columns=["skill", "ofertas"])


def reporte_excel(tablas: dict[str, pd.DataFrame], carpeta: Path, dia: date) -> Path:  # HU-82
    ruta = Path(carpeta) / f"reporte_semanal_{dia.isoformat()}.xlsx"
    with pd.ExcelWriter(ruta) as writer:
        for nombre, tabla in tablas.items():
            tabla.to_excel(writer, sheet_name=nombre[:31], index=False)
    return ruta


def tablas_temporales() -> dict[str, pd.DataFrame]:  # HU-82
    ofertas = pd.read_csv(DATA_SAMPLE / "ofertas_sample.csv")
    encuestas = pd.read_csv(DATA_SAMPLE / "encuestas_sample.csv")
    top = (ofertas["skills"].str.split("|").explode().value_counts()
           .rename_axis("skill").reset_index(name="ofertas"))
    salarios = encuestas.groupby("rol")["salario_mensual_cop"].median().reset_index()
    resumen = pd.DataFrame({
        "indicador": ["Total de ofertas", "Total de encuestas"],
        "valor": [len(ofertas), len(encuestas)],
    })
    return {"Resumen": resumen, "Top skills": top, "Salarios": salarios, "Datos": ofertas}


def generar_reporte(dia: date | None = None) -> Path:
    """Calcula los indicadores, dibuja los gráficos y arma el Excel semanal en la carpeta del día."""
    from talentscope.analisis import indicadores as ind
    from talentscope.reportes.graficos import barras_top_skills, boxplot_salarios

    dia = dia or date.today()
    carpeta = carpeta_reporte_del_dia(dia)                                   # HU-84
    ofertas = pd.read_csv(RUTA_OFERTAS)
    encuestas = pd.read_csv(DATA_SAMPLE / "encuestas_sample.csv")
    egresados = pd.read_csv(DATA_SAMPLE / "egresados_sample.csv")

    indicadores = ind.calcular_indicadores(ofertas, encuestas, egresados)    # HU-50..54
    resumen = pd.DataFrame({
        "indicador": ["Ofertas analizadas", "Encuestas salariales", "Egresados",
                      "Skill más pedida", "% de ofertas remotas"],
        "valor": [len(ofertas), len(encuestas), len(egresados),
                  indicadores["Top skills"].iloc[0]["skill"], ind.porcentaje_remoto(ofertas)],
    })
    tablas = {"Resumen": resumen, **indicadores, "Datos": ofertas}
    ruta = reporte_excel(tablas, carpeta, dia)                               # HU-82
    ind.exportar_salarios(encuestas, carpeta)                                # HU-51
    barras_top_skills(indicadores["Top skills"], carpeta)                    # HU-80
    boxplot_salarios(encuestas, carpeta)                                     # HU-81
    log.info("Reporte generado: %s (%s hojas)", ruta.relative_to(RAIZ).as_posix(), len(tablas))
    return ruta


if __name__ == "__main__":
    generar_reporte()
