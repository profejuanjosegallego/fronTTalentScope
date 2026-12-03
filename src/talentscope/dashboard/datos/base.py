"""Exportador base (lo hizo el docente): los indicadores del Sprint 1.

Mientras HU-15 y HU-40 no entreguen los datos reales, se usa data/sample/ (mismo formato del contrato).
"""
import pandas as pd

from talentscope.analisis import indicadores as ind
from talentscope.config import DATA_SAMPLE


def cargar():
    ofertas = pd.read_csv(DATA_SAMPLE / "ofertas_sample.csv")
    encuestas = pd.read_csv(DATA_SAMPLE / "encuestas_sample.csv")
    egresados = pd.read_csv(DATA_SAMPLE / "egresados_sample.csv")
    return ofertas, encuestas, egresados


def exportar():
    ofertas, encuestas, egresados = cargar()
    top = ind.top_skills(ofertas)
    return {
        "resumen": {
            "ofertas": len(ofertas),
            "encuestas": len(encuestas),
            "egresados": len(egresados),
            "skill_top": top.iloc[0]["skill"],
            "pct_remoto": ind.porcentaje_remoto(ofertas),
            "salario_mediano": float(encuestas["salario_mensual_cop"].median()),
        },
        "top_skills": top,
        "skills_por_rol": ind.skills_por_rol(ofertas),
        "salarios_por_rol": ind.resumen_salarios_por_rol(encuestas),
        "rol_experiencia": ind.salario_por_rol_y_experiencia(encuestas).reset_index(),
        "ciudad_modalidad": ind.ofertas_por_ciudad_y_modalidad(ofertas).reset_index(),
        "empleabilidad": ind.empleabilidad_por_programa(egresados),
        "salario_por_skill": ind.salario_por_skill(ofertas),
        "ofertas": ofertas.drop(columns=["fecha_extraccion"]),
        "encuestas": encuestas,
    }
