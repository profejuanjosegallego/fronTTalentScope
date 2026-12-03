"""
Lectura de las encuestas salariales que envían los aliados del cliente.

Estado al cierre del Sprint 1:
  - Lector de Universidad Andina con encabezados correctos.   BUG-02 · Dilan
  - Lector de Talentia (una hoja por ciudad).                 HU-31 · Jeisson
  - Lector y limpieza de la base de egresados.                HU-35 · Juan Stiven
"""
import pandas as pd

from talentscope.config import DATA_PROCESSED, DATA_RAW_EXCEL

COLUMNAS_UNIANDINA = {
    "Cargo actual": "rol",
    "Años de experiencia": "anios_experiencia",
    "Salario mensual (COP)": "salario_mensual_cop",
    "Ciudad": "ciudad",
    "Tecnologías que usa": "skills",
    "Modalidad": "modalidad",
}


def leer_encuesta_uniandina(ruta) -> pd.DataFrame:
    # BUG-02: el archivo trae un título y notas arriba; los encabezados reales están en la fila 4 de Excel
    df = pd.read_excel(ruta, sheet_name="Respuestas", header=3)
    df = df.rename(columns=COLUMNAS_UNIANDINA)
    df = df[~df["rol"].astype(str).str.startswith("Total")]
    df["fuente"] = "uniandina"
    return df

COLUMNAS_TALENTIA = {
    "Rol": "rol",
    "Exp (años)": "anios_experiencia",
    "Sueldo": "salario_mensual_cop",
    "Stack": "skills",
    "¿Remoto?": "remoto",
}


def leer_estudio_talentia(ruta) -> pd.DataFrame:
    hojas = pd.read_excel(ruta, sheet_name=None)
    partes = []
    for nombre, df in hojas.items():
        if nombre == "Notas":
            continue
        df = df.dropna(how="all")
        df = df[~df["Rol"].astype(str).str.strip().str.upper().str.startswith("TOTAL")]
        df = df.assign(ciudad=nombre)
        partes.append(df)
    todo = pd.concat(partes, ignore_index=True)
    todo = todo.rename(columns=COLUMNAS_TALENTIA)
    todo["fuente"] = "talentia"
    return todo


# ---------------------------------------------------------------- HU-35 · Juan Stiven
COLUMNAS_EGRESADOS = {
    "Programa": "programa",
    "Fecha de grado": "fecha_grado",
    "¿Empleado?": "empleado",
    "Cargo": "cargo",
    "Salario": "salario",
}
SI_NO = {"sí": True, "si": True, "no": False}


def leer_egresados(ruta=DATA_RAW_EXCEL / "egresados_empleabilidad_2025.xlsx") -> pd.DataFrame:
    df = pd.read_excel(ruta)
    df = df.drop_duplicates()                 # filas repetidas exactas
    df = df.drop(columns=["Documento"])       # dato personal: no sale del lector
    df = df.rename(columns=COLUMNAS_EGRESADOS)
    df["empleado"] = df["empleado"].astype("string").str.strip().str.lower().map(SI_NO)
    df["fecha_grado"] = pd.to_datetime(df["fecha_grado"].astype(str), format="mixed",
                                       dayfirst=True, errors="coerce").dt.date
    return df.reset_index(drop=True)


def guardar_egresados(df: pd.DataFrame) -> None:
    DATA_PROCESSED.mkdir(parents=True, exist_ok=True)
    df.to_csv(DATA_PROCESSED / "egresados.csv", index=False, encoding="utf-8")
