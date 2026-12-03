"""Funciones puras de limpieza. Son las más fáciles de probar: ¡escribe tests!"""
import logging
import re
import unicodedata
from datetime import date, timedelta

import pandas as pd

from talentscope.config import DATA_REFERENCIA

log = logging.getLogger(__name__)

# ---------------------------------------------------------------- BUG-01 · Steven
ALIAS_CIUDAD = {
    "bogota": "Bogotá",
    "medellin": "Medellín",
    "cali": "Cali",
    "barranquilla": "Barranquilla",
    "b/quilla": "Barranquilla",
    "remoto": "Remoto",
    "remote": "Remoto",
    "teletrabajo": "Remoto",
}


def sin_tildes(texto: str) -> str:
    """'Medellín' -> 'Medellin'."""
    descompuesto = unicodedata.normalize("NFD", texto)
    return "".join(c for c in descompuesto if unicodedata.category(c) != "Mn")


def clave(texto) -> str:
    """Texto en minúsculas, sin tildes ni espacios extra: sirve para comparar."""
    return " ".join(sin_tildes(str(texto)).casefold().split())


def normalizar_ciudad(texto):
    """Devuelve el nombre canónico de la ciudad: Bogotá, Medellín, Cali, Barranquilla o Remoto."""
    if pd.isna(texto):
        return None
    nombre = texto.strip()
    tokens = re.findall(r"[a-z0-9]+(?:/[a-z0-9]+)?", clave(nombre))
    for token in tokens:
        ciudad = ALIAS_CIUDAD.get(token)
        if ciudad is not None:
            return ciudad
    log.warning("Ciudad no reconocida: %s", texto)
    return nombre.title()


# ---------------------------------------------------------------- HU-13 · Alejandro Meneses
def parsear_salario(texto):
    """
    Convierte el texto del salario en (minimo, maximo, moneda).
        "$ 4.500.000 - 6.000.000 COP"   -> (4500000, 6000000, "COP")
        "$4.500.000"                    -> (4500000, 4500000, "COP")
        "USD 1,100 - 1,500 / mes"       -> (1100, 1500, "USD")
        "4,5 a 6,1 millones"            -> (4500000, 6100000, "COP")
        "A convenir"                    -> (None, None, None)
    """
    # Si el valor está vacío (NaN o None), no hay salario
    if pd.isna(texto):
        return (None, None, None)

    # Buscamos los números dentro del texto, ej: "4.500.000" o "1,100"
    numeros = re.findall(r"\d[\d.,]*", texto)
    if not numeros:                       # "A convenir", "Confidencial"
        return (None, None, None)

    if "millones" in texto.lower():
        # Millones: la coma es decimal, ej: "4,5" -> 4500000
        valores = [int(round(float(n.replace(",", ".")) * 1_000_000)) for n in numeros]
        moneda = "COP"
    elif "USD" in texto.upper():
        # Dólares: la coma separa miles, ej: "1,100" -> 1100
        valores = [int(n.replace(",", "")) for n in numeros]
        moneda = "USD"
    else:
        # Pesos: el punto separa miles, ej: "4.500.000" -> 4500000
        valores = [int(n.replace(".", "")) for n in numeros]
        moneda = "COP"

    return (valores[0], valores[-1], moneda)   # con un solo número, mínimo = máximo


# ---------------------------------------------------------------- HU-14 · Santiago Villa
def parsear_fecha_publicacion(texto: str, referencia: date) -> str:
    """Convierte 'Hoy', 'Hace N días' o 'dd/mm/aaaa' en 'AAAA-MM-DD'."""
    t = texto.strip().lower()
    if t == "hoy":
        return referencia.isoformat()
    if t.startswith("hace"):
        # Saca el número del texto: 'hace 8 días' -> 8
        dias = int(re.search(r"\d+", t).group())
        # Resta esos días a la fecha de referencia
        fecha = referencia - timedelta(days=dias)
        return fecha.isoformat()
    # Si llegamos aquí, el texto es dd/mm/aaaa: '29/09/2026'
    dia, mes, anio = t.split("/")
    return date(int(anio), int(mes), int(dia)).isoformat()


# ---------------------------------------------------------------- HU-33 · Wbeimar
def limpiar_salarios(serie: pd.Series) -> pd.Series:
    """'$5.200.000' -> 5200000, '5,5 millones' -> 5500000. Lo que no se entiende queda NaN."""
    ya_numero = pd.to_numeric(serie, errors="coerce")           # 7586721 ya sirve
    texto = serie.astype(str).str.lower()
    pesos = pd.to_numeric(texto.str.replace(r"[$.\s]", "", regex=True), errors="coerce")
    millones = texto.str.extract(r"([\d,]+)\s*millones")[0]
    millones = pd.to_numeric(millones.str.replace(",", "."), errors="coerce") * 1_000_000
    return ya_numero.fillna(pesos).fillna(millones)


def limpiar_experiencia(serie: pd.Series) -> pd.Series:
    """'3 años' -> 3, 7 -> 7. Lo que no tiene número queda NaN."""
    numeros = serie.astype(str).str.extract(r"(\d+)")[0]
    return pd.to_numeric(numeros, errors="coerce")


# ---------------------------------------------------------------- HU-34 · Henry
def cargar_catalogo_skills(ruta=DATA_REFERENCIA / "catalogo_skills.xlsx") -> dict[str, str]:
    """Diccionario {sinónimo en minúsculas: nombre oficial} a partir del Excel del catálogo."""
    catalogo = pd.read_excel(ruta)
    sinonimos = {}
    for _, fila in catalogo.iterrows():
        oficial = fila["Skill canónico"]
        sinonimos[clave(oficial)] = oficial
        for s in str(fila["Sinónimos"]).split(","):
            if s.strip() and s.strip() != "nan":
                sinonimos[clave(s)] = oficial
    return sinonimos


def normalizar_skills(texto, catalogo: dict[str, str]) -> str | None:
    """'java / spring, Docker' -> 'Java|Spring Boot|Docker' (sin repetidos, en orden)."""
    if pd.isna(texto):
        return None
    resultado = []
    for parte in re.split(r"[,/|;]", str(texto)):
        if not parte.strip():
            continue
        skill = catalogo.get(clave(parte), parte.strip())
        if skill not in resultado:
            resultado.append(skill)
    return "|".join(resultado) or None


# ---------------------------------------------------------------- HU-35 · Juan Stiven
def a_booleano(texto):
    """'Sí', 'si', 'SI' -> True; 'No', 'no' -> False; vacío o 'N/A' -> None."""
    if pd.isna(texto):
        return None
    t = clave(texto)
    if t in {"si", "s"}:
        return True
    if t in {"no", "n"}:
        return False
    return None
