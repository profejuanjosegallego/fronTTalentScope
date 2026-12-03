"""Indicadores del Squad C: convierten los datos limpios en respuestas para el cliente.

Cada función recibe DataFrames con las columnas del contrato (docs/CONTRATO_DATOS.md)
y devuelve un DataFrame listo para exportar con to_excel.
"""
from pathlib import Path

import pandas as pd


# ---------------------------------------------------------------- HU-50 · Cristian
def top_skills(ofertas: pd.DataFrame, n: int = 10) -> pd.DataFrame:
    """Skills más pedidas: columnas skill, ofertas, pct_ofertas."""
    skills = ofertas["skills"].dropna().str.split("|").explode().str.strip()
    tabla = skills.value_counts().head(n).rename_axis("skill").reset_index(name="ofertas")
    tabla["pct_ofertas"] = (tabla["ofertas"] / len(ofertas) * 100).round(1)
    return tabla


def skills_por_rol(ofertas: pd.DataFrame, n: int = 5) -> pd.DataFrame:
    """Las n skills más pedidas de cada rol."""
    largo = ofertas.assign(skill=ofertas["skills"].str.split("|")).explode("skill")
    conteo = largo.groupby(["rol", "skill"]).size().reset_index(name="ofertas")
    return (conteo.sort_values(["rol", "ofertas"], ascending=[True, False])
                  .groupby("rol").head(n).reset_index(drop=True))


# ---------------------------------------------------------------- HU-51 · Ludis
def rango_experiencia(anios: pd.Series) -> pd.Series:
    """Clasifica los años de experiencia en los rangos "0-1", "2-4" y "5+"."""
    return pd.cut(anios, bins=[-1, 1, 4, float("inf")], labels=["0-1", "2-4", "5+"])


def resumen_salarios_por_rol(encuestas: pd.DataFrame) -> pd.DataFrame:
    """Mediana, percentil 25 y percentil 75 del salario por rol (columnas: rol, mediana, p25, p75)."""
    return encuestas.groupby("rol").agg(
        mediana=("salario_mensual_cop", "median"),
        p25=("salario_mensual_cop", lambda s: s.quantile(0.25)),
        p75=("salario_mensual_cop", lambda s: s.quantile(0.75)),
    ).reset_index()


def salario_por_rol_y_experiencia(encuestas: pd.DataFrame) -> pd.DataFrame:
    """Tabla rol x rango de experiencia con la mediana del salario; vacía (NaN) si no hay datos."""
    datos = encuestas.assign(rango=rango_experiencia(encuestas["anios_experiencia"]))
    return datos.pivot_table(index="rol", columns="rango", values="salario_mensual_cop",
                             aggfunc="median", observed=False)


# ---------------------------------------------------------------- HU-52 · Cristian Márquez
def ofertas_por_ciudad_y_modalidad(ofertas: pd.DataFrame) -> pd.DataFrame:
    """Tabla ciudad x modalidad con totales por fila y columna."""
    return pd.crosstab(ofertas["ciudad"], ofertas["modalidad"], margins=True, margins_name="Total")


def porcentaje_remoto(ofertas: pd.DataFrame) -> float:
    """Porcentaje de ofertas con modalidad Remoto, con 1 decimal."""
    return round((ofertas["modalidad"] == "Remoto").mean() * 100, 1)


# ---------------------------------------------------------------- HU-53 · Angie
def empleabilidad_por_programa(egresados: pd.DataFrame) -> pd.DataFrame:
    """Egresados, empleados, tasa % y salario mediano de los empleados, por programa."""
    con_dato = egresados.dropna(subset=["empleado"]).copy()
    con_dato["empleado"] = con_dato["empleado"].astype(bool)
    tabla = con_dato.groupby("programa").agg(
        egresados=("programa", "size"),
        empleados=("empleado", "sum"),
    )
    tabla["tasa"] = (tabla["empleados"] / tabla["egresados"] * 100).round(1)
    tabla["salario_mediano"] = con_dato[con_dato["empleado"]].groupby("programa")["salario"].median()
    return tabla.sort_values("tasa", ascending=False).reset_index()


# ---------------------------------------------------------------- HU-54 · David
def salario_por_skill(ofertas: pd.DataFrame, minimo_ofertas: int = 5) -> pd.DataFrame:
    """Mediana del salario medio de las ofertas que piden cada skill (solo COP y con mínimo de ofertas)."""
    cop = ofertas[ofertas["moneda"] == "COP"].dropna(subset=["salario_min", "salario_max"])
    cop = cop.assign(salario_medio=(cop["salario_min"] + cop["salario_max"]) / 2)
    largo = cop.assign(skill=cop["skills"].str.split("|")).explode("skill")
    por_skill = largo.groupby("skill").agg(
        salario_mediano=("salario_medio", "median"),
        ofertas=("salario_medio", "size"),
    )
    por_skill = por_skill[por_skill["ofertas"] >= minimo_ofertas]
    return por_skill.sort_values("salario_mediano", ascending=False).reset_index()


# ---------------------------------------------------------------- Exportar (Squad C)
def calcular_indicadores(ofertas: pd.DataFrame, encuestas: pd.DataFrame,
                         egresados: pd.DataFrame) -> dict[str, pd.DataFrame]:
    """Todos los indicadores del Sprint 1: {nombre de hoja: tabla}."""
    return {
        "Top skills": top_skills(ofertas),
        "Skills por rol": skills_por_rol(ofertas),
        "Salarios por rol": resumen_salarios_por_rol(encuestas),
        "Rol x experiencia": salario_por_rol_y_experiencia(encuestas).reset_index(),
        "Ciudad x modalidad": ofertas_por_ciudad_y_modalidad(ofertas).reset_index(),
        "Empleabilidad": empleabilidad_por_programa(egresados),
        "Salario por skill": salario_por_skill(ofertas),
    }


def exportar_salarios(encuestas: pd.DataFrame, carpeta: Path) -> Path:  # HU-51
    """Exporta las dos tablas de salarios de HU-51 a salarios.xlsx."""
    ruta = Path(carpeta) / "salarios.xlsx"
    with pd.ExcelWriter(ruta) as writer:
        resumen_salarios_por_rol(encuestas).to_excel(writer, sheet_name="Por rol", index=False)
        salario_por_rol_y_experiencia(encuestas).to_excel(writer, sheet_name="Rol x experiencia")
    return ruta
