from pathlib import Path
from urllib.robotparser import RobotFileParser

import pytest

from talentscope.scraping.portal_scraper import (descargar, parsear_detalle, parsear_listado, puede_descargar,
                                                 url_siguiente)

FIXTURES = Path(__file__).parent / "fixtures"
ROBOTS = Path(__file__).parents[1] / "portal_mock" / "robots.txt"


def test_parsear_listado_devuelve_20_ofertas():
    html = (FIXTURES / "listado_pagina1.html").read_text(encoding="utf-8")
    ofertas = parsear_listado(html)
    assert len(ofertas) == 20
    assert ofertas[0]["id_oferta"] == "ET-10450"
    assert ofertas[0]["titulo"] == "Desarrollador Python Junior"


# ---- HU-10 · Jean Carlo
def test_url_siguiente_en_pagina_1():
    html = (FIXTURES / "listado_pagina1.html").read_text(encoding="utf-8")
    assert url_siguiente(html, "http://127.0.0.1:8000/ofertas/pagina-1.html") == \
        "http://127.0.0.1:8000/ofertas/pagina-2.html"


def test_url_siguiente_en_la_ultima_es_none():
    html = (FIXTURES / "listado_ultima.html").read_text(encoding="utf-8")
    assert url_siguiente(html, "http://127.0.0.1:8000/ofertas/pagina-6.html") is None


# ---- HU-11 · Juan David
def test_parsear_detalle_extrae_skills_modalidad_y_descripcion():
    html = (FIXTURES / "detalle_oferta.html").read_text(encoding="utf-8")
    detalle = parsear_detalle(html)
    assert detalle["skills"] == "JavaScript|React|Java"
    assert detalle["modalidad"] == "Remoto"
    assert detalle["descripcion"].startswith("En Retail Andino buscamos")


def test_parsear_detalle_sin_skills_ni_modalidad_devuelve_vacios():
    detalle = parsear_detalle("<div class='card detalle'><h1>Oferta</h1></div>")
    assert detalle == {"skills": "", "modalidad": "", "descripcion": ""}


def test_parsear_detalle_quita_espacios_de_las_skills():
    html = '<ul class="skills"><li>  Docker </li><li>\n  AWS \n</li></ul>'
    assert parsear_detalle(html)["skills"] == "Docker|AWS"


def test_parsear_detalle_ignora_skills_vacias():
    html = '<ul class="skills"><li></li><li>Git</li><li>   </li></ul>'
    assert parsear_detalle(html)["skills"] == "Git"


def test_parsear_detalle_limpia_espacios_de_la_modalidad():
    html = '<dd class="modalidad">   Híbrido  </dd>'
    assert parsear_detalle(html)["modalidad"] == "Híbrido"


# ---- HU-12 · Fannerys
def test_robots_prohibe_admin_y_permite_ofertas():
    rp = RobotFileParser()
    rp.parse(ROBOTS.read_text(encoding="utf-8").splitlines())
    assert not puede_descargar(rp, "http://127.0.0.1:8000/admin/panel.html")
    assert puede_descargar(rp, "http://127.0.0.1:8000/ofertas/pagina-1.html")


# ---- BUG-04 · Martha (tarda unos 6 s: hace los 3 intentos con sus esperas)
def test_descargar_falla_con_mensaje_claro():
    with pytest.raises(RuntimeError, match="después de 3 intentos"):
        descargar("http://127.0.0.1:9/no-existe.html")
