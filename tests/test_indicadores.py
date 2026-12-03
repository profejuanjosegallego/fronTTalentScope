import pandas as pd

from talentscope.analisis.indicadores import (empleabilidad_por_programa, exportar_salarios,
                                              ofertas_por_ciudad_y_modalidad, porcentaje_remoto, rango_experiencia,
                                              resumen_salarios_por_rol, salario_por_rol_y_experiencia,
                                              salario_por_skill, skills_por_rol, top_skills)
from talentscope.config import DATA_SAMPLE

OFERTAS = pd.DataFrame({
    "rol": ["Dev", "Dev", "Datos", "Datos"],
    "skills": ["Python|Git", "Java|Git", "Python|SQL", None],
    "ciudad": ["Bogotá", "Cali", "Bogotá", "Remoto"],
    "modalidad": ["Remoto", "Presencial", "Híbrido", "Remoto"],
})


# ---- HU-50 · Cristian
def test_top_skills_cuenta_y_porcentaje():
    top = top_skills(OFERTAS)
    assert list(top.columns) == ["skill", "ofertas", "pct_ofertas"]
    assert top.iloc[0]["skill"] in {"Python", "Git"} and top.iloc[0]["ofertas"] == 2
    assert top.iloc[0]["pct_ofertas"] == 50.0


def test_skills_por_rol():
    tabla = skills_por_rol(OFERTAS, n=1)
    assert len(tabla) == 2                       # una skill por cada rol
    assert tabla.loc[tabla["rol"] == "Dev", "skill"].item() == "Git"


# ---- HU-51 · Ludis
def test_rangos_en_los_bordes():
    r = rango_experiencia(pd.Series([0, 1, 2, 4, 5, 9]))
    assert list(r) == ["0-1", "0-1", "2-4", "2-4", "5+", "5+"]


def test_resumen_por_rol():
    df = pd.DataFrame({"rol": ["A"] * 4, "salario_mensual_cop": [1, 2, 3, 100]})
    fila = resumen_salarios_por_rol(df).iloc[0]
    assert fila["mediana"] == 2.5
    assert list(resumen_salarios_por_rol(df).columns) == ["rol", "mediana", "p25", "p75"]


def test_salario_por_rol_y_experiencia_y_exporta(tmp_path):
    encuestas = pd.read_csv(DATA_SAMPLE / "encuestas_sample.csv")
    tabla = salario_por_rol_y_experiencia(encuestas)
    assert list(tabla.columns) == ["0-1", "2-4", "5+"]
    ruta = exportar_salarios(encuestas, tmp_path)
    with pd.ExcelFile(ruta) as libro:
        assert libro.sheet_names == ["Por rol", "Rol x experiencia"]


# ---- HU-52 · Cristian Márquez
def test_tabla_ciudad_modalidad_con_totales():
    tabla = ofertas_por_ciudad_y_modalidad(OFERTAS)
    assert tabla.loc["Total", "Total"] == 4
    assert tabla.loc["Bogotá", "Total"] == 2


def test_porcentaje_remoto():
    assert porcentaje_remoto(OFERTAS) == 50.0


# ---- HU-53 · Angie
def test_empleabilidad_por_programa():
    egresados = pd.DataFrame({
        "programa": ["A", "A", "A", "B", "B"],
        "empleado": [True, True, False, False, None],
        "salario": [4_000_000, 6_000_000, None, None, None],
    })
    tabla = empleabilidad_por_programa(egresados)
    a = tabla[tabla["programa"] == "A"].iloc[0]
    assert a["tasa"] == 66.7
    assert a["salario_mediano"] == 5_000_000
    assert tabla.iloc[0]["programa"] == "A"      # ordenado de mayor a menor tasa


# ---- HU-54 · David
def test_skill_con_pocas_ofertas_no_aparece():
    ofertas = pd.DataFrame({
        "skills": ["Python"] * 5 + ["Rust"],
        "moneda": ["COP"] * 6,
        "salario_min": [4_000_000] * 6,
        "salario_max": [6_000_000] * 6,
    })
    tabla = salario_por_skill(ofertas, minimo_ofertas=5)
    assert list(tabla["skill"]) == ["Python"]
    assert tabla.iloc[0]["salario_mediano"] == 5_000_000
