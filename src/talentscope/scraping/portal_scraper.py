"""
Scraper del portal EmpleosTech.

Estado al cierre del Sprint 1:
  - Recorre todas las páginas del listado siguiendo 'Siguiente'.        HU-10 · Jean Carlo
  - Entra al detalle de cada oferta: skills, modalidad y descripción.   HU-11 · Juan David
  - Respeta robots.txt y hace una pausa entre peticiones.               HU-12 · Fannerys
  - Timeout, 3 reintentos y tildes bien (UTF-8).                        BUG-04 · Martha
"""
import logging
import time
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import pandas as pd
import requests
from bs4 import BeautifulSoup

from talentscope.config import (DATA_PROCESSED, MAX_PAGINAS, PAUSA_SEGUNDOS, PORTAL_URL, REINTENTOS,
                                TIMEOUT_SEGUNDOS, USER_AGENT)

log = logging.getLogger(__name__)


# ---------------------------------------------------------------- HU-12 · Fannerys
def cargar_robots(url_inicial: str) -> RobotFileParser:
    """Descarga y lee el robots.txt del sitio una sola vez."""
    rp = RobotFileParser()
    rp.set_url(urljoin(url_inicial, "/robots.txt"))
    rp.read()
    return rp


def puede_descargar(rp: RobotFileParser, url: str) -> bool:
    """Dice si el robots.txt permite que nuestro bot visite esa url."""
    return rp.can_fetch(USER_AGENT, url)


# ---------------------------------------------------------------- BUG-04 · Martha
def descargar(url: str) -> str:
    for intento in range(1, REINTENTOS + 1):
        try:
            respuesta = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=TIMEOUT_SEGUNDOS)
            respuesta.raise_for_status()      # un 404 o 500 también es un error
            respuesta.encoding = "utf-8"      # el portal no declara charset: sin esto sale "MedellÃ­n"
            return respuesta.text
        except requests.exceptions.RequestException as error:
            log.warning("Intento %s de %s falló: %s", intento, REINTENTOS, error)
            time.sleep(intento)               # espera 1 s, luego 2 s, luego 3 s
    raise RuntimeError(f"No se pudo descargar {url} después de {REINTENTOS} intentos")


def parsear_listado(html: str) -> list[dict]:
    """Convierte el HTML de una página de listado en una lista de diccionarios."""
    soup = BeautifulSoup(html, "html.parser")
    ofertas = []
    for tarjeta in soup.select("article.oferta"):
        enlace = tarjeta.select_one("h2.titulo a")
        ofertas.append({
            "id_oferta": tarjeta["id"],
            "titulo": enlace.get_text(strip=True),
            "url_detalle": enlace["href"],
            "empresa": tarjeta.select_one(".empresa").get_text(strip=True),
            "ciudad": tarjeta.select_one(".ciudad").get_text(strip=True),
            "salario_texto": tarjeta.select_one(".salario").get_text(strip=True),
            "fecha_texto": tarjeta.select_one(".fecha").get_text(strip=True),
        })
    return ofertas


# ---------------------------------------------------------------- HU-10 · Jean Carlo
def url_siguiente(html: str, url_actual: str) -> str | None:
    """Devuelve la URL completa de la página siguiente, o None si es la última."""
    soup = BeautifulSoup(html, "html.parser")
    enlace = soup.select_one("a[rel=next]")
    if enlace is None:
        return None
    return urljoin(url_actual, enlace["href"])


# ---------------------------------------------------------------- HU-11 · Juan David
def _texto(soup: BeautifulSoup, selector: str) -> str:
    """Texto limpio del primer elemento que cumple el selector, o "" si no existe."""
    elemento = soup.select_one(selector)
    return elemento.get_text(strip=True) if elemento else ""


def parsear_detalle(html: str) -> dict:
    """Extrae skills, modalidad y descripción del HTML del detalle de una oferta.

    Las skills se unen con "|" como pide el contrato de datos (ej. "JavaScript|React|Java").
    """
    soup = BeautifulSoup(html, "html.parser")
    skills = [li.get_text(strip=True) for li in soup.select("ul.skills li")]
    return {
        "skills": "|".join(s for s in skills if s),
        "modalidad": _texto(soup, ".modalidad"),
        "descripcion": _texto(soup, ".descripcion"),
    }


def scrapear(url_inicial: str = PORTAL_URL, max_paginas: int = MAX_PAGINAS, con_detalle: bool = True) -> pd.DataFrame:
    # HU-12: leemos las reglas del portal una sola vez; si pide Crawl-delay, lo usamos
    rp = cargar_robots(url_inicial)
    pausa = rp.crawl_delay(USER_AGENT) or PAUSA_SEGUNDOS

    def pedir(url):
        if not puede_descargar(rp, url):
            log.warning("robots.txt no permite %s: se salta", url)
            return None
        time.sleep(pausa)                 # pausa para no saturar el portal
        return descargar(url)

    # HU-10: recorre el listado hasta que no haya enlace 'Siguiente'
    ofertas, url, paginas = [], url_inicial, 0
    while url is not None and paginas < max_paginas:
        html = pedir(url)
        if html is None:
            break
        for oferta in parsear_listado(html):
            oferta["url_detalle"] = urljoin(url, oferta["url_detalle"])   # URL completa
            ofertas.append(oferta)
        url = url_siguiente(html, url)
        paginas += 1
    log.info("Listado: %s páginas, %s ofertas", paginas, len(ofertas))

    # HU-11: entra al detalle de cada oferta
    if con_detalle:
        for oferta in ofertas:
            html = pedir(oferta["url_detalle"])
            if html is not None:
                oferta.update(parsear_detalle(html))
    return pd.DataFrame(ofertas)


def guardar(df: pd.DataFrame) -> None:
    DATA_PROCESSED.mkdir(parents=True, exist_ok=True)
    # TODO HU-15 (Sprint 2): columnas del contrato y ofertas.csv / ofertas.xlsx
    df.to_csv(DATA_PROCESSED / "ofertas_crudas.csv", index=False, encoding="utf-8")
